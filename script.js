/* =========================================
   FILENAME: script.js
   DESCRIPTION: Main JavaScript file for Hamna Arshad's Portfolio
   AUTHOR: Hamna Arshad
   ========================================= */

/* =========================================
   PRELOADER HIDING LOGIC
   ========================================= */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
    }
});

// Main Execution
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. THEME TOGGLE LOGIC
       ========================================= */
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeBtn) {
        const themeIcon = themeBtn.querySelector('i');

        if (localStorage.getItem('selected-theme') === 'light') {
            body.classList.add('light-mode');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        }

        themeBtn.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            if (body.classList.contains('light-mode')) {
                if (themeIcon) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
                localStorage.setItem('selected-theme', 'light');
            } else {
                if (themeIcon) {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
                localStorage.setItem('selected-theme', 'dark');
            }
        });
    }

    /* =========================================
       2. MOBILE NAVBAR TOGGLE
       ========================================= */
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = menuIcon.querySelector('i');
            if (icon) {
                if (navbar.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-x');
                } else {
                    icon.classList.remove('fa-x');
                    icon.classList.add('fa-bars');
                }
            }
        });

        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                const icon = menuIcon.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-x');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    /* =========================================
       3. STICKY HEADER, SCROLL SPY & PROGRESS BAR
       ========================================= */
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const progressBar = document.getElementById("scroll-progress");

    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('sticky', window.scrollY > 100);
        }

        if (progressBar) {
            let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            let scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        }

        sections.forEach(sec => {
            let top = window.scrollY;
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');

            if (id && top >= offset && top < offset + height) {
                document.querySelectorAll('.navbar a').forEach(links => {
                    links.classList.remove('active');
                    let activeLink = document.querySelector('.navbar a[href*=' + id + ']');
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                });
            }
        });
    });

    /* =========================================
       4. SCROLL ANIMATION (Scroll Reveal)
       ========================================= */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');
            }
        });
    }, { threshold: 0.12 });

    sections.forEach(sec => {
        observer.observe(sec);
    });

    /* =========================================
       5. CONTACT FORM -> DIRECT TO hamnaarshad075@gmail.com
       ========================================= */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn ? btn.innerText : 'Send Message';
            if (btn) {
                btn.disabled = true;
                btn.innerText = 'Sending Message...';
            }
            if (formStatus) {
                formStatus.textContent = '';
                formStatus.className = 'form-status-msg';
            }

            const formData = new FormData(contactForm);
            const senderName = formData.get('name') || 'Visitor';
            const senderEmail = formData.get('email') || '';
            const senderPhone = formData.get('phone') || 'Not provided';
            const senderMessage = formData.get('message') || '';

            try {
                const response = await fetch("https://formsubmit.co/ajax/hamnaarshad075@gmail.com", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: senderName,
                        email: senderEmail,
                        phone: senderPhone,
                        message: senderMessage,
                        _subject: `New Portfolio Message from ${senderName}`,
                        _template: "table"
                    })
                });

                const result = await response.json();

                if (response.ok && (result.success === "true" || result.success === true)) {
                    if (typeof confetti !== 'undefined') {
                        confetti({
                            particleCount: 140,
                            spread: 70,
                            origin: { y: 0.6 },
                            colors: ['#38bdf8', '#818cf8', '#ffffff']
                        });
                    }
                    if (formStatus) {
                        formStatus.textContent = "Message sent! Your inquiry has been delivered to Hamna's email.";
                        formStatus.classList.add('success');
                    }
                    contactForm.reset();
                } else {
                    throw new Error(result.message || 'Submission error');
                }
            } catch (error) {
                console.error("Form submission error:", error);
                // Graceful fallback to direct email client if offline or blocked
                const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
                const mailtoBody = encodeURIComponent(`Name: ${senderName}
Email: ${senderEmail}
Phone: ${senderPhone}

Message:
${senderMessage}`);
                if (formStatus) {
                    formStatus.innerHTML = `Opening your email app to send directly to <strong>hamnaarshad075@gmail.com</strong>...`;
                    formStatus.classList.add('info');
                }
                window.location.href = `mailto:hamnaarshad075@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = originalText;
                }
            }
        });
    }

    /* =========================================
       6. NUMBER COUNTER
       ========================================= */
    let valueDisplays = document.querySelectorAll(".stat-item h2");

    if (valueDisplays.length > 0) {
        let counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    let valueDisplay = entry.target;
                    let endValue = parseInt(valueDisplay.getAttribute("data-val"));
                    let startValue = 0;
                    if (!isNaN(endValue)) {
                        let duration = Math.max(40, Math.floor(1800 / endValue));
                        let counter = setInterval(() => {
                            startValue += 1;
                            valueDisplay.textContent = startValue + "+";
                            if (startValue >= endValue) clearInterval(counter);
                        }, duration);
                    }
                    observer.unobserve(valueDisplay);
                }
            });
        }, { threshold: 0.5 }); 

        valueDisplays.forEach(display => counterObserver.observe(display));
    }

    /* =========================================
       7. TYPEWRITER EFFECT
       ========================================= */
    const textElement = document.querySelector(".typing-text");
    if (textElement) {
        const texts = ["Responsive Websites", "WooCommerce Stores", "SEO-Driven Brands", "Modern Web Apps"];
        let count = 0, index = 0;

        (function type() {
            if (count === texts.length) count = 0;
            let currentText = texts[count];
            let letter = currentText.slice(0, ++index);
            textElement.textContent = letter;

            if (letter.length === currentText.length) {
                count++; index = 0;
                setTimeout(type, 2000); 
            } else {
                setTimeout(type, 95); 
            }
        })();
    }

    /* =========================================
       8. BACK TO TOP BUTTON
       ========================================= */
    const toTopBtn = document.querySelector(".to-top");
    if (toTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 500) toTopBtn.classList.add("active");
            else toTopBtn.classList.remove("active");
        });
    }

    /* =========================================
       9. SKILL BARS ANIMATION
       ========================================= */
    const skillSection = document.querySelector('.tech-section');
    const skillBars = document.querySelectorAll('.skill-line span');

    if (skillSection && skillBars.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skillBars.forEach(bar => {
                        const width = bar.parentElement.getAttribute('data-width');
                        if (width) bar.style.width = width;
                    });
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.35 });
        skillObserver.observe(skillSection);
    }

    /* =========================================
       10. DYNAMIC GLASS-GLOW (MOUSE TRACKING)
       ========================================= */
    const glowCards = document.querySelectorAll('.service-card, .process-box, .blog-card, .review-card, .timeline-card');

    glowCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    /* =========================================
       11. PORTFOLIO CATEGORY FILTERING
       ========================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0 && portfolioItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    const cat = item.getAttribute('data-category');
                    if (filter === 'all' || cat === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 20);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 250);
                    }
                });
            });
        });
    }

    /* =========================================
       12. PROJECT CASE STUDY MODAL
       ========================================= */
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const detailBtns = document.querySelectorAll('.project-detail-btn');

    if (modal && detailBtns.length > 0) {
        detailBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('modal-title').textContent = btn.getAttribute('data-title');
                document.getElementById('modal-category').textContent = btn.getAttribute('data-category');
                document.getElementById('modal-desc').textContent = btn.getAttribute('data-desc');

                const highlightsList = document.getElementById('modal-highlights');
                highlightsList.innerHTML = '';
                (btn.getAttribute('data-highlights') || '').split(';').forEach(point => {
                    if (point.trim()) {
                        const li = document.createElement('li');
                        li.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${point.trim()}`;
                        highlightsList.appendChild(li);
                    }
                });

                const stackWrap = document.getElementById('modal-stack');
                stackWrap.innerHTML = '';
                (btn.getAttribute('data-stack') || '').split(',').forEach(tag => {
                    if (tag.trim()) {
                        const span = document.createElement('span');
                        span.className = 'modal-tag';
                        span.textContent = tag.trim();
                        stackWrap.appendChild(span);
                    }
                });

                const liveLink = document.getElementById('modal-live-link');
                const href = btn.getAttribute('data-live') || '#contact';
                liveLink.setAttribute('href', href);
                if (href.startsWith('#')) {
                    liveLink.removeAttribute('target');
                    liveLink.innerHTML = 'Request Live Demo <i class="fa-solid fa-paper-plane"></i>';
                    liveLink.onclick = () => modal.classList.remove('open');
                } else {
                    liveLink.setAttribute('target', '_blank');
                    liveLink.innerHTML = 'Visit Live Project <i class="fa-solid fa-arrow-up-right-from-square"></i>';
                    liveLink.onclick = null;
                }

                modal.classList.add('open');
                modal.setAttribute('aria-hidden', 'false');
            });
        });

        if (modalClose) {
            modalClose.addEventListener('click', () => {
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden', 'true');
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    /* =========================================
       13. FAQ ACCORDION
       ========================================= */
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
});

/* =========================================
   14. PARTICLES.JS CONFIGURATION
   ========================================= */
const particlesContainer = document.getElementById('particles-js');
if (particlesContainer && typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#38bdf8" },
            "shape": { "type": ["circle", "edge"] },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#38bdf8", "opacity": 0.4, "width": 1 },
            "move": { "enable": true, "speed": 2, "direction": "none", "out_mode": "out" }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "grab" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
            },
            "modes": { "grab": { "distance": 200, "line_linked": { "opacity": 1 } } }
        },
        "retina_detect": true
    });
}
