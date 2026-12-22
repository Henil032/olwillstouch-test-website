// 1. Horizontal Navbar + Left Slide-Out Orange Drawer (scroll-locked + swipe-left + animated dropdowns)
const navbar = document.querySelector('.navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  const isDrawerMode = () =>
    (navbar && navbar.classList.contains('nav-collapsed')) || window.innerWidth <= 960;

  // Dimmed backdrop covering the blank space beside the open menu
  let navBackdrop = document.getElementById('navDrawerBackdrop');
  if (!navBackdrop) {
    navBackdrop = document.createElement('div');
    navBackdrop.id = 'navDrawerBackdrop';
    navBackdrop.className = 'nav-drawer-backdrop';
    document.body.appendChild(navBackdrop);
  }

  // Top banner image slot (no × button; automatically works on root pages and inside /founder/)
  if (!navLinks.querySelector('.drawer-banner-item')) {
    const isSubfolder = window.location.pathname.includes('/founder/');
    const bannerSrc = isSubfolder ? '../images/menu-banner.jpg' : 'images/menu-banner.jpg';

    const bannerLi = document.createElement('li');
    bannerLi.className = 'drawer-banner-item';
    bannerLi.innerHTML = `
      <div class="drawer-banner-media">
        <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" class="drawer-banner-fallback" aria-hidden="true">
          <rect width="400" height="150" fill="#2A1C17"/>
          <polygon points="-10,150 65,65 140,150" fill="#8C6D1F"/>
          <polygon points="50,150 115,82 180,150" fill="#1B6B5A"/>
          <polygon points="95,150 205,22 315,150" fill="#D45D27"/>
          <polygon points="205,22 252,150 315,150" fill="#9E3B16"/>
          <polygon points="235,150 315,62 395,150" fill="#2B84A8"/>
          <polygon points="300,150 365,78 420,150" fill="#E89A3C"/>
          <polygon points="15,150 145,78 275,150" fill="#4A251B"/>
          <polygon points="175,150 290,94 405,150" fill="#2E3D35"/>
        </svg>
        <img src="${bannerSrc}" alt="" class="drawer-banner-img" onerror="this.remove();" />
      </div>
    `;
    navLinks.prepend(bannerLi);
  }

  // Donate slot (remains hidden unless enabled in style.css)
  if (!navLinks.querySelector('.menu-donate-item')) {
    const donateLi = document.createElement('li');
    donateLi.className = 'menu-donate-item';
    donateLi.innerHTML = '<a href="#contact">Donate</a>';
    navLinks.appendChild(donateLi);
  }

  // Our Social Links footer inside the drawer
  if (!navLinks.querySelector('.drawer-socials-item')) {
    const socialsLi = document.createElement('li');
    socialsLi.className = 'drawer-socials-item';
    socialsLi.innerHTML = `
      <div class="drawer-socials-wrap">
        <p class="drawer-socials-title">Our Social Links</p>
        <div class="drawer-socials-row">
          <a href="https://www.facebook.com/share/1MyWwnYZB1/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" class="drawer-social-btn" aria-label="Facebook" title="Facebook">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
            </svg>
          </a>
          <a href="https://www.instagram.com/olwillstouchfoundation?bqrl=MWJ6NzZuZ254OHVreA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" class="drawer-social-btn" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
            </svg>
          </a>
          <a href="https://wa.me/2348038600400" target="_blank" rel="noopener noreferrer" class="drawer-social-btn" aria-label="Chat on WhatsApp" title="WhatsApp">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.69-1.44 1.32-1.99 1.4-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.57.35.07.12.07.72-.18 1.41z"/>
            </svg>
          </a>
        </div>
      </div>
    `;
    navLinks.appendChild(socialsLi);
  }

  let closeTimer = null;
  let suppressClickTimer = null;
  let suppressNextOutsideClick = false;
  let navScrollLockTimer = null;
  let navScrollRaf = null;

  const COLLAPSE_SCROLL_Y = 110;
  const EXPAND_SCROLL_Y = 40;

  const closeDesktopDropdowns = (exceptItem = null) => {
    navLinks.querySelectorAll('.has-dropdown').forEach(item => {
      if (item !== exceptItem) {
        item.classList.remove('open', 'menu-dismissed');
      }
    });
  };

  // Collapse to three lines when scrolling down; use hysteresis + cooldown to prevent jitter
  const handleNavbarScroll = () => {
    if (!navbar || navLinks.classList.contains('open') || navScrollLockTimer) return;

    const y = window.scrollY;
    const isCollapsed = navbar.classList.contains('nav-collapsed');

    if (!isCollapsed && y > COLLAPSE_SCROLL_Y) {
      closeDesktopDropdowns();
      navbar.classList.add('nav-collapsed');
      navScrollLockTimer = setTimeout(() => {
        navScrollLockTimer = null;
      }, 180);
    } else if (isCollapsed && y < EXPAND_SCROLL_Y) {
      navbar.classList.remove('nav-collapsed');
      navScrollLockTimer = setTimeout(() => {
        navScrollLockTimer = null;
      }, 180);
    }
  };

  const scheduleNavbarScroll = () => {
    if (navScrollRaf) return;
    navScrollRaf = window.requestAnimationFrame(() => {
      navScrollRaf = null;
      handleNavbarScroll();
    });
  };

  const resetDrawerDropdowns = () => {
    navLinks.querySelectorAll('.has-dropdown').forEach(item => {
      item.classList.remove('open', 'menu-dismissed');
      const submenu = item.querySelector('.dropdown-menu');
      if (submenu) submenu.style.maxHeight = '';
    });
  };

  const openNavDrawer = () => {
    clearTimeout(closeTimer);
    resetDrawerDropdowns();
    navLinks.style.visibility = '';
    navLinks.style.transform = '';
    navBackdrop.style.transition = '';
    navBackdrop.style.opacity = '';
    if (navbar) navbar.classList.add('nav-drawer-active');
    navLinks.classList.add('drawer-animating');
    navLinks.scrollTop = 0;

    window.requestAnimationFrame(() => {
      navLinks.classList.add('open');
      mobileToggle.classList.add('active');
      navBackdrop.classList.add('open');
      document.body.classList.add('nav-drawer-open');
    });
  };

  const closeNavDrawer = (instant = false) => {
    const wasOpen = navLinks.classList.contains('open');
    if (!wasOpen && !instant) return;

    clearTimeout(closeTimer);

    if (wasOpen && !instant) {
      navLinks.style.visibility = 'visible';
    }

    navLinks.classList.remove('open');
    mobileToggle.classList.remove('active');
    navBackdrop.classList.remove('open');
    document.body.classList.remove('nav-drawer-open');

    if (instant || !wasOpen) {
      resetDrawerDropdowns();
      navLinks.style.visibility = '';
      navLinks.style.transform = '';
      navLinks.classList.remove('drawer-animating');
      if (navbar) navbar.classList.remove('nav-drawer-active');
      handleNavbarScroll();
      return;
    }

    closeTimer = setTimeout(() => {
      resetDrawerDropdowns();
      navLinks.style.visibility = '';
      navLinks.style.transform = '';
      navLinks.classList.remove('drawer-animating');
      if (navbar) navbar.classList.remove('nav-drawer-active');
      handleNavbarScroll();
    }, 360);
  };

  window.addEventListener('scroll', scheduleNavbarScroll, { passive: true });
  handleNavbarScroll();

  window.addEventListener('resize', () => {
    if (!isDrawerMode() && navLinks.classList.contains('open')) {
      closeNavDrawer(true);
    }
  }, { passive: true });

  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navLinks.classList.contains('open')) {
      closeNavDrawer();
    } else {
      openNavDrawer();
    }
  });

  const handleOutsideTap = () => {
    if (suppressNextOutsideClick) {
      suppressNextOutsideClick = false;
      clearTimeout(suppressClickTimer);
      return;
    }
    closeNavDrawer();
  };

  navBackdrop.addEventListener('click', handleOutsideTap);

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open')) {
      if (navLinks.contains(e.target) || mobileToggle.contains(e.target) || e.target.closest('#themeToggle')) return;
      handleOutsideTap();
      return;
    }

    if (!isDrawerMode() && !navLinks.contains(e.target)) {
      closeDesktopDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (navLinks.classList.contains('open')) {
      e.stopImmediatePropagation();
      closeNavDrawer();
    } else if (!isDrawerMode()) {
      closeDesktopDropdowns();
    }
  }, true);

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let currentDx = 0;
  let drawerWidth = 320;
  let gesture = null;
  let canScrollMenu = false;

  const bindDrawerTouch = (el, isBackdrop) => {
    el.addEventListener('touchstart', (e) => {
      if (!navLinks.classList.contains('open') || e.touches.length !== 1) return;
      dragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      currentDx = 0;
      drawerWidth = navLinks.offsetWidth || 320;
      gesture = null;
      canScrollMenu = false;
    }, { passive: true });

    el.addEventListener('touchmove', (e) => {
      if (!dragging || !navLinks.classList.contains('open') || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      if (gesture === null) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (dx < -6 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          gesture = 'swipe';
          navLinks.classList.remove('drawer-animating');
          navBackdrop.style.transition = 'none';
        } else if (dx > 6 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          gesture = 'ignore';
        } else {
          gesture = 'scroll';
          canScrollMenu = navLinks.scrollHeight > navLinks.clientHeight;
        }
      }

      if (gesture === 'swipe') {
        if (e.cancelable) e.preventDefault();
        currentDx = Math.min(0, Math.max(-drawerWidth, dx));
        navLinks.style.transform = `translateX(${currentDx}px)`;
        navBackdrop.style.opacity = String(Math.max(0, Math.min(1, 1 + currentDx / drawerWidth)));
      } else if (gesture === 'scroll' && (isBackdrop || !canScrollMenu)) {
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });

    const finishTouch = () => {
      if (!dragging) return;
      dragging = false;

      if (gesture !== 'swipe') {
        gesture = null;
        return;
      }

      const elapsed = Date.now() - startTime;
      const velocity = elapsed > 0 ? Math.abs(currentDx) / elapsed : 0;
      const shouldClose = currentDx <= -drawerWidth * 0.28 || (currentDx <= -32 && velocity > 0.35);
      gesture = null;

      suppressNextOutsideClick = true;
      clearTimeout(suppressClickTimer);
      suppressClickTimer = setTimeout(() => {
        suppressNextOutsideClick = false;
      }, 350);

      navLinks.classList.add('drawer-animating');
      void navLinks.offsetWidth;
      navBackdrop.style.transition = '';
      navBackdrop.style.opacity = '';
      navLinks.style.transform = '';

      if (shouldClose) {
        closeNavDrawer();
      }
    };

    el.addEventListener('touchend', finishTouch, { passive: true });
    el.addEventListener('touchcancel', finishTouch, { passive: true });
  };

  bindDrawerTouch(navLinks, false);
  bindDrawerTouch(navBackdrop, true);

  navLinks.querySelectorAll('.has-dropdown > a').forEach(trigger => {
    const parentLi = trigger.parentElement;
    const submenu = parentLi.querySelector('.dropdown-menu');

    parentLi.addEventListener('mouseleave', () => {
      parentLi.classList.remove('menu-dismissed');
    });

    if (submenu) {
      submenu.addEventListener('transitionend', (e) => {
        if (!isDrawerMode() || e.target !== submenu || e.propertyName !== 'max-height') return;
        if (parentLi.classList.contains('open')) {
          submenu.style.maxHeight = 'none';
        } else {
          submenu.style.maxHeight = '';
        }
      });
    }

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!isDrawerMode()) {
        if (submenu) submenu.style.maxHeight = '';

        const isOpen = parentLi.classList.contains('open');
        closeDesktopDropdowns(parentLi);

        if (isOpen) {
          parentLi.classList.remove('open');
          parentLi.classList.add('menu-dismissed');
        } else {
          parentLi.classList.remove('menu-dismissed');
          parentLi.classList.add('open');
        }
        return;
      }

      if (!submenu) {
        parentLi.classList.toggle('open');
        return;
      }

      if (parentLi.classList.contains('open')) {
        submenu.style.maxHeight = `${submenu.getBoundingClientRect().height}px`;
        void submenu.offsetHeight;
        parentLi.classList.remove('open');
        submenu.style.maxHeight = '0px';
      } else {
        submenu.style.maxHeight = `${submenu.getBoundingClientRect().height}px`;
        void submenu.offsetHeight;
        parentLi.classList.add('open');
        submenu.style.maxHeight = `${submenu.scrollHeight}px`;
      }
    });
  });

  navLinks.querySelectorAll('li:not(.has-dropdown) > a, .dropdown-menu a').forEach(link => {
    link.addEventListener('click', () => {
      if (isDrawerMode()) {
        closeNavDrawer();
      } else {
        const parentDropdown = link.closest('.has-dropdown');
        closeDesktopDropdowns(parentDropdown);
        if (parentDropdown) {
          parentDropdown.classList.remove('open');
          parentDropdown.classList.add('menu-dismissed');
        }
      }
    });
  });
}

