/* ================================================
   PROFESSIONAL PORTFOLIO - GAURAV VISHWAS
   Clean, Corporate-Grade JavaScript
   ================================================ */

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initHeader();
    initMobileMenu();
    initSmoothScroll();
    initActiveNavLinks();
    initSkillBars();
    initBackToTop();
    initContactForm();
    initFadeInAnimations();
});

// ============ SCROLL PROGRESS BAR ============
function initScrollProgress() {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;

    function updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    }

    window.addEventListener('scroll', updateProgress);
    updateProgress();
}

// ============ HEADER ============
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    let ticking = false;

    function updateHeader() {
        const scrollY = window.scrollY;
        
        // Add scrolled class
        if (header) {
            header.classList.toggle('scrolled', scrollY > 50);
        }
        
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });
}

// ============ MOBILE MENU ============
function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-link');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('active');
        });
    });
}

// ============ SMOOTH SCROLL ============
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const header = document.getElementById('header');
                const offset = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============ ACTIVE NAV LINKS ============
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollY = window.scrollY;
        const header = document.getElementById('header');
        const offset = header ? header.offsetHeight + 100 : 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - offset;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

// ============ SKILL BARS ANIMATION ============
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const progress = bar.getAttribute('data-progress') || '0';
                
                setTimeout(() => {
                    bar.style.width = `${progress}%`;
                }, 200);
                
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
}

// ============ BACK TO TOP ============
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    function toggleVisibility() {
        if (btn) {
            btn.classList.toggle('visible', window.scrollY > 500);
        }
    }

    window.addEventListener('scroll', toggleVisibility);

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============ CONTACT FORM ============
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;

        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.setAttribute('disabled', 'true');

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));

        submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.removeAttribute('disabled');
            form.reset();
        }, 3000);
    });
}

// ============ FADE IN ANIMATIONS ============
function initFadeInAnimations() {
    const elements = document.querySelectorAll('.section-header, .about-content, .about-info, .timeline-item, .skill-category, .project-card, .education-card, .contact-info, .contact-form');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in-up');
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}