<?php
/**
 * OlwillsTouch Care Foundation — DirectAdmin Contact Form Mailer
 * -------------------------------------------------------------------------
 * Accepts POST JSON from contact.html, verifies the honeypot field,
 * validates/sanitizes all fields, guards against email header injection,
 * and sends via PHPMailer over authenticated DirectAdmin SMTP.
 *
 * Setup on DirectAdmin:
 * 1. Install PHPMailer next to this file (either via Composer `vendor/autoload.php`
 *    or upload the PHPMailer `src/` folder to `./PHPMailer/src/`).
 * 2. Fill in the SMTP constants below (or better yet, set them via
 *    DirectAdmin environment variables / a private config file outside
 *    public_html so credentials never sit in version control).
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

// =========================================================================
// 1. DIRECTADMIN SMTP CONFIGURATION (replace placeholders on the server)
// =========================================================================
define('SMTP_HOST', getenv('OT_SMTP_HOST') ?: 'mail.YOUR-DOMAIN.com');
define('SMTP_PORT', (int) (getenv('OT_SMTP_PORT') ?: 465)); // 465 (SMTPS) or 587 (STARTTLS)
define('SMTP_ENCRYPTION', getenv('OT_SMTP_ENCRYPTION') ?: 'ssl'); // 'ssl' for 465, 'tls' for 587
define('SMTP_USERNAME', getenv('OT_SMTP_USERNAME') ?: 'no-reply@YOUR-DOMAIN.com');
define('SMTP_PASSWORD', getenv('OT_SMTP_PASSWORD') ?: '');

define('MAIL_FROM_EMAIL', getenv('OT_MAIL_FROM') ?: 'no-reply@YOUR-DOMAIN.com');
define('MAIL_FROM_NAME', 'OlwillsTouch Care Foundation Website');
define('MAIL_TO_EMAIL', 'olwillstouchfoundation@gmail.com');
define('MAIL_TO_NAME', 'OlwillsTouch Care Foundation');

// Optional: restrict cross-origin requests to your production domain(s)
$ALLOWED_ORIGINS = [
    // 'https://www.YOUR-DOMAIN.com',
    // 'https://YOUR-DOMAIN.com',
];

// Allowed enquiry types (strict allowlist)
$ALLOWED_ENQUIRY_TYPES = [
    'General Enquiry',
    'Volunteer / Outreach',
    'Dementia Support',
    'Partnerships',
];

// =========================================================================
// 2. JSON RESPONSE HELPER & SECURITY HEADERS
// =========================================================================
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, bool $ok, string $message): void
{
    http_response_code($status);
    echo json_encode([
        'ok' => $ok,
        'message' => $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Same-origin or explicitly allowlisted origin handling
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $ALLOWED_ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($method !== 'POST') {
    respond(405, false, 'Method not allowed. Please submit the contact form.');
}

// Reject unexpectedly large request bodies (> 32 KB)
$rawBody = file_get_contents('php://input', false, null, 0, 32769);
if ($rawBody === false || strlen($rawBody) === 0) {
    respond(400, false, 'Empty request received. Please fill out the form and try again.');
}
if (strlen($rawBody) > 32768) {
    respond(413, false, 'Your message is too large. Please shorten it and try again.');
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    respond(400, false, 'Invalid form submission format. Please try again.');
}

// =========================================================================
// 3. HONEYPOT ANTI-SPAM CHECK
// =========================================================================
$gotcha = trim((string) ($data['_gotcha'] ?? ''));
if ($gotcha !== '') {
    // Pretend success quietly so automated spam bots do not retry
    respond(200, true, 'Thank you for your message. It has been sent.');
}

// =========================================================================
// 4. INPUT VALIDATION, SANITIZATION & HEADER INJECTION GUARD
// =========================================================================
function cleanHeaderValue(string $value): string
{
    // Strip CR, LF, null bytes, and control chars to block email header injection
    return trim(preg_replace('/[\r\n\0\t]+/', ' ', $value) ?? '');
}

function cleanPlainText(string $value): string
{
    // Remove null bytes and normalize line endings
    $value = str_replace("\0", '', $value);
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    return trim($value);
}

$fullName    = cleanHeaderValue((string) ($data['fullName'] ?? ''));
$email       = cleanHeaderValue((string) ($data['email'] ?? ''));
$phone       = cleanHeaderValue((string) ($data['phone'] ?? ''));
$enquiryType = cleanHeaderValue((string) ($data['enquiryType'] ?? 'General Enquiry'));
$message     = cleanPlainText((string) ($data['message'] ?? ''));

$fullNameLen = function_exists('mb_strlen') ? mb_strlen($fullName) : strlen($fullName);
$phoneLen    = function_exists('mb_strlen') ? mb_strlen($phone) : strlen($phone);
$messageLen  = function_exists('mb_strlen') ? mb_strlen($message) : strlen($message);

if ($fullName === '' || $fullNameLen < 2 || $fullNameLen > 120) {
    respond(422, false, 'Please enter your full name (2 to 120 characters).');
}

if ($email === '' || strlen($email) > 160 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, false, 'Please enter a valid email address.');
}

// Double-check email contains no hidden CR/LF characters
if (preg_match('/[\r\n]/', $email)) {
    respond(422, false, 'Invalid email address format.');
}

if ($phoneLen > 40) {
    respond(422, false, 'Phone number is too long (maximum 40 characters).');
}
if ($phone !== '' && !preg_match('/^[0-9+\-\s().]{5,40}$/', $phone)) {
    respond(422, false, 'Please enter a valid phone number or leave it blank.');
}

if (!in_array($enquiryType, $ALLOWED_ENQUIRY_TYPES, true)) {
    $enquiryType = 'General Enquiry';
}

if ($message === '' || $messageLen < 10 || $messageLen > 4000) {
    respond(422, false, 'Please enter a message between 10 and 4,000 characters.');
}

// =========================================================================
// 5. VERIFY SMTP CONFIGURATION & LOAD PHPMAILER
// =========================================================================
if (
    SMTP_PASSWORD === '' ||
    strpos(SMTP_HOST, 'YOUR-DOMAIN.com') !== false ||
    strpos(SMTP_USERNAME, 'YOUR-DOMAIN.com') !== false
) {
    respond(
        503,
        false,
        'Our online mail service is still being configured. Please call or WhatsApp +234 803 860 0400.'
    );
}

$composerAutoload = __DIR__ . '/vendor/autoload.php';
$manualMailerDir  = __DIR__ . '/PHPMailer/src';

if (is_file($composerAutoload)) {
    require_once $composerAutoload;
} elseif (
    is_file($manualMailerDir . '/Exception.php') &&
    is_file($manualMailerDir . '/PHPMailer.php') &&
    is_file($manualMailerDir . '/SMTP.php')
) {
    require_once $manualMailerDir . '/Exception.php';
    require_once $manualMailerDir . '/PHPMailer.php';
    require_once $manualMailerDir . '/SMTP.php';
} else {
    respond(
        503,
        false,
        'PHPMailer is not installed on the server yet. Please call or WhatsApp +234 803 860 0400.'
    );
}

// =========================================================================
// 6. SEND VIA AUTHENTICATED DIRECTADMIN SMTP (PHPMailer)
// =========================================================================

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USERNAME;
    $mail->Password   = SMTP_PASSWORD;
    $mail->Port       = SMTP_PORT;
    $mail->CharSet    = 'UTF-8';

    if (strtolower(SMTP_ENCRYPTION) === 'ssl') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } else {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    }

    $mail->setFrom(MAIL_FROM_EMAIL, MAIL_FROM_NAME);
    $mail->addAddress(MAIL_TO_EMAIL, MAIL_TO_NAME);
    $mail->addReplyTo($email, $fullName);

    $mail->Subject = cleanHeaderValue('[Website Contact] ' . $enquiryType . ' — ' . $fullName);
    $mail->isHTML(false);

    $phoneDisplay = $phone !== '' ? $phone : 'Not provided';
    $mail->Body = implode("\n", [
        'New website message for OlwillsTouch Care Foundation',
        '------------------------------------------------------------',
        'Name:         ' . $fullName,
        'Email:        ' . $email,
        'Phone:        ' . $phoneDisplay,
        'Enquiry Type: ' . $enquiryType,
        'Submitted:    ' . gmdate('Y-m-d H:i:s') . ' UTC',
        '------------------------------------------------------------',
        '',
        'Message:',
        $message,
    ]);

    $mail->send();
    respond(200, true, 'Thank you for your message. It has been sent.');
} catch (Exception $e) {
    // Log internal SMTP details server-side without exposing them to visitors
    error_log('OlwillsTouch contact form error: ' . $e->getMessage());
    respond(
        500,
        false,
        'We could not send your message right now. Please try again or call/WhatsApp +234 803 860 0400.'
    );
}