// 2. Filterable Founder Tributes (on index.html)
const filterButtons = document.querySelectorAll('.filter-btn');
const tributeCards = document.querySelectorAll('.tribute-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const selected = button.getAttribute('data-filter');
    tributeCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (selected === 'all' || category === selected) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 3. Team Member Slide-Over Drawer (on index.html)
const teamMembers = [
  {
    initials: "AW",
    photo: "images/adeola-omolara-williams.jpg",
    name: "Adeola Omolara Williams",
    role: "Founder & Chairperson, Board of Trustees",
    tagline: "Project Management Professional | Care Professional | Elderly Care Advocate",
    paragraphs: [
      "Adeola Omolara Williams is a project management professional and compassionate care professional whose career in the United Kingdom reflects her commitment to service, humanity and making a meaningful difference in people's lives.",
      "Her experience in project management brings together leadership, strategic planning, organisational skills and effective service delivery. Alongside this, her work within the UK health and social care sector has deepened her understanding of the needs of older people, particularly those living with dementia and other age-related conditions.",
      "Adeola believes that caring for others is more than a profession. It is a calling that requires compassion, patience, resilience, empathy and a genuine respect for human dignity. She is passionate about ensuring that elderly people receive the care, attention and companionship they deserve, regardless of their circumstances.",
      "Her passion for elderly care inspired the establishment of OlwillsTouch Care Foundation, a vision lovingly supported and nurtured by her late father, Surv. Abraham Aderemi Williams.",
      "Through the foundation, Adeola is committed to promoting dementia awareness, improving the wellbeing of older people, supporting families and building a more compassionate and inclusive society.",
      "Her vision is to create a world where ageing does not mean being forgotten, and where every elderly person feels loved, valued, respected and supported."
    ],
    quote: "“Growing old should never mean growing alone. Every elderly person deserves to live with dignity, love and compassion.”"
  },
  {
    initials: "TA",
    photo: "images/taiwo-temilade-adepoju.jpg",
    name: "Taiwo Temilade Adepoju",
    role: "Trustee, Board of Trustees",
    tagline: "Entrepreneur | Businesswoman | Elderly Care Advocate",
    paragraphs: [
      "Taiwo Temilade Adepoju is a dedicated entrepreneur and businesswoman whose professional journey reflects resilience, determination, integrity and a strong commitment to excellence.",
      "Her entrepreneurial background brings valuable business insight, resourcefulness, organisational skills and a practical approach to problem-solving to OlwillsTouch Care Foundation. She understands the importance of building meaningful relationships, working collaboratively and using business knowledge to create a positive impact beyond commercial success.",
      "Beyond her professional pursuits, Taiwo is a woman with a golden heart. Her warmth, generosity and genuine compassion for others are reflected in her passion for caring for the elderly. She believes that every older person deserves to experience love, companionship, dignity and respect, regardless of their circumstances.",
      "As a Trustee of OlwillsTouch Care Foundation, Taiwo is a dedicated supporter of the foundation's mission and vision. Her willingness to give her time, share her knowledge and offer encouragement and practical support makes her a valuable member of the foundation.",
      "She is particularly passionate about improving the wellbeing of elderly people, supporting vulnerable individuals and promoting a compassionate society where no older person feels neglected, isolated or forgotten.",
      "Taiwo embodies the belief that true success is not measured solely by business achievements, but also by the lives we touch, the kindness we share and the positive difference we make in our community.",
      "Her entrepreneurial spirit, supportive nature and beautiful heart for service reflect the core values of OlwillsTouch Care Foundation."
    ],
    quote: "A woman of enterprise, compassion and purpose, with a heart devoted to making a difference."
  },
  {
    initials: "AMW",
    photo: "images/aderemi-mobolaji-williams.jpg",
    name: "Aderemi Mobolaji Williams",
    role: "Trustee & Secretary, Board of Trustees",
    tagline: "Business Administrator | Entrepreneur | Elderly Care Advocate",
    paragraphs: [
      "Aderemi Mobolaji Williams is a business administrator and entrepreneur with experience in the automotive industry, specialising in the supply and distribution of automobile spare parts and accessories.",
      "His entrepreneurial journey reflects his dedication to hard work, business integrity, customer satisfaction and building meaningful professional relationships. His background in business administration brings valuable organisational, operational and resource management skills to OlwillsTouch Care Foundation.",
      "Beyond his business interests, Aderemi has a compassionate heart and a genuine passion for caring for others, particularly the elderly and vulnerable members of society. He believes that true success is measured not only by professional achievements but also by the positive difference we make in the lives of others.",
      "As Trustee and Secretary of OlwillsTouch Care Foundation, he supports the foundation's vision through administrative guidance, organisational support and a shared commitment to community service.",
      "He is passionate about promoting the dignity and wellbeing of older people, raising awareness about dementia and building a society where the elderly are valued, respected and supported.",
      "Through his involvement in the foundation, Aderemi continues to honour the values of kindness, generosity and selfless service that are central to its mission."
    ]
  },
  {
    initials: "AA",
    photo: "images/adedayo-samuel-adekanye.jpg",
    name: "Adedayo Samuel Adekanye",
    role: "Trustee, Board of Trustees",
    tagline: "Surveyor | Entrepreneur | Mental Health Care Professional | Elderly Care Advocate",
    paragraphs: [
      "Adedayo Samuel Adekanye is a surveyor by profession, an entrepreneur and a passionate care professional whose diverse career reflects his dedication to excellence, personal development and humanitarian service.",
      "His professional background in surveying brings analytical thinking, precision, integrity and strong problem-solving skills. As an entrepreneur, he demonstrates resourcefulness, determination and a practical approach to identifying opportunities and overcoming challenges.",
      "Beyond his professional and business interests, Adedayo has ventured into mental health care, driven by his genuine compassion for others and his desire to make a meaningful difference in people's lives.",
      "He is a passionate carer with a special place in his heart for older adults, particularly those living with dementia, mental health challenges and age-related conditions. He recognises that caring for the elderly requires not only professional knowledge but also patience, empathy, understanding and respect for individual dignity.",
      "Adedayo appreciates the importance of emotional wellbeing, companionship and person-centred care. His commitment to caring extends beyond physical support, recognising the need for older people to feel heard, valued, understood and included.",
      "As a Trustee of OlwillsTouch Care Foundation, he brings together his professional expertise, entrepreneurial mindset and compassionate nature to support the foundation's mission and community outreach initiatives.",
      "His dedication to humanity and passion for elderly care reflect the foundation's commitment to building a society where every older person can live with dignity, love and hope."
    ],
    quote: "A man of purpose, professional excellence and compassion, dedicated to making a meaningful difference in the lives of others."
  }
];

const backdrop = document.getElementById('drawerBackdrop');
const bioDrawer = document.getElementById('bioDrawer');

function openBioDrawer(index) {
  const member = teamMembers[index];
  if (!member || !bioDrawer) return;

  const initialsEl = document.getElementById('drawerInitials');
  const bioEl = document.getElementById('drawerBio');

  initialsEl.textContent = '';
  if (member.photo) {
    initialsEl.style.padding = '0';
    initialsEl.style.overflow = 'hidden';

    const img = document.createElement('img');
    img.src = member.photo;
    img.alt = member.name;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.objectPosition = 'top center';
    img.style.display = 'block';
    img.addEventListener('error', () => {
      initialsEl.style.padding = '';
      initialsEl.style.overflow = '';
      initialsEl.style.width = '';
      initialsEl.style.height = '';
      initialsEl.style.borderRadius = '';
      initialsEl.textContent = member.initials;
    });
    initialsEl.appendChild(img);
  } else {
    initialsEl.style.padding = '';
    initialsEl.style.overflow = '';
    initialsEl.style.width = '';
    initialsEl.style.height = '';
    initialsEl.style.borderRadius = '';
    initialsEl.textContent = member.initials;
  }

  document.getElementById('drawerName').textContent = member.name;
  document.getElementById('drawerRole').textContent = member.role;

  bioEl.innerHTML = '';

  if (member.tagline) {
    const taglineEl = document.createElement('p');
    taglineEl.textContent = member.tagline;
    taglineEl.style.fontSize = '0.9rem';
    taglineEl.style.fontWeight = '600';
    taglineEl.style.color = 'var(--text-muted)';
    taglineEl.style.marginBottom = '18px';
    bioEl.appendChild(taglineEl);
  }

  if (Array.isArray(member.paragraphs) && member.paragraphs.length > 0) {
    member.paragraphs.forEach(text => {
      const p = document.createElement('p');
      p.textContent = text;
      p.style.marginBottom = '14px';
      p.style.lineHeight = '1.7';
      bioEl.appendChild(p);
    });
  } else if (member.bio) {
    const p = document.createElement('p');
    p.textContent = member.bio;
    bioEl.appendChild(p);
  }

  if (member.quote) {
    const quoteEl = document.createElement('blockquote');
    quoteEl.textContent = member.quote;
    quoteEl.style.margin = '22px 0 0';
    quoteEl.style.padding = '16px 20px';
    quoteEl.style.background = 'var(--bg-sand)';
    quoteEl.style.borderLeft = '4px solid var(--accent)';
    quoteEl.style.borderRadius = '0 10px 10px 0';
    quoteEl.style.fontFamily = "'Playfair Display', serif";
    quoteEl.style.fontStyle = 'italic';
    quoteEl.style.fontSize = '1.05rem';
    quoteEl.style.lineHeight = '1.6';
    quoteEl.style.color = 'var(--text-dark)';
    bioEl.appendChild(quoteEl);
  }

  bioDrawer.scrollTop = 0;
  bioDrawer.classList.add('open');
  backdrop.classList.add('open');
  bioDrawer.setAttribute('aria-hidden', 'false');
}

// 4. Event Details Drawer (on events.html)
const eventReports = [
  {
    date: "June 16, 2022",
    title: "Bridging Generational Gap in Mental Health",
    location: "Selected Secondary Schools, Lagos State",
    body: "Our school awareness initiative engaged students and educators in interactive discussions around mental wellness, empathy for older relatives, and recognizing early signs of memory challenges in aging family members."
  },
  {
    date: "June 16, 2022",
    title: "Caregiver Appreciation & Hospital Outreach",
    location: "Victoria Island, Lagos",
    body: "Dedicated to recognizing the daily sacrifices of family and clinical caregivers, this outreach provided practical self-care resources, wellness checks, and peer support connections."
  },
  {
    date: "October 4, 2021",
    title: "Arts for Brain Health Community Partnership",
    location: "Community Wellness Center",
    body: "Through music, visual art, and guided storytelling, this collaborative program demonstrated how creative engagement improves mood, memory recall, and social connection."
  }
];

const eventDrawer = document.getElementById('eventDrawer');

function openEventModal(index) {
  const item = eventReports[index];
  if (!item || !eventDrawer) return;
  document.getElementById('eventModalDate').textContent = item.date;
  document.getElementById('eventModalTitle').textContent = item.title;
  document.getElementById('eventModalLocation').textContent = item.location;
  document.getElementById('eventModalBody').textContent = item.body;

  eventDrawer.classList.add('open');
  backdrop.classList.add('open');
  eventDrawer.setAttribute('aria-hidden', 'false');
}

function closeAllModals() {
  if (bioDrawer) {
    bioDrawer.classList.remove('open');
    bioDrawer.setAttribute('aria-hidden', 'true');
  }
  if (eventDrawer) {
    eventDrawer.classList.remove('open');
    eventDrawer.setAttribute('aria-hidden', 'true');
  }
  if (backdrop) {
    backdrop.classList.remove('open');
  }
  if (navLinks && mobileToggle) {
    navLinks.classList.remove('open');
    mobileToggle.classList.remove('active');
  }
}

function closeBioDrawer() {
  closeAllModals();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});

