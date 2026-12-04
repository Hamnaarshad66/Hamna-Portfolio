/* =========================================
   HAMNA ARSHAD PORTFOLIO — INTERACTIVE SCRIPTS
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    /* 1. Preloader */
    const preloader = document.getElementById('preloader');
    const hidePreloader = () => {
        if (preloader && !preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
        }
    };
    window.addEventListener('load', () => setTimeout(hidePreloader, 350));
    setTimeout(hidePreloader, 1600);

    /* 2. Dark / Light Theme Toggle */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('selected-theme');

    const updateThemeIcon = () => {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (!icon) return;
        if (body.classList.contains('light-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    };

    if (savedTheme === 'light') {
        body.classList.add('light-mode');
    } else {
        body.classList.remove('light-mode');
    }
    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            localStorage.setItem('selected-theme', body.classList.contains('light-mode') ? 'light' : 'dark');
            updateThemeIcon();
        });
    }

    /* 3. Mobile Navigation Toggle */
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');
    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = menuIcon.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });
        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                const icon = menuIcon.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    /* 4. Typewriter Effect */
    const typingEl = document.querySelector('.typing-text');
    if (typingEl) {
        const phrases = [
            "Responsive Websites",
            "WooCommerce Stores",
            "Modern Frontend UIs",
            "SEO-Driven Brands"
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;

        const typeLoop = () => {
            const current = phrases[phraseIdx];
            if (!isDeleting) {
                typingEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                if (charIdx === current.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 1800);
                    return;
                }
                setTimeout(typeLoop, 75);
            } else {
                typingEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                if (charIdx === 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                    setTimeout(typeLoop, 300);
                    return;
                }
                setTimeout(typeLoop, 42);
            }
        };
        typeLoop();
    }

    /* 5. Sticky Header, Scroll Progress & Active Nav Highlight */
    const header = document.querySelector('.header');
    const scrollProgress = document.getElementById('scroll-progress');
    const toTopBtn = document.querySelector('.to-top');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (header) header.classList.toggle('sticky', scrollY > 40);
        if (toTopBtn) toTopBtn.classList.toggle('active', scrollY > 450);

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
            scrollProgress.style.width = `${pct}%`;
        }

        sections.forEach(sec => {
            const top = sec.offsetTop - 160;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    /* 6. Skill Bars Animation */
    const skillLines = document.querySelectorAll('.skill-line');
    const animateSkills = () => {
        skillLines.forEach(line => {
            const rect = line.getBoundingClientRect();
            const span = line.querySelector('span');
            if (span && rect.top < window.innerHeight - 40) {
                span.style.width = line.getAttribute('data-width') || '90%';
            }
        });
    };
    window.addEventListener('scroll', animateSkills);
    animateSkills();

    /* 7. Portfolio Category Filtering */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const cat = item.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    /* 8. Project Case Study Modal */
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalCategory = document.getElementById('modal-category');
    const modalDesc = document.getElementById('modal-desc');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalStack = document.getElementById('modal-stack');
    const modalLiveLink = document.getElementById('modal-live-link');

    document.querySelectorAll('.project-detail-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!modal) return;
            modalTitle.textContent = btn.getAttribute('data-title') || '';
            modalCategory.textContent = btn.getAttribute('data-category') || '';
            modalDesc.textContent = btn.getAttribute('data-desc') || '';

            const highlights = (btn.getAttribute('data-highlights') || '').split(';').filter(Boolean);
            modalHighlights.innerHTML = highlights
                .map(h => `<li><i class="fa-solid fa-circle-check"></i> <span>${h.trim()}</span></li>`)
                .join('');

            const stacks = (btn.getAttribute('data-stack') || '').split(',').filter(Boolean);
            modalStack.innerHTML = stacks
                .map(s => `<span class="modal-tag">${s.trim()}</span>`)
                .join('');

            const liveUrl = btn.getAttribute('data-live') || '#contact';
            modalLiveLink.setAttribute('href', liveUrl);
            if (liveUrl.startsWith('#')) {
                modalLiveLink.removeAttribute('target');
                modalLiveLink.innerHTML = `Discuss Similar Project <i class="fa-solid fa-arrow-right"></i>`;
            } else {
                modalLiveLink.setAttribute('target', '_blank');
                modalLiveLink.innerHTML = `Visit Live Project <i class="fa-solid fa-arrow-up-right-from-square"></i>`;
            }

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    if (modalClose && modal) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
        });
        modal.addEventListener('click', e => {
            if (e.target === modal) {
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    /* 9. FAQ Accordion */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isOpen) item.classList.add('active');
            });
        }
    });

    /* 10. Contact Form AJAX + Mailto Fallback */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    if (contactForm) {
        contactForm.addEventListener('submit', async e => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn ? submitBtn.textContent : 'Send Message';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }

            const formData = new FormData(contactForm);
            try {
                const res = await fetch('https://formsubmit.co/ajax/hamnaarshad075@gmail.com', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json' },
                    body: formData
                });
                if (res.ok) {
                    if (formStatus) {
                        formStatus.className = 'form-status-msg success';
                        formStatus.textContent = 'Thank you! Your message has been sent directly to Hamna Arshad.';
                    }
                    if (typeof confetti === 'function') {
                        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
                    }
                    contactForm.reset();
                } else {
                    throw new Error('Submission fallback');
                }
            } catch (err) {
                const name = encodeURIComponent(formData.get('name') || '');
                const email = encodeURIComponent(formData.get('email') || '');
                const msg = encodeURIComponent(formData.get('message') || '');
                window.location.href = `mailto:hamnaarshad075@gmail.com?subject=Portfolio%20Inquiry%20from%20${name}&body=From:%20${name}%20(${email})%0A%0A${msg}`;
                if (formStatus) {
                    formStatus.className = 'form-status-msg info';
                    formStatus.textContent = 'Opening your email client to send directly to hamnaarshad075@gmail.com...';
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    }

    /* 11. Subtle Particles Background */
    if (typeof particlesJS === 'function' && document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 36, density: { enable: true, value_area: 900 } },
                color: { value: '#38bdf8' },
                shape: { type: 'circle' },
                opacity: { value: 0.22, random: true },
                size: { value: 2.5, random: true },
                line_linked: { enable: true, distance: 150, color: '#38bdf8', opacity: 0.12, width: 1 },
                move: { enable: true, speed: 1.2, direction: 'none', out_mode: 'out' }
            },
            interactivity: {
                detect_on: 'canvas',
                events: { onhover: { enable: true, mode: 'grab' }, resize: true },
                modes: { grab: { distance: 140, line_linked: { opacity: 0.35 } } }
            },
            retina_detect: true
        });
    }

    /* 12. Hero Interactive Live Project Showcase */
    const showcaseTabs = document.querySelectorAll('.showcase-tab');
    const showcaseImg = document.getElementById('showcase-img');
    const showcaseTitle = document.getElementById('showcase-title');
    const showcaseSub = document.getElementById('showcase-sub');
    const showcaseUrl = document.getElementById('showcase-url');
    const showcaseExt = document.getElementById('showcase-ext');
    const showcaseVisit = document.getElementById('showcase-visit');

    if (showcaseTabs.length && showcaseImg) {
        let currentSlide = 0;
        let autoTimer = null;

        const activateTab = (idx) => {
            const tab = showcaseTabs[idx];
            if (!tab) return;
            showcaseTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            showcaseImg.style.opacity = '0.35';
            setTimeout(() => {
                showcaseImg.src = tab.getAttribute('data-img') || 'images/project4.jpg';
                showcaseImg.style.opacity = '1';
            }, 140);

            if (showcaseTitle) showcaseTitle.textContent = tab.getAttribute('data-title') || '';
            if (showcaseSub) showcaseSub.textContent = tab.getAttribute('data-sub') || '';
            if (showcaseUrl) {
                const span = showcaseUrl.querySelector('span');
                if (span) span.textContent = tab.getAttribute('data-url') || '';
            }
            const href = tab.getAttribute('data-href') || '#portfolio';
            if (showcaseExt) showcaseExt.href = href;
            if (showcaseVisit) showcaseVisit.href = href;
            currentSlide = idx;
        };

        showcaseTabs.forEach((tab, idx) => {
            tab.addEventListener('click', () => {
                activateTab(idx);
                if (autoTimer) clearInterval(autoTimer);
            });
        });

        autoTimer = setInterval(() => {
            const next = (currentSlide + 1) % showcaseTabs.length;
            activateTab(next);
        }, 4500);
    }
});
