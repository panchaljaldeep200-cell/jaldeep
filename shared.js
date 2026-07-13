// Shared JavaScript for Kindred Paws Website Unification
// Manages common states: theme (dark/light), membership plan, and appointments list.

(function () {
    // Synchronously inject all layout, FOUC-prevention, and navbar styles
    const style = document.createElement('style');
    style.textContent = `
      .material-symbols-outlined {
        opacity: 0;
        transition: opacity 0.25s ease;
      }
      body {
        animation: lmFadeIn 0.3s ease-out forwards;
      }
      @keyframes lmFadeIn {
        from { opacity: 0; transform: translateY(2px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .lm-nav-root {
        --bg: #fbfaf6;
        --bg-blur: rgba(251, 250, 246, 0.75);
        --ink: #23221f;
        --muted: #7a776d;
        --accent: #ffe088;
        --accent-soft: #fff3d1;
        --line: #ece8de;
        --pill: #f1efe6;
        font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, sans-serif;
      }
      .lm-nav-root * { box-sizing: border-box; }
      .lm-nav-root nav {
        position: sticky;
        top: 0;
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 32px;
        background: var(--bg-blur);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border-bottom: 1px solid transparent;
        transition: border-color 0.4s ease, box-shadow 0.4s ease, padding 0.3s ease;
      }
      .lm-nav-root nav.scrolled {
        border-bottom: 1px solid var(--line);
        box-shadow: 0 6px 24px rgba(35, 34, 31, 0.06);
        padding: 10px 32px;
      }
      .lm-nav-root .logo {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 700;
        font-size: 20px;
        letter-spacing: -0.02em;
        color: var(--ink);
        text-decoration: none;
        cursor: pointer;
      }
      .lm-nav-root .logo-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--accent);
        animation: lm-pulse 2.4s ease-in-out infinite;
      }
      @keyframes lm-pulse {
        0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 224, 136, 0.6); }
        50% { transform: scale(1.15); box-shadow: 0 0 0 6px rgba(255, 224, 136, 0); }
      }
      .lm-nav-root .links {
        display: flex;
        align-items: center;
        gap: 4px;
        position: relative;
        list-style: none;
        margin: 0;
        padding: 6px;
        background: var(--pill);
        border-radius: 999px;
        isolation: isolate;
      }
      .lm-nav-root .links li { position: static; }
      .lm-nav-root .links a {
        position: relative;
        display: inline-block;
        padding: 9px 18px;
        color: var(--muted);
        text-decoration: none;
        font-size: 14.5px;
        font-weight: 600;
        border-radius: 999px;
        z-index: 2;
        transition: color 0.3s ease;
      }
      .lm-nav-root .links a:hover { color: var(--ink); }
      .lm-nav-root .links a.active { color: var(--ink); }
      .lm-nav-root .pill-indicator {
        position: absolute;
        top: 6px;
        left: 6px;
        height: calc(100% - 12px);
        background: var(--accent);
        border-radius: 999px;
        z-index: 1;
        transition: left 0.35s cubic-bezier(0.65, 0, 0.35, 1), width 0.35s cubic-bezier(0.65, 0, 0.35, 1);
        box-shadow: 0 4px 14px rgba(255, 224, 136, 0.4);
      }
      .lm-nav-root .actions {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .lm-nav-root .btn-cta {
        background: var(--ink);
        color: #fff;
        border: none;
        padding: 10px 20px;
        border-radius: 999px;
        font-size: 14.5px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, background 0.25s ease, color 0.25s ease;
      }
      .lm-nav-root .btn-cta:hover {
        background: var(--accent);
        color: var(--ink);
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 8px 20px rgba(255, 224, 136, 0.45);
      }
      .lm-nav-root .btn-cta:active { transform: translateY(0) scale(0.98); }
      .lm-nav-root .burger {
        display: none;
        flex-direction: column;
        gap: 5px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 8px;
      }
      .lm-nav-root .burger span {
        width: 22px;
        height: 2px;
        background: var(--ink);
        border-radius: 2px;
        transition: transform 0.3s ease, opacity 0.3s ease;
      }
      .lm-nav-root .burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
      .lm-nav-root .burger.open span:nth-child(2) { opacity: 0; }
      .lm-nav-root .burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
      .lm-nav-root .mobile-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--bg);
        border-bottom: 1px solid var(--line);
        overflow: hidden;
        max-height: 0;
        transition: max-height 0.4s ease;
      }
      .lm-nav-root .mobile-menu.open { max-height: 320px; }
      .lm-nav-root .mobile-menu ul {
        list-style: none;
        margin: 0;
        padding: 12px 24px 20px;
        display: flex;
        flex-direction: column;
      }
      .lm-nav-root .mobile-menu li {
        opacity: 0;
        transform: translateY(-8px);
        transition: opacity 0.35s ease, transform 0.35s ease;
      }
      .lm-nav-root .mobile-menu.open li { opacity: 1; transform: translateY(0); }
      .lm-nav-root .mobile-menu.open li:nth-child(1) { transition-delay: 0.05s; }
      .lm-nav-root .mobile-menu.open li:nth-child(2) { transition-delay: 0.1s; }
      .lm-nav-root .mobile-menu.open li:nth-child(3) { transition-delay: 0.15s; }
      .lm-nav-root .mobile-menu.open li:nth-child(4) { transition-delay: 0.2s; }
      .lm-nav-root .mobile-menu.open li:nth-child(5) { transition-delay: 0.25s; }
      .lm-nav-root .mobile-menu a {
        display: block;
        padding: 12px 4px;
        color: var(--ink);
        text-decoration: none;
        font-size: 16px;
        font-weight: 500;
        border-bottom: 1px solid var(--line);
      }
      @media (max-width: 760px) {
        .lm-nav-root .links { display: none; }
        .lm-nav-root .burger { display: flex; }
        .lm-nav-root .mobile-menu { display: block; }
      }
    `;
    document.head.appendChild(style);

    // 1. Initial State Setup
    const defaultAppointments = [
        {
            id: 'apt-1',
            type: 'Grooming',
            title: 'Full Spa Treatment',
            provider: 'Sarah W.',
            dateTime: 'Oct 24, 10:30 AM',
            notes: 'Trimmed nails, coat de-shedded.',
            date: 'Oct 24, 2026'
        },
        {
            id: 'apt-2',
            type: 'Checkup',
            title: 'Dental Cleaning',
            provider: 'Main Street Clinic',
            dateTime: 'Nov 05, 02:00 PM',
            notes: 'Routine cleaning and plaque removal.',
            date: 'Nov 05, 2026'
        }
    ];

    const defaultPastVisits = [
        {
            date: 'Sept 12, 2026',
            type: 'vaccines',
            service: 'Annual Vaccination',
            provider: 'Dr. James Peterson',
            notes: 'Excellent vitals, heart rate normal.',
            hasReport: true
        },
        {
            date: 'Aug 05, 2026',
            type: 'content_cut',
            service: 'Summer Grooming',
            provider: 'Paws & Claws Spa',
            notes: 'Trimmed nails, coat de-shedded.',
            hasReport: false
        },
        {
            date: 'May 21, 2026',
            type: 'stethoscope',
            service: 'Emergency Consultation',
            provider: 'Night Owl ER',
            notes: 'Mild upset stomach. Recovery fast.',
            hasReport: true
        }
    ];

    if (!localStorage.getItem('kp_appointments')) {
        localStorage.setItem('kp_appointments', JSON.stringify(defaultAppointments));
    }
    if (!localStorage.getItem('kp_past_visits')) {
        localStorage.setItem('kp_past_visits', JSON.stringify(defaultPastVisits));
    }
    if (!localStorage.getItem('kp_membership')) {
        localStorage.setItem('kp_membership', 'Basic');
    }
    if (!localStorage.getItem('kp_savings')) {
        localStorage.setItem('kp_savings', '120.00'); // Initial savings
    }

    // 2. Theme Management
    function initTheme() {
        const theme = 'light';
        document.documentElement.className = theme;
        updateThemeToggleIcons(theme);
    }

    function toggleTheme() {
        const current = localStorage.getItem('kp_theme') || 'light';
        const next = current === 'light' ? 'dark' : 'light';
        localStorage.setItem('kp_theme', next);
        document.documentElement.className = next;
        updateThemeToggleIcons(next);
    }

    function updateThemeToggleIcons(theme) {
        const icons = document.querySelectorAll('[data-icon="settings"]');
        icons.forEach(el => {
            el.innerHTML = theme === 'light' ? 'dark_mode' : 'light_mode';
            el.title = theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
            el.style.cursor = 'pointer';
        });
    }


    function injectNavbar() {
        const nav = document.getElementById('lmNavbar');
        if (!nav) return;
        const links = document.querySelectorAll('#lmLinks a');
        const pill = document.getElementById('lmPillIndicator');
        const linksContainer = document.getElementById('lmLinks');
        const burger = document.getElementById('lmBurger');
        const mobileMenu = document.getElementById('lmMobileMenu');

        function movePill(el) {
            const containerRect = linksContainer.getBoundingClientRect();
            const linkRect = el.getBoundingClientRect();
            pill.style.left = (linkRect.left - containerRect.left) + 'px';
            pill.style.width = linkRect.width + 'px';
        }

        function initPill() {
            const path = window.location.pathname;
            const pageName = path.split("/").pop() || 'index.html';

            let active = null;
            links.forEach(link => {
                const page = link.getAttribute('data-page');
                if (page === pageName || (pageName === '' && page === 'index.html')) {
                    link.classList.add('active');
                    active = link;
                } else {
                    link.classList.remove('active');
                }
            });

            if (!active) return;
            pill.style.transition = 'none';
            movePill(active);
            requestAnimationFrame(() => {
                pill.style.transition = 'left 0.35s cubic-bezier(0.65, 0, 0.35, 1), width 0.35s cubic-bezier(0.65, 0, 0.35, 1)';
            });
        }

        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 10);
        });

        burger.addEventListener('click', () => {
            burger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });

        window.addEventListener('resize', initPill);
        initPill();
    }

    // Bind events on load
    window.addEventListener('DOMContentLoaded', () => {
        initTheme();
        injectNavbar();

        // Fade in material icons once fonts are downloaded to prevent unstyled text flashes
        const icons = document.querySelectorAll('.material-symbols-outlined');
        if (document.fonts) {
            document.fonts.ready.then(() => {
                icons.forEach(el => el.style.opacity = '1');
            });
        } else {
            icons.forEach(el => el.style.opacity = '1');
        }

        const settingsIcons = document.querySelectorAll('[data-icon="settings"]');
        settingsIcons.forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                toggleTheme();
            });
        });

        // 3. Mobile Hamburger Menu Toggle
        const menuBtn = document.getElementById('mobile-menu-btn');
        const menuDrawer = document.getElementById('mobile-menu-drawer');
        if (menuBtn && menuDrawer) {
            menuBtn.addEventListener('click', () => {
                menuDrawer.classList.toggle('hidden');
                const isHidden = menuDrawer.classList.contains('hidden');
                menuBtn.innerHTML = isHidden ?
                    '<span class="material-symbols-outlined text-3xl">menu</span>' :
                    '<span class="material-symbols-outlined text-3xl">close</span>';
            });
        }

        // 4. Active Link Highlight
        const path = window.location.pathname;
        const pageName = path.split("/").pop();

        const navLinks = document.querySelectorAll('.nav-link, aside nav a');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href) {
                const linkPage = href.split('/').pop();
                if (linkPage === pageName || (pageName === '' && linkPage === 'index.html')) {
                    link.classList.remove('text-on-surface-variant', 'dark:text-outline-variant');
                    link.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'font-bold');

                    // Desktop active line indicator
                    if (link.classList.contains('desktop-nav-link')) {
                        link.classList.add('border-b-2', 'border-primary', 'dark:border-primary-fixed-dim', 'pb-1');
                    } else if (link.classList.contains('mobile-nav-link')) {
                        link.classList.add('bg-primary/5', 'px-3', 'py-1', 'rounded-lg');
                    }

                    if (link.tagName === 'A' && link.parentElement.tagName !== 'NAV' && !link.classList.contains('nav-link')) {
                        // For sidebar style active
                        link.classList.add('bg-primary-container', 'dark:bg-primary', 'text-on-primary-container', 'dark:text-on-primary');
                    }
                } else {
                    if (link.classList.contains('desktop-nav-link')) {
                        link.classList.add('pb-[6px]');
                    }
                }
            }
        });

        // 5. Smooth Button & Nav Link Tactile Interactions (Scale)
        const interactiveElements = document.querySelectorAll('button, .orbit-icon, .nav-link, aside nav a, #lmLinks a');
        interactiveElements.forEach(el => {
            el.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease';

            el.addEventListener('mouseenter', () => {
                el.style.transform = 'scale(1.04)';
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'scale(1)';
            });

            el.addEventListener('mousedown', () => {
                el.style.transform = 'scale(0.97)';
            });

            el.addEventListener('mouseup', () => {
                el.style.transform = 'scale(1.04)';
            });
        });

        // 7. Smooth Entry Reveal Transitions
        const observerOptions = {
            threshold: 0.05,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0px)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const scrollSections = document.querySelectorAll('section');
        scrollSections.forEach(sec => {
            if (sec.classList.contains('hero-gradient') || sec.closest('header') || sec.closest('footer') || sec.closest('aside')) return;
            sec.style.opacity = '0';
            sec.style.transform = 'translateY(25px)';
            sec.style.transition = 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
            revealObserver.observe(sec);
        });
    });

    // 5. Global State Accessors
    window.KP_State = {
        getAppointments: () => JSON.parse(localStorage.getItem('kp_appointments')),
        addAppointment: (apt) => {
            const list = JSON.parse(localStorage.getItem('kp_appointments'));
            apt.id = 'apt-' + Date.now();
            list.push(apt);
            localStorage.setItem('kp_appointments', JSON.stringify(list));
            // Increment savings slightly upon booking
            const currentSavings = parseFloat(localStorage.getItem('kp_savings'));
            localStorage.setItem('kp_savings', (currentSavings + 15.00).toFixed(2));
        },
        getPastVisits: () => JSON.parse(localStorage.getItem('kp_past_visits')),
        getMembership: () => localStorage.getItem('kp_membership'),
        setMembership: (tier) => {
            localStorage.setItem('kp_membership', tier);
            if (tier === 'Pro') {
                localStorage.setItem('kp_savings', '432.50');
            } else if (tier === 'Elite') {
                localStorage.setItem('kp_savings', '850.00');
            } else {
                localStorage.setItem('kp_savings', '120.00');
            }
        },
        getSavings: () => localStorage.getItem('kp_savings')
    };
})();