// 5. Persistent Icon-Only Dark / Light Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const THEME_STORAGE_KEY = 'nexora-theme';

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) {
      themeToggle.innerHTML = '☀';
      themeToggle.setAttribute('aria-label', 'Switch to light mode');
      themeToggle.setAttribute('title', 'Switch to light mode');
      themeToggle.setAttribute('aria-pressed', 'true');
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeToggle) {
      themeToggle.innerHTML = '☾';
      themeToggle.setAttribute('aria-label', 'Switch to dark mode');
      themeToggle.setAttribute('title', 'Switch to dark mode');
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  }
}

applyTheme(localStorage.getItem(THEME_STORAGE_KEY) || 'light');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';

    document.documentElement.classList.add('theme-switching');
    document.documentElement.style.backgroundColor = '';
    clearTimeout(window._themeTimer);
    window._themeTimer = setTimeout(() => {
      document.documentElement.classList.remove('theme-switching');
    }, 460);

    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}

// 6. Fixed Floating Contact Pop-Up <-> Back to Top Swap at Footer
(() => {
  if (document.getElementById('contactWidgetBtn')) return;

  const STROKE_WIDTH = 3;
  const INSET = 3.5;

  const CONTACT_CONTENT_HTML = `
    <svg class="contact-widget-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
    <span class="contact-widget-label">Contact Us</span>
  `;

  const TOP_CONTENT_HTML = `
    <svg class="contact-widget-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m18 15-6-6-6 6"/>
    </svg>
    <span class="contact-widget-label">Back to top</span>
  `;

  const widgetBtn = document.createElement('button');
  widgetBtn.type = 'button';
  widgetBtn.id = 'contactWidgetBtn';
  widgetBtn.className = 'contact-widget-btn';
  widgetBtn.setAttribute('aria-expanded', 'false');
  widgetBtn.setAttribute('aria-controls', 'contactPopup');
  widgetBtn.setAttribute('aria-label', 'Open contact information');
  widgetBtn.innerHTML = `
    <svg class="contact-progress-ring" aria-hidden="true" focusable="false">
      <path class="contact-progress-track"></path>
      <path class="contact-progress-line"></path>
    </svg>
    ${CONTACT_CONTENT_HTML}
  `;

  const popup = document.createElement('div');
  popup.id = 'contactPopup';
  popup.className = 'contact-popup';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'false');
  popup.setAttribute('aria-labelledby', 'contactPopupTitle');
  popup.setAttribute('aria-hidden', 'true');
  popup.innerHTML = `
    <div class="contact-popup-header">
      <div>
        <h3 id="contactPopupTitle">Get in Touch</h3>
        <p>OlwillsTouch Care Foundation</p>
      </div>
      <button type="button" class="contact-popup-close" id="contactPopupClose" aria-label="Close contact pop-up">×</button>
    </div>

    <div class="contact-popup-body">
      <div class="contact-popup-item">
        <span class="contact-popup-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </span>
        <div class="contact-popup-meta">
          <span class="contact-popup-label">Phone</span>
          <a href="tel:+2348038600400" class="contact-popup-value">+234 803 860 0400</a>
        </div>
      </div>

      <div class="contact-popup-item">
        <span class="contact-popup-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        </span>
        <div class="contact-popup-meta">
          <span class="contact-popup-label">Email</span>
          <a href="mailto:olwillstouchfoundation@gmail.com" class="contact-popup-value">olwillstouchfoundation@gmail.com</a>
        </div>
      </div>

      <div class="contact-popup-item">
        <span class="contact-popup-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </span>
        <div class="contact-popup-meta">
          <span class="contact-popup-label">Location</span>
          <span class="contact-popup-value">Coker Estate, Dalemo, Alakuko, Lagos State, Nigeria</span>
        </div>
      </div>

      <div class="contact-popup-socials">
        <span>Follow us:</span>
        <a href="https://www.facebook.com/share/1MyWwnYZB1/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" class="contact-popup-social-link" aria-label="Facebook" title="Facebook">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
          </svg>
        </a>
        <a href="https://www.instagram.com/olwillstouchfoundation?bqrl=MWJ6NzZuZ254OHVreA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" class="contact-popup-social-link" aria-label="Instagram" title="Instagram">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
          </svg>
        </a>
        <a href="https://wa.me/2348038600400" target="_blank" rel="noopener noreferrer" class="contact-popup-social-link whatsapp-link" aria-label="Chat on WhatsApp" title="WhatsApp">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.69-1.44 1.32-1.99 1.4-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.57.35.07.12.07.72-.18 1.41z"/>
          </svg>
        </a>
      </div>
    </div>
  `;

  document.body.appendChild(widgetBtn);
  document.body.appendChild(popup);

  const ringSvg = widgetBtn.querySelector('.contact-progress-ring');
  const trackPath = widgetBtn.querySelector('.contact-progress-track');
  const progressPath = widgetBtn.querySelector('.contact-progress-line');
  let ringLength = 0;
  let isBackToTopMode = false;
  let swapTimer = null;

  const applyWidgetContent = (backToTop) => {
    const iconEl = widgetBtn.querySelector('.contact-widget-icon');
    const labelEl = widgetBtn.querySelector('.contact-widget-label');
    const temp = document.createElement('div');
    temp.innerHTML = backToTop ? TOP_CONTENT_HTML : CONTACT_CONTENT_HTML;

    const nextIcon = temp.querySelector('.contact-widget-icon');
    const nextLabel = temp.querySelector('.contact-widget-label');
    if (iconEl && nextIcon) iconEl.replaceWith(nextIcon);
    if (labelEl && nextLabel) labelEl.replaceWith(nextLabel);

    widgetBtn.classList.remove('at-footer');
    widgetBtn.classList.toggle('is-back-to-top', backToTop);
    widgetBtn.removeAttribute('aria-hidden');
    widgetBtn.tabIndex = 0;
    widgetBtn.setAttribute('aria-label', backToTop ? 'Back to top' : 'Open contact information');
    widgetBtn.setAttribute('aria-expanded', 'false');

    if (backToTop) {
      popup.classList.remove('open');
      popup.setAttribute('aria-hidden', 'true');
    }
  };

  const setWidgetMode = (backToTop) => {
    if (backToTop === isBackToTopMode) return;
    isBackToTopMode = backToTop;

    clearTimeout(swapTimer);
    widgetBtn.classList.add('widget-swapping');

    // Immediate dissolve out, swap label/icon, then fade back in
    swapTimer = setTimeout(() => {
      applyWidgetContent(backToTop);
      updateRingGeometry();
      requestAnimationFrame(() => {
        widgetBtn.classList.remove('widget-swapping');
      });
    }, 90);
  };

  const updateScrollProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const footer = document.querySelector('footer');
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    let inFooter = false;
    let targetScroll = maxScroll;

    if (footer) {
      const rect = footer.getBoundingClientRect();
      const footerTop = rect.top + scrollTop;
      const toFooter = footerTop - window.innerHeight;
      if (toFooter > 0) targetScroll = Math.min(toFooter, maxScroll);
      inFooter = rect.top <= window.innerHeight - 24;
    } else {
      inFooter = maxScroll > 0 && scrollTop >= maxScroll - 24;
    }

    setWidgetMode(inFooter);

    if (!ringLength) return;
    const raw = targetScroll > 0 ? scrollTop / targetScroll : 0;
    const progress = Math.min(1, Math.max(0, raw));

    if (inFooter) {
      progressPath.style.opacity = '1';
      progressPath.style.strokeDashoffset = '0';
      return;
    }

    if (progress <= 0.002) {
      progressPath.style.opacity = '0';
      progressPath.style.strokeDashoffset = `${ringLength}`;
    } else {
      progressPath.style.opacity = '1';
      progressPath.style.strokeDashoffset = `${ringLength * (1 - progress)}`;
    }
  };

  const updateRingGeometry = () => {
    const rect = widgetBtn.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    if (!W || !H) return;

    ringSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const x = INSET;
    const y = INSET;
    const w = Math.max(0, W - INSET * 2);
    const h = Math.max(0, H - INSET * 2);
    const r = Math.min(w, h) / 2;
    const cx = W / 2;

    const d = `M ${cx} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;

    trackPath.setAttribute('d', d);
    progressPath.setAttribute('d', d);
    trackPath.setAttribute('stroke-width', STROKE_WIDTH);
    progressPath.setAttribute('stroke-width', STROKE_WIDTH);

    ringLength = progressPath.getTotalLength();
    progressPath.style.strokeDasharray = `${ringLength}`;
    updateScrollProgress();
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateScrollProgress();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateRingGeometry, { passive: true });
  window.addEventListener('load', updateRingGeometry);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateRingGeometry);
  }
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(updateRingGeometry).observe(widgetBtn);
  }

  updateRingGeometry();

  const closeBtn = document.getElementById('contactPopupClose');

  const setPopupOpen = (isOpen) => {
    if (isBackToTopMode) return;
    popup.classList.toggle('open', isOpen);
    popup.setAttribute('aria-hidden', String(!isOpen));
    widgetBtn.setAttribute('aria-expanded', String(isOpen));
  };

  widgetBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isBackToTopMode) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setPopupOpen(!popup.classList.contains('open'));
  });

  closeBtn.addEventListener('click', () => setPopupOpen(false));

  document.addEventListener('click', (e) => {
    if (popup.classList.contains('open') && !popup.contains(e.target) && !widgetBtn.contains(e.target)) {
      setPopupOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('open')) {
      setPopupOpen(false);
    }
  });
})();

// 7. Tap to Open & Close — Our Areas of Focus
const focusItems = document.querySelectorAll('.focus-check-item');

if (focusItems.length > 0) {
  focusItems.forEach(item => {
    item.setAttribute('role', 'button');
    item.setAttribute('aria-expanded', 'false');

    const toggleItem = () => {
      const willOpen = !item.classList.contains('open');

      focusItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('open', willOpen);
      item.setAttribute('aria-expanded', String(willOpen));
    };

    item.addEventListener('click', toggleItem);

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem();
      }
    });
  });
}

// 8. Swipe-Right Gesture to Close Team Bio Drawer (no body overflow lock, no MutationObserver)
(() => {
  const drawer = document.getElementById('bioDrawer');
  const overlay = document.getElementById('drawerBackdrop');
  if (!drawer) return;

  let dragging = false;
  let closingBySwipe = false;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let currentDx = 0;
  let drawerWidth = 360;
  let gesture = null;
  let canScrollDrawer = false;
  let finishTimer = null;
  let suppressClick = false;
  let suppressTimer = null;

  const clearInlineSwipeStyles = (clearSwipingClass = true) => {
    drawer.classList.remove('bio-snap');
    if (clearSwipingClass) drawer.classList.remove('bio-swiping');

    drawer.style.transform = '';
    drawer.style.pointerEvents = '';
    if (overlay) {
      overlay.style.opacity = '';
      overlay.style.pointerEvents = '';
      if (clearSwipingClass) overlay.style.transition = '';
    }
  };

  const resetAll = (clearSwipingClass = true, clearSuppress = false) => {
    clearTimeout(finishTimer);
    finishTimer = null;
    dragging = false;
    closingBySwipe = false;
    gesture = null;
    currentDx = 0;

    if (clearSuppress) {
      clearTimeout(suppressTimer);
      suppressTimer = null;
      suppressClick = false;
    }

    clearInlineSwipeStyles(clearSwipingClass);
    document.body.classList.remove('bio-drawer-open');

    const menuLinks = document.getElementById('navLinks');
    if (!menuLinks || !menuLinks.classList.contains('open')) {
      document.body.classList.remove('nav-drawer-open');
    }
  };

  const origOpenBioDrawer = typeof window.openBioDrawer === 'function' ? window.openBioDrawer : null;
  if (origOpenBioDrawer) {
    window.openBioDrawer = function () {
      resetAll(true, true);
      const result = origOpenBioDrawer.apply(this, arguments);
      if (drawer.classList.contains('open')) {
        document.body.classList.add('bio-drawer-open');
      }
      return result;
    };
  }

  const origCloseAllModals = typeof window.closeAllModals === 'function' ? window.closeAllModals : null;
  if (origCloseAllModals) {
    window.closeAllModals = function () {
      const result = origCloseAllModals.apply(this, arguments);
      resetAll(true, false);
      return result;
    };
  }

  window.addEventListener('pageshow', () => resetAll(true, true));

  const finishCloseWithoutReplay = () => {
    drawer.classList.remove('bio-snap');
    drawer.classList.add('bio-swiping');
    if (overlay) overlay.style.transition = 'none';

    if (origCloseAllModals) {
      origCloseAllModals();
    } else {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      if (overlay) overlay.classList.remove('open');
    }

    resetAll(false, false);
    void drawer.offsetWidth;
    drawer.classList.remove('bio-swiping');
    if (overlay) overlay.style.transition = '';
  };

  const guardClick = (e) => {
    if (!suppressClick) return;
    e.preventDefault();
    e.stopPropagation();
  };
  drawer.addEventListener('click', guardClick, true);
  if (overlay) {
    overlay.addEventListener('click', guardClick, true);
    overlay.addEventListener('wheel', (e) => {
      if (drawer.classList.contains('open') && e.cancelable) {
        e.preventDefault();
      }
    }, { passive: false });
  }

  const bindSwipe = (el, isOverlay) => {
    el.addEventListener('touchstart', (e) => {
      if (closingBySwipe || !drawer.classList.contains('open') || e.touches.length !== 1) return;
      clearTimeout(finishTimer);
      finishTimer = null;
      dragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      currentDx = 0;
      drawerWidth = drawer.offsetWidth || window.innerWidth || 360;
      gesture = null;
      canScrollDrawer = false;
    }, { passive: true });

    el.addEventListener('touchmove', (e) => {
      if (!dragging || closingBySwipe || !drawer.classList.contains('open') || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      if (gesture === null) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (dx > 6 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          gesture = 'swipe';
          drawer.classList.remove('bio-snap');
          drawer.classList.add('bio-swiping');
          if (overlay) overlay.style.transition = 'none';
        } else if (dx < -6 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          gesture = 'ignore';
        } else {
          gesture = 'scroll';
          canScrollDrawer = drawer.scrollHeight > drawer.clientHeight + 1;
        }
      }

      if (gesture === 'swipe') {
        if (e.cancelable) e.preventDefault();
        currentDx = Math.max(0, Math.min(drawerWidth, dx));
        drawer.style.transform = `translateX(${currentDx}px)`;
        if (overlay) {
          overlay.style.opacity = String(Math.max(0, Math.min(1, 1 - currentDx / drawerWidth)));
        }
      } else if (gesture === 'scroll' && (isOverlay || !canScrollDrawer)) {
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });

    const finishTouch = () => {
      if (!dragging) return;
      dragging = false;

      if (gesture !== 'swipe') {
        gesture = null;
        return;
      }

      const elapsed = Date.now() - startTime;
      const velocity = elapsed > 0 ? currentDx / elapsed : 0;
      const shouldClose = currentDx >= drawerWidth * 0.28 || (currentDx >= 32 && velocity > 0.35);
      gesture = null;

      suppressClick = true;
      clearTimeout(suppressTimer);
      suppressTimer = setTimeout(() => {
        suppressClick = false;
      }, 350);

      drawer.classList.remove('bio-swiping');
      drawer.classList.add('bio-snap');
      void drawer.offsetWidth;

      if (shouldClose) {
        closingBySwipe = true;
        drawer.style.pointerEvents = 'none';
        drawer.style.transform = 'translateX(100%)';
        if (overlay) {
          overlay.style.pointerEvents = 'none';
          overlay.style.transition = 'opacity 0.28s ease';
          overlay.style.opacity = '0';
        }
        finishTimer = setTimeout(finishCloseWithoutReplay, 320);
      } else {
        drawer.style.transform = 'translateX(0)';
        if (overlay) {
          overlay.style.transition = 'opacity 0.24s ease';
          overlay.style.opacity = '';
        }
        finishTimer = setTimeout(() => {
          finishTimer = null;
          clearInlineSwipeStyles(true);
        }, 320);
      }
    };

    el.addEventListener('touchend', finishTouch, { passive: true });
    el.addEventListener('touchcancel', finishTouch, { passive: true });
  };

  bindSwipe(drawer, false);
  if (overlay) bindSwipe(overlay, true);
})();


// =========================================================================
// 9. Motion, Transitions & Seamless UX Upgrade
// (Self-contained drop-in block — no HTML structure, photo code, or refs altered)
// =========================================================================
(() => {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A. Seamless Page Arrival & Reset on bfcache back/forward
  if (!prefersReducedMotion) {
    document.body.classList.add('page-entering');
    window.setTimeout(() => {
      document.body.classList.remove('page-entering');
    }, 450);
  }

  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
  });

  // B. Navbar Scroll Elevation + Hero Depth
  const headerEl = document.querySelector('.navbar');
  const heroInnerEl = document.querySelector('.hero-full-inner');
  const heroSectionEl = document.querySelector('.hero-full');

  let motionRaf = null;
  const updateScrollMotion = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;

    if (headerEl) {
      headerEl.classList.toggle('nav-scrolled', y > 24);
    }

    if (!prefersReducedMotion && heroInnerEl && heroSectionEl) {
      const heroHeight = heroSectionEl.offsetHeight || 560;
      if (y <= heroHeight + 80) {
        const shift = Math.min(36, y * 0.12);
        heroInnerEl.style.setProperty('--hero-shift', `${shift.toFixed(1)}px`);
      }
    }
  };

  const scheduleScrollMotion = () => {
    if (motionRaf) return;
    motionRaf = window.requestAnimationFrame(() => {
      motionRaf = null;
      updateScrollMotion();
    });
  };

  window.addEventListener('scroll', scheduleScrollMotion, { passive: true });
  window.addEventListener('resize', scheduleScrollMotion, { passive: true });
  updateScrollMotion();

  // C. Seamless Staggered Scroll-Reveal Engine (with guaranteed visibility failsafe)
  const revealSelectors = [
    '.editorial-story-header',
    '.vm-card',
    '.story-photo-card',
    '.focus-circle-wrap',
    '.focus-content-wrap h2',
    '.focus-check-item',
    '.support-banner-card',
    '.approach-box',
    '.serve-box',
    '.section-header',
    '.value-item',
    '.team-card',
    '.event-card',
    '.sidebar-card',
    '.partners-banner',
    '.founder-portrait-column',
    '.founder-bio-column',
    '.memorial-gallery-header',
    '.memorial-photo-card',
    '.footer-grid-rich .footer-col'
  ];

  const staggerGroups = [
    '.vision-mission-grid',
    '.story-photo-grid',
    '.focus-checklist-grid',
    '.values-grid',
    '.team-grid',
    '.events-feed',
    '.events-sidebar',
    '.memorial-gallery-grid',
    '.footer-grid-rich'
  ];

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const candidates = Array.from(document.querySelectorAll(revealSelectors.join(','))).filter(el => {
      // Avoid hiding nested reveal targets inside already-revealed containers
      if (el.closest('.hero-full') || el.closest('.bio-drawer')) return false;
      const parentCard = el.parentElement ? el.parentElement.closest(revealSelectors.join(',')) : null;
      return !parentCard;
    });

    // Apply tasteful cascade delays inside card grids
    staggerGroups.forEach(groupSelector => {
      document.querySelectorAll(groupSelector).forEach(group => {
        const items = Array.from(group.children).filter(child => candidates.includes(child));
        items.forEach((child, idx) => {
          const delayMs = Math.min(idx * 70, 350);
          child.style.setProperty('--reveal-delay', `${delayMs}ms`);
        });
      });
    });

    const vh = window.innerHeight || 800;
    const toObserve = [];

    candidates.forEach(el => {
      const rect = el.getBoundingClientRect();
      // Reveal elements already on or above screen immediately with no delay
      if (rect.top < vh * 0.96 && rect.bottom > -40) {
        el.classList.add('ot-reveal', 'is-visible');
        return;
      }

      el.classList.add('ot-reveal');
      if (
        el.classList.contains('story-photo-card') ||
        el.classList.contains('memorial-photo-card') ||
        el.classList.contains('focus-circle-wrap') ||
        el.classList.contains('support-banner-card')
      ) {
        el.classList.add('ot-reveal-scale');
      }
      toObserve.push(el);
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.06
      }
    );

    toObserve.forEach(el => revealObserver.observe(el));

    // Failsafe: reveal anything already passed on fast jump / anchor scroll
    window.addEventListener(
      'scroll',
      () => {
        const currentVh = window.innerHeight || 800;
        for (let i = toObserve.length - 1; i >= 0; i--) {
          const el = toObserve[i];
          if (el.classList.contains('is-visible')) {
            toObserve.splice(i, 1);
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.top < currentVh * 1.02) {
            el.classList.add('is-visible');
            revealObserver.unobserve(el);
            toObserve.splice(i, 1);
          }
        }
      },
      { passive: true }
    );
  }

  // D. Hero "60+" Calm Editorial Count-Up (50 → 60+, easeOutQuart, no rolling reel)
  const heroStatWrap = document.querySelector('.hero-full-stat');
  const heroStat = document.querySelector('.hero-full-stat strong');
  if (heroStat) {
    const rawText = heroStat.textContent.trim();
    const match = rawText.match(/^(\d+)(.*)$/);
    if (match) {
      const targetVal = parseInt(match[1], 10);
      const suffix = match[2] || '+';
      const startVal = targetVal >= 50 ? 50 : Math.max(0, targetVal - 10);
      const leadInMs = 220;   // Short, calm lead-in (~0.22s) so hero never feels frozen
      const durationMs = 1100; // Gentle ~1.1s deceleration through 56, 57, 58, 59, 60

      // Clean accessible label so screen readers announce "60+" instead of ticking digits
      heroStat.setAttribute('aria-label', rawText);

      // Build locked-width DOM once (invisible "60" spacer keeps "+" perfectly still)
      heroStat.textContent = '';
      const wrapSpan = document.createElement('span');
      wrapSpan.className = 'ot-hero-stat-wrap';
      wrapSpan.setAttribute('aria-hidden', 'true');

      const numSlot = document.createElement('span');
      numSlot.className = 'ot-hero-stat-num-slot';

      const spacerSpan = document.createElement('span');
      spacerSpan.className = 'ot-hero-stat-spacer';
      spacerSpan.textContent = String(targetVal);

      const liveSpan = document.createElement('span');
      liveSpan.className = 'ot-hero-stat-live';
      liveSpan.textContent = prefersReducedMotion ? String(targetVal) : String(startVal);

      numSlot.appendChild(spacerSpan);
      numSlot.appendChild(liveSpan);
      wrapSpan.appendChild(numSlot);

      let plusSpan = null;
      if (suffix) {
        plusSpan = document.createElement('span');
        plusSpan.className = 'ot-hero-stat-plus';
        plusSpan.textContent = suffix;
        if (prefersReducedMotion) plusSpan.classList.add('is-shown');
        wrapSpan.appendChild(plusSpan);
      }

      heroStat.appendChild(wrapSpan);

      let rafId = null;
      let startTimer = null;
      let plusShown = prefersReducedMotion;

      const cancelPending = () => {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (startTimer !== null) {
          window.clearTimeout(startTimer);
          startTimer = null;
        }
      };

      const runCount = () => {
        cancelPending();

        if (prefersReducedMotion) {
          liveSpan.textContent = String(targetVal);
          if (plusSpan) plusSpan.classList.add('is-shown');
          return;
        }

        const startTime = performance.now();

        const tick = (now) => {
          const t = Math.min(1, (now - startTime) / durationMs);
          // easeOutQuart: calm deceleration settling quietly on 60
          const eased = 1 - Math.pow(1 - t, 4);
          const current = Math.min(targetVal, Math.round(startVal + (targetVal - startVal) * eased));
          liveSpan.textContent = String(current);

          if (!plusShown && (current >= targetVal || t >= 0.78)) {
            plusShown = true;
            if (plusSpan) plusSpan.classList.add('is-shown');
          }

          if (t < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            rafId = null;
            liveSpan.textContent = String(targetVal);
            if (plusSpan) plusSpan.classList.add('is-shown');
          }
        };

        rafId = window.requestAnimationFrame(tick);
      };

      const startSequence = () => {
        cancelPending();
        if (prefersReducedMotion) {
          runCount();
          return;
        }
        plusShown = false;
        liveSpan.textContent = String(startVal);
        if (plusSpan) plusSpan.classList.remove('is-shown');
        startTimer = window.setTimeout(() => {
          startTimer = null;
          runCount();
        }, leadInMs);
      };

      // Expose clean replay helper for Patch Files "Replay Page Animations"
      window.otReplayHeroStat = () => {
        cancelPending();
        if (heroStatWrap) {
          heroStatWrap.classList.add('is-stat-reset');
          void heroStatWrap.offsetHeight;
          heroStatWrap.classList.remove('is-stat-reset');
        }
        startSequence();
      };

      if (!prefersReducedMotion) {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', startSequence, { once: true });
        } else {
          startSequence();
        }
      }
    }
  }

  // E. Smooth Cross-Page Transition Fade for Internal HTML Links
  if (!prefersReducedMotion) {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download') || link.target === '_blank') return;

      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:')
      ) {
        return;
      }

      let dest;
      try {
        dest = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.hash) return;
      if (!/\.html?$/i.test(dest.pathname)) return;

      e.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(() => {
        window.location.href = dest.href;
      }, 200);
    });
  }

  // F. Subtle Scroll-Spy Active Link Highlight on Homepage Sections
  const spySections = Array.from(document.querySelectorAll('main section[id], body > section[id]'));
  const navAnchors = Array.from(document.querySelectorAll('.nav-links > li > a[href^="#"]'));

  if (spySections.length > 0 && navAnchors.length > 0) {
    const onSpyScroll = () => {
      const scrollY = (window.scrollY || 0) + 140;
      let currentId = '';

      for (let i = 0; i < spySections.length; i++) {
        const sec = spySections[i];
        if (sec.offsetTop <= scrollY) {
          currentId = sec.id;
        }
      }

      if (!currentId) return;
      let matched = false;
      navAnchors.forEach(a => {
        const target = a.getAttribute('href');
        if (target === `#${currentId}`) {
          a.classList.add('active-link');
          matched = true;
        }
      });

      if (matched) {
        navAnchors.forEach(a => {
          if (a.getAttribute('href') !== `#${currentId}`) {
            a.classList.remove('active-link');
          }
        });
      }
    };

    let spyRaf = null;
    window.addEventListener(
      'scroll',
      () => {
        if (spyRaf) return;
        spyRaf = window.requestAnimationFrame(() => {
          spyRaf = null;
          onSpyScroll();
        });
      },
      { passive: true }
    );
  }
})();


// =========================================================================
// 10. Donate Page Copy Controls, Paystack Option & FAQ Accordion
// =========================================================================
(() => {
  const donateRoot = document.getElementById('donateRoot');
  if (!donateRoot) return;

  // Copy Buttons (Bank Name, Account Number, Full Details, Phone, Email)
  donateRoot.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      const labelEl = btn.querySelector('span') || btn;
      const orig = labelEl.textContent;
      labelEl.textContent = btn.classList.contains('donate-parchment-btn')
        ? 'Account Details Copied'
        : 'Copied';
      btn.classList.add('copied');
      window.setTimeout(() => {
        labelEl.textContent = orig;
        btn.classList.remove('copied');
      }, 1900);
    });
  });

  // Paystack Second Option (auto-activates as soon as data-paystack-url is set)
  const paystackBtn = document.getElementById('donatePaystackBtn');
  const paystackLabel = document.getElementById('donatePaystackLabel');
  const paystackFeedback = document.getElementById('donatePaystackFeedback');
  if (paystackBtn) {
    const rawUrl = (paystackBtn.getAttribute('data-paystack-url') || '').trim();
    const isValidUrl = /^https:\/\//i.test(rawUrl);

    if (isValidUrl) {
      paystackBtn.setAttribute('href', rawUrl);
      paystackBtn.setAttribute('target', '_blank');
      paystackBtn.setAttribute('rel', 'noopener noreferrer');
      paystackBtn.setAttribute('aria-disabled', 'false');
      paystackBtn.classList.add('is-live');
      if (paystackLabel) paystackLabel.textContent = 'Pay with Paystack';
    } else {
      paystackBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (paystackFeedback) {
          paystackFeedback.textContent =
            'Our Paystack link is being connected. Please use the Wema Bank account (0127418191) for now.';
        }
      });
    }
  }

  // Donor FAQ Accordion
  const faqItems = donateRoot.querySelectorAll('.donate-faq-item');
  faqItems.forEach(item => {
    const toggleFaq = () => {
      const willOpen = !item.classList.contains('open');
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', willOpen);
      item.setAttribute('aria-expanded', String(willOpen));
    };

    item.addEventListener('click', toggleFaq);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFaq();
      }
    });
  });

  // Reveal animations for donate cards
  const donateCards = donateRoot.querySelectorAll('.donate-impact-card');
  if (donateCards.length > 0 && 'IntersectionObserver' in window) {
    donateCards.forEach((card, idx) => {
      card.style.setProperty('--reveal-delay', `${idx * 80}ms`);
      card.classList.add('ot-reveal');
    });
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    donateCards.forEach(c => obs.observe(c));
  }
})();


// =========================================================================
// 11. Inline Contact Form, Popup Upgrade & Email Copy Controls
// =========================================================================
(() => {
  // Easy-to-edit endpoint (swap for a Formspree / Web3Forms URL if preferred)
  const CONTACT_FORM_ENDPOINT = 'send-email.php';

  // Keep false in production so real server errors are never disguised as successes.
  // Only set to true temporarily when testing the UI in a static preview without PHP.
  const PREVIEW_DEMO_MODE = false;

  const FOUNDATION_EMAIL = 'olwillstouchfoundation@gmail.com';
  const isSubfolder = window.location.pathname.includes('/founder/');
  const contactPageHref = isSubfolder ? '../contact.html' : 'contact.html';
  const isOnContactPage = /\/contact\.html$/i.test(window.location.pathname);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
  };

  const attachCopyBehavior = (btn, text) => {
    if (!btn || btn.dataset.copyBound === '1') return;
    btn.dataset.copyBound = '1';
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      await copyToClipboard(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied';
      btn.classList.add('copied');
      window.setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('copied');
      }, 1800);
    });
  };

  const focusInlineForm = (e) => {
    if (!isOnContactPage) return;
    const formSection = document.getElementById('contact-form-section');
    const nameField = document.getElementById('contactFullName');
    if (formSection) {
      e.preventDefault();
      const popup = document.getElementById('contactPopup');
      if (popup) {
        popup.classList.remove('open');
        popup.setAttribute('aria-hidden', 'true');
      }
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (nameField) {
        window.setTimeout(() => nameField.focus({ preventScroll: true }), 380);
      }
    }
  };

  // Bind any declarative copy buttons (contact.html card & footer)
  document.querySelectorAll('.contact-copy-btn[data-copy-text]').forEach((btn) => {
    attachCopyBehavior(btn, btn.getAttribute('data-copy-text') || FOUNDATION_EMAIL);
  });

  // Enhance floating #contactPopup: prevent mailto:, add Copy button & "Send a Message →"
  const popup = document.getElementById('contactPopup');
  if (popup) {
    const popupEmailLink = popup.querySelector(`a[href^="mailto:${FOUNDATION_EMAIL}"]`);
    if (popupEmailLink) {
      popupEmailLink.setAttribute('href', isOnContactPage ? '#contact-form-section' : contactPageHref);
      popupEmailLink.setAttribute('title', 'Open inline contact form');
      popupEmailLink.addEventListener('click', focusInlineForm);

      if (!popupEmailLink.parentElement.querySelector('.contact-popup-copy-btn')) {
        const row = document.createElement('div');
        row.className = 'contact-popup-email-row';
        popupEmailLink.parentElement.insertBefore(row, popupEmailLink);
        row.appendChild(popupEmailLink);

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'contact-popup-copy-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.setAttribute('aria-label', 'Copy email address');
        attachCopyBehavior(copyBtn, FOUNDATION_EMAIL);
        row.appendChild(copyBtn);
      }
    }

    const popupBody = popup.querySelector('.contact-popup-body');
    const alreadyOnContact = isOnContactPage || Boolean(document.getElementById('inlineContactForm'));
    if (popupBody && !alreadyOnContact && !popupBody.querySelector('.contact-popup-message-btn')) {
      const msgLink = document.createElement('a');
      msgLink.href = contactPageHref;
      msgLink.className = 'contact-popup-message-btn';
      msgLink.textContent = 'Send a Message →';
      const socials = popupBody.querySelector('.contact-popup-socials');
      if (socials) {
        popupBody.insertBefore(msgLink, socials);
      } else {
        popupBody.appendChild(msgLink);
      }
    }
  }

  // Enhance footer email link on every page: route to contact.html (no Copy button in footer)
  const footer = document.querySelector('footer#contact.ngo-footer');
  if (footer) {
    const footerEmailLink = footer.querySelector(`a[href^="mailto:${FOUNDATION_EMAIL}"]`);
    if (footerEmailLink) {
      footerEmailLink.setAttribute('href', isOnContactPage ? '#contact-form-section' : contactPageHref);
      footerEmailLink.setAttribute('title', 'Open inline contact form');
      footerEmailLink.addEventListener('click', focusInlineForm);
    }
  }

  // Inline Contact Form (active on contact.html)
  const form = document.getElementById('inlineContactForm');
  if (!form) return;

  const fullNameInput = document.getElementById('contactFullName');
  const emailInput = document.getElementById('contactEmail');
  const phoneInput = document.getElementById('contactPhone');
  const enquirySelect = document.getElementById('contactEnquiryType');
  const messageInput = document.getElementById('contactMessage');
  const gotchaInput = document.getElementById('contactGotcha');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const submitLabel = document.getElementById('contactSubmitLabel');
  const statusBanner = document.getElementById('contactStatusBanner');

  const ALLOWED_TYPES = [
    'General Enquiry',
    'Volunteer / Outreach',
    'Dementia Support',
    'Partnerships'
  ];

  const errorEls = {
    fullName: document.getElementById('errFullName'),
    email: document.getElementById('errEmail'),
    phone: document.getElementById('errPhone'),
    enquiryType: document.getElementById('errEnquiryType'),
    message: document.getElementById('errMessage')
  };

  const setFieldError = (input, key, text) => {
    if (errorEls[key]) errorEls[key].textContent = text;
    if (input) input.classList.toggle('is-invalid', Boolean(text));
  };

  const clearAllErrors = () => {
    setFieldError(fullNameInput, 'fullName', '');
    setFieldError(emailInput, 'email', '');
    setFieldError(phoneInput, 'phone', '');
    setFieldError(enquirySelect, 'enquiryType', '');
    setFieldError(messageInput, 'message', '');
  };

  const showStatus = (type, text) => {
    if (!statusBanner) return;
    statusBanner.className = `contact-status-banner is-${type}`;
    statusBanner.textContent = text;
    statusBanner.hidden = false;
  };

  const setSending = (sending) => {
    if (submitBtn) {
      submitBtn.disabled = sending;
      submitBtn.classList.toggle('is-sending', sending);
    }
    if (submitLabel) {
      submitLabel.textContent = sending ? 'Sending...' : 'Send Message →';
    }
  };

  [
    [fullNameInput, 'fullName'],
    [emailInput, 'email'],
    [phoneInput, 'phone'],
    [enquirySelect, 'enquiryType'],
    [messageInput, 'message']
  ].forEach(([el, key]) => {
    if (!el) return;
    el.addEventListener('input', () => setFieldError(el, key, ''));
    el.addEventListener('change', () => setFieldError(el, key, ''));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAllErrors();
    if (statusBanner) statusBanner.hidden = true;

    const fullName = (fullNameInput?.value || '').trim();
    const email = (emailInput?.value || '').trim();
    const phone = (phoneInput?.value || '').trim();
    const enquiryType = (enquirySelect?.value || 'General Enquiry').trim();
    const message = (messageInput?.value || '').trim();
    const gotcha = (gotchaInput?.value || '').trim();

    let firstInvalid = null;

    if (fullName.length < 2) {
      setFieldError(fullNameInput, 'fullName', 'Please enter your full name.');
      firstInvalid = firstInvalid || fullNameInput;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFieldError(emailInput, 'email', 'Please enter a valid email address.');
      firstInvalid = firstInvalid || emailInput;
    }

    if (phone && !/^[0-9+\-\s().]{5,40}$/.test(phone)) {
      setFieldError(phoneInput, 'phone', 'Please enter a valid phone number or leave it blank.');
      firstInvalid = firstInvalid || phoneInput;
    }

    if (!ALLOWED_TYPES.includes(enquiryType)) {
      setFieldError(enquirySelect, 'enquiryType', 'Please choose an enquiry type.');
      firstInvalid = firstInvalid || enquirySelect;
    }

    if (message.length < 10) {
      setFieldError(messageInput, 'message', 'Please write a brief message (at least 10 characters).');
      firstInvalid = firstInvalid || messageInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const payload = {
      fullName,
      email,
      phone,
      enquiryType,
      message,
      _gotcha: gotcha
    };

    setSending(true);

    try {
      if (PREVIEW_DEMO_MODE) {
        await new Promise((resolve) => window.setTimeout(resolve, 650));
        form.reset();
        showStatus('success', 'Thank you for your message. It has been sent. (Preview demo mode)');
        return;
      }

      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      let data = null;
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        data = await response.json().catch(() => null);
      }

      if (response.ok && data && data.ok === true) {
        form.reset();
        showStatus('success', data.message || 'Thank you for your message. It has been sent.');
      } else {
        const serverMsg = data && typeof data.message === 'string' && data.message.trim()
          ? data.message.trim()
          : 'We could not send your message right now. Please try again or call/WhatsApp +234 803 860 0400.';
        showStatus('error', serverMsg);
      }
    } catch {
      showStatus(
        'error',
        'We could not send your message right now. Please try again or call/WhatsApp +234 803 860 0400.'
      );
    } finally {
      setSending(false);
    }
  });
})();


// =========================================================================
// 12. Home Page (index.html) Sliding Scroll-Reveal Choreography
// =========================================================================
(() => {
  // Scope strictly to index.html — zero effect on donate, contact, programmes, etc.
  const isHomePage = Boolean(
    document.getElementById('mission') &&
    document.getElementById('focus-areas') &&
    document.getElementById('team')
  );
  if (!isHomePage) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.body.classList.add('ot-home-slides');

  // Ordered targets on index.html: { selector, variant, staggerMs }
  const GROUPS = [
    // About / Story section
    { selector: '#about .editorial-story-header', variant: 'up', staggerMs: 0 },
    { selector: '#about .container > div:not(.vision-mission-grid) > .vm-card', variant: 'up', staggerMs: 0 },
    { selector: '#about .vision-mission-grid > .vm-card', variant: 'split', staggerMs: 100 },
    { selector: '#about .story-photo-grid > .story-photo-card', variant: 'split', staggerMs: 100 },

    // Our Focus split section + staggered checklist items
    { selector: '#focus-areas .focus-circle-wrap', variant: 'left', staggerMs: 0 },
    { selector: '#focus-areas .focus-content-wrap > .eyebrow, #focus-areas .focus-content-wrap > h2, #focus-areas .focus-content-wrap > p', variant: 'up', staggerMs: 70 },
    { selector: '#focus-areas .focus-checklist-grid > .focus-check-item', variant: 'up', staggerMs: 90 },

    // Support Us banner
    { selector: '.support-banner-section .support-banner-card', variant: 'up', staggerMs: 0 },

    // Our Approach & Who We Serve split section
    { selector: '#approach .approach-box', variant: 'left', staggerMs: 0 },
    { selector: '#who-we-serve.serve-box', variant: 'right', staggerMs: 100 },

    // Core Values, Partnerships & Our Commitment
    { selector: '#values .section-header', variant: 'up', staggerMs: 0 },
    { selector: '#values .values-grid > .value-item', variant: 'up', staggerMs: 85 },
    { selector: '#partners.vm-card', variant: 'up', staggerMs: 0 },
    { selector: '#commitment.vm-card', variant: 'up', staggerMs: 0 },

    // Board of Trustees
    { selector: '#team .section-header', variant: 'up', staggerMs: 0 },
    { selector: '#team .team-grid > .team-card', variant: 'up', staggerMs: 100 }
  ];

  const tracked = [];
  const seen = new Set();

  GROUPS.forEach(({ selector, variant, staggerMs }) => {
    const nodes = Array.from(document.querySelectorAll(selector));
    nodes.forEach((el, idx) => {
      if (seen.has(el) || el.closest('.hero-full') || el.closest('.bio-drawer')) return;
      seen.add(el);

      // Clear any generic Section 9 reveal classes so animations never conflict/double-run
      el.classList.remove('ot-reveal', 'ot-reveal-scale', 'is-visible');
      el.style.removeProperty('--reveal-delay');

      el.classList.add('home-slide');
      if (variant === 'left') {
        el.classList.add('home-slide-left');
      } else if (variant === 'right') {
        el.classList.add('home-slide-right');
      } else if (variant === 'split') {
        el.classList.add(idx % 2 === 0 ? 'home-slide-left' : 'home-slide-right');
      }

      const delay = staggerMs > 0 ? Math.min(idx * staggerMs, 480) : 0;
      el.style.setProperty('--home-slide-delay', `${delay}ms`);
      tracked.push({ el, delay });
    });
  });

  if (tracked.length === 0) return;

  const markSettled = (el) => {
    el.classList.add('is-settled');
  };

  const revealEl = (el, delay = 0) => {
    if (el.classList.contains('is-shown')) return;
    el.classList.add('is-shown');

    let cleaned = false;
    const done = () => {
      if (cleaned) return;
      cleaned = true;
      markSettled(el);
    };

    el.addEventListener(
      'transitionend',
      (e) => {
        if (e.target === el && e.propertyName === 'transform') {
          done();
        }
      },
      { once: true }
    );

    // Fallback cleanup so transform is always cleared even on background tabs
    window.setTimeout(done, delay + 950);
  };

  // Reduced motion: show every section & card immediately with zero movement
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    tracked.forEach(({ el }) => {
      el.classList.add('is-shown', 'is-settled');
    });
    return;
  }

  let observer = null;
  let pending = [];

  const initObserver = () => {
    if (observer) observer.disconnect();
    pending = [];

    const vh = window.innerHeight || 800;

    observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = tracked.find((item) => item.el === entry.target);
            revealEl(entry.target, match ? match.delay : 0);
            obs.unobserve(entry.target);
            pending = pending.filter((item) => item.el !== entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -4% 0px',
        threshold: 0.02
      }
    );

    tracked.forEach((item) => {
      const rect = item.el.getBoundingClientRect();
      // Above-the-fold or already passed elements stay immediately visible
      if (rect.top < vh * 0.96) {
        item.el.classList.add('is-shown', 'is-settled');
        return;
      }
      pending.push(item);
      observer.observe(item.el);
    });
  };

  // Safety failsafe for anchor jumps or ultra-fast scrolling
  let scrollRaf = null;
  const checkPassed = () => {
    scrollRaf = null;
    if (pending.length === 0) return;
    const vh = window.innerHeight || 800;
    for (let i = pending.length - 1; i >= 0; i--) {
      const item = pending[i];
      const rect = item.el.getBoundingClientRect();
      if (rect.top < vh * 0.98) {
        revealEl(item.el, item.delay);
        if (observer) observer.unobserve(item.el);
        pending.splice(i, 1);
      }
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (scrollRaf === null && pending.length > 0) {
        scrollRaf = window.requestAnimationFrame(checkPassed);
      }
    },
    { passive: true }
  );

  // Expose clean reset/replay helper (used when replaying page animations)
  window.otReplayHomeSlides = () => {
    tracked.forEach(({ el }) => {
      el.classList.remove('is-shown', 'is-settled');
    });
    // Force reflow so browser registers the reset state before observing again
    void document.body.offsetHeight;
    initObserver();
  };

  initObserver();
})();


// =========================================================================
// 13. Programmes Page (programmes.html) Sliding Scroll-Reveal Choreography
// =========================================================================
(() => {
  // Scope strictly to programmes.html — zero effect on index, donate, contact, etc.
  const isProgrammesPage = Boolean(
    document.getElementById('programmes') && !document.getElementById('mission')
  );
  if (!isProgrammesPage) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.body.classList.add('ot-programmes-slides');

  // Ordered targets on programmes.html: { selector, variant, staggerMs, animateOnLoad }
  const GROUPS = [
    // Section header (eyebrow, heading, intro paragraph)
    {
      selector: '#programmes .section-header > .eyebrow, #programmes .section-header > h1, #programmes .section-header > p',
      variant: 'up',
      staggerMs: 65,
      animateOnLoad: true
    },

    // Staggered programme cards (01–05 plus any additional cards in .values-grid)
    {
      selector: '#programmes .values-grid > .value-item',
      variant: 'up',
      staggerMs: 95,
      animateOnLoad: true
    },

    // Get Involved / Support or Volunteer CTA banner
    {
      selector: '#programmes .partners-banner',
      variant: 'up',
      staggerMs: 0,
      animateOnLoad: false
    },

    // Future-safe support for any extra headings, single cards, or split blocks inside <main>
    {
      selector: 'main > section .section-header',
      variant: 'up',
      staggerMs: 0,
      animateOnLoad: false
    },
    {
      selector: 'main > section .vm-card',
      variant: 'up',
      staggerMs: 95,
      animateOnLoad: false
    },
    {
      selector: 'main > section .approach-box',
      variant: 'left',
      staggerMs: 0,
      animateOnLoad: false
    },
    {
      selector: 'main > section .serve-box',
      variant: 'right',
      staggerMs: 100,
      animateOnLoad: false
    }
  ];

  const tracked = [];
  const seen = new Set();

  GROUPS.forEach(({ selector, variant, staggerMs, animateOnLoad }) => {
    const nodes = Array.from(document.querySelectorAll(selector));
    nodes.forEach((el, idx) => {
      // Avoid duplicates, fixed drawers/footer, and nested/parent conflicts with tracked containers
      if (
        seen.has(el) ||
        el.closest('.bio-drawer') ||
        el.closest('footer') ||
        (el.parentElement && el.parentElement.closest('.prog-slide')) ||
        el.querySelector('.prog-slide')
      ) {
        return;
      }
      seen.add(el);

      // Clear any generic Section 9 reveal classes so animations never conflict/double-run
      el.classList.remove('ot-reveal', 'ot-reveal-scale', 'is-visible');
      el.style.removeProperty('--reveal-delay');

      // Ensure parent .section-header does not carry stale Section 9 reveal hiding children
      const parentSectionHeader = el.closest('.section-header');
      if (parentSectionHeader && parentSectionHeader !== el) {
        parentSectionHeader.classList.remove('ot-reveal', 'ot-reveal-scale', 'is-visible');
        parentSectionHeader.style.removeProperty('--reveal-delay');
      }

      el.classList.add('prog-slide');
      if (variant === 'left') {
        el.classList.add('prog-slide-left');
      } else if (variant === 'right') {
        el.classList.add('prog-slide-right');
      } else if (variant === 'split') {
        el.classList.add(idx % 2 === 0 ? 'prog-slide-left' : 'prog-slide-right');
      }

      const delay = staggerMs > 0 ? Math.min(idx * staggerMs, 600) : 0;
      el.style.setProperty('--prog-slide-delay', `${delay}ms`);
      tracked.push({ el, delay, animateOnLoad });
    });
  });

  if (tracked.length === 0) return;

  const markSettled = (el) => {
    el.classList.add('is-settled');
  };

  const revealEl = (el, delay = 0) => {
    if (el.classList.contains('is-shown')) return;
    el.classList.add('is-shown');

    let cleaned = false;
    const done = () => {
      if (cleaned) return;
      cleaned = true;
      markSettled(el);
    };

    el.addEventListener(
      'transitionend',
      (e) => {
        if (e.target === el && e.propertyName === 'transform') {
          done();
        }
      },
      { once: true }
    );

    // Fallback cleanup so transform is always cleared even on background tabs
    window.setTimeout(done, delay + 950);
  };

  // Reduced motion: show every section & card immediately with zero movement
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    tracked.forEach(({ el }) => {
      el.classList.add('is-shown', 'is-settled');
    });
    return;
  }

  let observer = null;
  let pending = [];

  const initObserver = (replayMode = false) => {
    if (observer) observer.disconnect();
    pending = [];

    const vh = window.innerHeight || 800;

    observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = tracked.find((item) => item.el === entry.target);
            revealEl(entry.target, match ? match.delay : 0);
            obs.unobserve(entry.target);
            pending = pending.filter((item) => item.el !== entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -4% 0px',
        threshold: 0.02
      }
    );

    const immediateQueue = [];

    tracked.forEach((item) => {
      const rect = item.el.getBoundingClientRect();
      // Above-the-fold or already passed elements stay immediately visible
      if (rect.top < vh * 0.96) {
        if (replayMode || item.animateOnLoad) {
          immediateQueue.push(item);
        } else {
          item.el.classList.add('is-shown', 'is-settled');
        }
        return;
      }
      pending.push(item);
      observer.observe(item.el);
    });

    if (immediateQueue.length > 0) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          immediateQueue.forEach(({ el, delay }) => revealEl(el, delay));
        });
      });
    }
  };

  // Safety failsafe for anchor jumps or ultra-fast scrolling
  let scrollRaf = null;
  const checkPassed = () => {
    scrollRaf = null;
    if (pending.length === 0) return;
    const vh = window.innerHeight || 800;
    for (let i = pending.length - 1; i >= 0; i--) {
      const item = pending[i];
      const rect = item.el.getBoundingClientRect();
      if (rect.top < vh * 0.98) {
        revealEl(item.el, item.delay);
        if (observer) observer.unobserve(item.el);
        pending.splice(i, 1);
      }
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (scrollRaf === null && pending.length > 0) {
        scrollRaf = window.requestAnimationFrame(checkPassed);
      }
    },
    { passive: true }
  );

  // Expose clean reset/replay helper (used when replaying page animations)
  window.otReplayProgrammesSlides = () => {
    tracked.forEach(({ el }) => {
      el.classList.remove('is-shown', 'is-settled');
    });
    // Force reflow so browser registers the reset state before observing again
    void document.body.offsetHeight;
    initObserver(true);
  };

  initObserver(false);
})();


// =========================================================================
// 14. Contact Pop-Up (#contactPopup) Targeted Wheel & Touch Scroll Guard
// =========================================================================
(() => {
  const findScrollableAncestor = (target, root) => {
    let node = target && target.nodeType === 1 ? target : target && target.parentElement;
    while (node && node !== root.parentElement) {
      if (node.nodeType === 1) {
        const style = window.getComputedStyle(node);
        const canScrollY =
          (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
          node.scrollHeight > node.clientHeight + 1;
        if (canScrollY) return node;
      }
      if (node === root) break;
      node = node.parentElement;
    }
    return null;
  };

  const canElementScrollX = (el) => {
    if (!el || el.nodeType !== 1) return false;
    const style = window.getComputedStyle(el);
    return (
      (style.overflowX === 'auto' || style.overflowX === 'scroll') &&
      el.scrollWidth > el.clientWidth + 1
    );
  };

  const bindScrollGuard = () => {
    const popup = document.getElementById('contactPopup');
    if (!popup || popup.dataset.otScrollGuardBound === 'true') return Boolean(popup);
    popup.dataset.otScrollGuardBound = 'true';

    // Desktop / trackpad wheel containment
    popup.addEventListener(
      'wheel',
      (e) => {
        if (!popup.classList.contains('open')) return;

        const scroller = findScrollableAncestor(e.target, popup);
        if (!scroller) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        const hasVerticalIntent = e.deltaY !== 0;
        const hasHorizontalIntent = e.deltaX !== 0;

        if (hasVerticalIntent) {
          const atTop = scroller.scrollTop <= 0;
          const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
          if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
        }

        if (!hasVerticalIntent && hasHorizontalIntent && !canElementScrollX(scroller)) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      { passive: false }
    );

    // Mobile / tablet touch drag containment (never blocks taps on links/buttons/Copy)
    let touchStartY = 0;
    let touchStartX = 0;

    popup.addEventListener(
      'touchstart',
      (e) => {
        if (!popup.classList.contains('open') || e.touches.length !== 1) return;
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );

    popup.addEventListener(
      'touchmove',
      (e) => {
        if (!popup.classList.contains('open') || e.touches.length !== 1) return;

        const currentY = e.touches[0].clientY;
        const currentX = e.touches[0].clientX;
        const deltaY = touchStartY - currentY;
        const deltaX = touchStartX - currentX;

        if (Math.abs(deltaY) < 1 && Math.abs(deltaX) < 1) return;

        const scroller = findScrollableAncestor(e.target, popup);
        if (!scroller) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        touchStartY = currentY;
        touchStartX = currentX;

        if (Math.abs(deltaY) >= Math.abs(deltaX)) {
          const atTop = scroller.scrollTop <= 0;
          const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
          if ((deltaY < 0 && atTop) || (deltaY > 0 && atBottom)) {
            e.preventDefault();
            e.stopPropagation();
          }
        } else if (!canElementScrollX(scroller)) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      { passive: false }
    );

    return true;
  };

  if (!bindScrollGuard()) {
    document.addEventListener('DOMContentLoaded', bindScrollGuard, { once: true });
  }
})();


// =========================================================================
// 15. Safe Link Prefetching, Bio-Open Contact Hide & Smooth Bio Drawer State
// =========================================================================
(() => {
  // A. Lightweight internal .html link prefetching (NO prerender — keeps animations fresh)
  const prefetched = new Set();

  const shouldPrefetch = (link) => {
    if (!link || link.hasAttribute('download') || link.target === '_blank') return null;
    const rawHref = link.getAttribute('href');
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:')
    ) {
      return null;
    }

    let url;
    try {
      url = new URL(rawHref, window.location.href);
    } catch {
      return null;
    }

    if (url.origin !== window.location.origin) return null;
    if (/send-email\.php/i.test(url.pathname)) return null;
    if (!/\.html?$/i.test(url.pathname)) return null;
    if (url.pathname === window.location.pathname) return null;

    // Strip hash for clean single prefetch per document
    url.hash = '';
    return url.href;
  };

  const prefetchFromEvent = (e) => {
    const target = e.target && e.target.nodeType === 1 ? e.target : null;
    const link = target ? target.closest('a[href]') : null;
    const href = shouldPrefetch(link);
    if (!href || prefetched.has(href)) return;

    prefetched.add(href);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = href;
    document.head.appendChild(hint);
  };

  document.addEventListener('mouseover', prefetchFromEvent, { passive: true });
  document.addEventListener('touchstart', prefetchFromEvent, { passive: true });

  // B. Hide floating Contact Us widget & close #contactPopup whenever #bioDrawer is open
  //    plus coordinate smooth closing exit before removing body.ot-bio-open
  const initBioLifecycle = () => {
    const drawer = document.getElementById('bioDrawer');
    if (!drawer || drawer.dataset.otBioLifecycleBound === 'true') return Boolean(drawer);
    drawer.dataset.otBioLifecycleBound = 'true';

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let closeTimer = null;
    let lastIsOpen = null;

    const closeContactPopupCleanly = () => {
      const popup = document.getElementById('contactPopup');
      const widgetBtn = document.getElementById('contactWidgetBtn');
      if (popup) {
        if (popup.classList.contains('open')) popup.classList.remove('open');
        if (popup.getAttribute('aria-hidden') !== 'true') popup.setAttribute('aria-hidden', 'true');
      }
      if (widgetBtn && widgetBtn.getAttribute('aria-expanded') !== 'false') {
        widgetBtn.setAttribute('aria-expanded', 'false');
      }
    };

    const setClosingClass = (active) => {
      if (active && !drawer.classList.contains('is-closing')) {
        drawer.classList.add('is-closing');
      } else if (!active && drawer.classList.contains('is-closing')) {
        drawer.classList.remove('is-closing');
      }
    };

    const syncBioState = (force = false) => {
      const isOpen = drawer.classList.contains('open');
      if (!force && isOpen === lastIsOpen) return;
      lastIsOpen = isOpen;

      if (isOpen) {
        if (closeTimer !== null) {
          window.clearTimeout(closeTimer);
          closeTimer = null;
        }
        setClosingClass(false);
        if (drawer.getAttribute('aria-hidden') !== 'false') drawer.setAttribute('aria-hidden', 'false');
        if (!document.body.classList.contains('ot-bio-open')) document.body.classList.add('ot-bio-open');
        closeContactPopupCleanly();
        return;
      }

      // Closing path: let exit transition finish cleanly before releasing body.ot-bio-open
      if (drawer.getAttribute('aria-hidden') !== 'true') drawer.setAttribute('aria-hidden', 'true');
      if (prefersReducedMotion || !document.body.classList.contains('ot-bio-open')) {
        setClosingClass(false);
        if (document.body.classList.contains('ot-bio-open')) document.body.classList.remove('ot-bio-open');
        return;
      }

      if (closeTimer !== null) window.clearTimeout(closeTimer);
      setClosingClass(true);

      // Timeout fallback guarantees Contact Us button always restores cleanly even after rapid toggles
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        if (!drawer.classList.contains('open')) {
          setClosingClass(false);
          if (document.body.classList.contains('ot-bio-open')) document.body.classList.remove('ot-bio-open');
        }
      }, 280);
    };

    // Initial sync BEFORE observing so startup never queues self-triggered mutations
    syncBioState(true);

    // Only react when the 'open' class actually flips — never on is-closing / bio-swiping / bio-snap
    if ('MutationObserver' in window) {
      const bioObserver = new MutationObserver(() => {
        if (drawer.classList.contains('open') !== lastIsOpen) {
          syncBioState();
        }
      });
      bioObserver.observe(drawer, { attributes: true, attributeFilter: ['class'] });
    }

    return true;
  };

  if (!initBioLifecycle()) {
    document.addEventListener('DOMContentLoaded', initBioLifecycle, { once: true });
  }
})();