document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            header.classList.toggle('nav-active');
        });

        // Close menu when clicking navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
                header.classList.remove('nav-active');
            });
        });
    }

    /* ==========================================================================
       Header Styles on Scroll
       ========================================================================== */
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initial scroll check

    /* ==========================================================================
       Reveal on Scroll (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add('show');
        });
    }

    /* ==========================================================================
       Project Category Filter Logic
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from all buttons and add to clicked
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger fade-in animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================================================
       FAQ Accordion Expand/Collapse
       ========================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionButton = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        questionButton.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                faq.querySelector('.faq-answer').style.maxHeight = '0';
            });

            // Toggle selected item
            if (!isActive) {
                item.classList.add('active');
                questionButton.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ==========================================================================
       Testimonials Slider / Carousel
       ========================================================================== */
    const testimonialsWrapper = document.querySelector('.testimonials-wrapper');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prev-review');
    const nextBtn = document.getElementById('next-review');
    
    let activeIndex = 0;
    const totalTestimonials = testimonialCards.length;

    const updateSlider = () => {
        if (!testimonialsWrapper) return;
        
        // Translate the wrapper container
        testimonialsWrapper.style.transform = `translateX(-${activeIndex * 100}%)`;
        
        // Update active class for fade animation
        testimonialCards.forEach((card, idx) => {
            if (idx === activeIndex) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    };

    if (nextBtn && prevBtn && totalTestimonials > 0) {
        nextBtn.addEventListener('click', () => {
            activeIndex = (activeIndex + 1) % totalTestimonials;
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            activeIndex = (activeIndex - 1 + totalTestimonials) % totalTestimonials;
            updateSlider();
        });

        // Optional: Auto-slide testimonials every 8 seconds
        let autoSlideInterval = setInterval(() => {
            activeIndex = (activeIndex + 1) % totalTestimonials;
            updateSlider();
        }, 8000);

        // Pause auto-sliding when user interacts
        const resetInterval = () => {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(() => {
                activeIndex = (activeIndex + 1) % totalTestimonials;
                updateSlider();
            }, 8000);
        };

        nextBtn.addEventListener('click', resetInterval);
        prevBtn.addEventListener('click', resetInterval);
    }

    /* ==========================================================================
       Contact Form Validation & Mock Submit
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Change button state
            const originalBtnHTML = formSubmitBtn.innerHTML;
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = `
                <span class="btn-text">Sending...</span>
                <i data-lucide="loader-2" class="btn-icon animate-spin"></i>
            `;
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }

            // Simulate form submission (AJAX request latency)
            setTimeout(() => {
                // Clear inputs
                contactForm.reset();

                // Show success feedback
                formFeedback.textContent = "Message sent successfully! Farhan will get back to you soon.";
                formFeedback.className = "form-feedback-message success";

                // Restore button
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = originalBtnHTML;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }

                // Clear success message after 5 seconds
                setTimeout(() => {
                    formFeedback.textContent = "";
                    formFeedback.className = "form-feedback-message";
                }, 5000);

            }, 1800);
        });
    }

    /* ==========================================================================
       Technical Skills Tab Switching
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // Add active class to current button
            button.classList.add('active');

            // Add active class to corresponding panel
            const targetId = button.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
});

// ==========================================================================
// Page Preloader Progress Indicator (0 to 100%)
// ==========================================================================
(function() {
    const preloader = document.getElementById('preloader');
    const progressFill = document.querySelector('.preloader-progress-fill');
    const percentageText = document.querySelector('.preloader-percentage');
    
    if (!preloader || !progressFill || !percentageText) return;
    
    let progress = 0;
    const duration = 1200; // total simulated load time in ms
    const intervalTime = 15;
    const increment = 100 / (duration / intervalTime);
    
    const timer = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            
            progressFill.style.width = '100%';
            percentageText.textContent = '100%';
            
            setTimeout(() => {
                document.body.classList.add('loaded');
            }, 200);
        } else {
            const currentProgress = Math.floor(progress);
            progressFill.style.width = currentProgress + '%';
            percentageText.textContent = currentProgress + '%';
        }
    }, intervalTime);
})();

// ==========================================================================
// Scroll Progress Indicator
// ==========================================================================
window.addEventListener('scroll', () => {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;
    
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    
    progressBar.style.width = scrolled + '%';
});

// ==========================================================================
// Active Section Highlighting (Scrollspy)
// ==========================================================================
(function() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPos = window.scrollY + 120; // Offset for sticky header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSection}` || (currentSection === 'hero' && href === '#hero')) {
                link.classList.add('active');
            }
        });
    });
})();



// ==========================================================================
// Interactive Custom Cursor (Trailing Ring)
// ==========================================================================
(function() {
    const cursorContainer = document.getElementById('custom-cursor');
    const dot = document.querySelector('.cursor-dot');
    const follower = document.querySelector('.cursor-follower');
    
    if (!cursorContainer || !dot || !follower) return;
    
    // Hide initially
    dot.style.opacity = '0';
    follower.style.opacity = '0';
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    let isMoving = false;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isMoving) {
            isMoving = true;
            dot.style.opacity = '1';
            follower.style.opacity = '1';
        }
        
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });
    
    // Smooth follower lerping anim loop
    function updateFollower() {
        const dx = mouseX - followerX;
        const dy = mouseY - followerY;
        
        followerX += dx * 0.15;
        followerY += dy * 0.15;
        
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(updateFollower);
    }
    requestAnimationFrame(updateFollower);
    
    // Mouse click ripple animation
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'cursor-ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        cursorContainer.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
    
    // Custom cursor hover attributes trigger
    function bindHovers() {
        const interactives = document.querySelectorAll('a, button, .filter-btn, .accordion-header, input, textarea, .why-choose-automation-card, .automation-tech-card');
        interactives.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursorContainer.classList.add('hover');
            });
            element.addEventListener('mouseleave', () => {
                cursorContainer.classList.remove('hover');
            });
        });
    }
    
    bindHovers();
    
    // Re-bind when filters re-trigger dynamically (like in projects selection)
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setTimeout(bindHovers, 300);
        });
    });
})();

// ==========================================================================
// Magnetic Snap Effect on Buttons & Interactive items
// ==========================================================================
(function() {
    const magneticItems = document.querySelectorAll('.btn, .logo, .nav-toggle, .footer-socials a');
    
    magneticItems.forEach(item => {
        item.addEventListener('mousemove', function(e) {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Translate the item slightly towards coordinates
            item.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0) scale(1.02)`;
        });
        
        item.addEventListener('mouseleave', function() {
            item.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
        });
    });
})();

// ==========================================================================
// Premium Interactive Canvas Background (Hero Section)
// ==========================================================================
(function() {
    const canvas = document.getElementById('hero-canvas');
    const container = document.querySelector('.hero-section');
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    // Mouse tracking with target and lerp positions
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0, isActive: false };

    function resize() {
        const rect = container.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = width;
        canvas.height = height;
    }
    resize();
    window.addEventListener('resize', resize);

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        mouse.targetX = e.clientX - rect.left;
        mouse.targetY = e.clientY - rect.top;
        mouse.isActive = true;
    });

    container.addEventListener('mouseleave', () => {
        mouse.isActive = false;
    });

    // Particle Class
    class Particle {
        constructor() {
            this.reset(true);
        }

        reset(init = false) {
            this.x = Math.random() * width;
            this.y = init ? Math.random() * height : height + 10;
            this.size = Math.random() * 2 + 1; // 1px to 3px
            this.speedY = Math.random() * 0.4 + 0.1; // slow rising velocity
            this.speedX = (Math.random() - 0.5) * 0.15;
            this.opacity = Math.random() * 0.4 + 0.15;
            this.baseOpacity = this.opacity;
            this.parallaxFactor = Math.random() * 0.04 + 0.01;
        }

        update() {
            this.y -= this.speedY;
            this.x += this.speedX;

            // Wrap particles or reset when out of bounds
            if (this.y < -10 || this.x < -10 || this.x > width + 10) {
                this.reset(false);
            }
        }

        draw(offsetX, offsetY) {
            // Apply parallax shift relative to mouse position
            const drawX = this.x - offsetX * this.parallaxFactor;
            const drawY = this.y - offsetY * this.parallaxFactor;

            ctx.beginPath();
            ctx.arc(drawX, drawY, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(224, 122, 95, ${this.opacity})`; // Copper glowing dots
            ctx.shadowColor = 'rgba(224, 122, 95, 0.4)';
            ctx.shadowBlur = 4;
            ctx.fill();
            ctx.shadowBlur = 0; // reset shadow
        }
    }

    // Initialize Particles list
    const isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const particleCount = isMobile ? 20 : 45;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Blob Mesh Definition (Copper, Gold, White/Silver)
    const blobs = [
        {
            x: 0, y: 0,
            baseX: 0.2, baseY: 0.35,
            radius: 0.4,
            speed: 0.0003,
            angle: Math.random() * Math.PI,
            color: 'rgba(224, 122, 95, 0.12)', // copper
            parallax: 0.08
        },
        {
            x: 0, y: 0,
            baseX: 0.8, baseY: 0.65,
            radius: 0.45,
            speed: 0.00045,
            angle: Math.random() * Math.PI,
            color: 'rgba(233, 196, 106, 0.1)', // sand-gold
            parallax: 0.06
        },
        {
            x: 0, y: 0,
            baseX: 0.5, baseY: 0.2,
            radius: 0.5,
            speed: 0.00025,
            angle: Math.random() * Math.PI,
            color: 'rgba(249, 250, 251, 0.14)', // silver-cream
            parallax: 0.04
        }
    ];

    // Setup simple animation clock
    let time = 0;

    function animate() {
        requestAnimationFrame(animate);

        // Clear background and prepare color overlays
        ctx.fillStyle = '#0B0F19';
        ctx.fillRect(0, 0, width, height);

        // Smooth lerping of mouse positions
        if (mouse.isActive) {
            mouse.x += (mouse.targetX - mouse.x) * 0.05;
            mouse.y += (mouse.targetY - mouse.y) * 0.05;
        } else {
            // Drift mouse back to center if inactive
            mouse.x += (width / 2 - mouse.x) * 0.02;
            mouse.y += (height / 2 - mouse.y) * 0.02;
        }

        // Relative offsets from center for parallax
        const offsetX = mouse.x - width / 2;
        const offsetY = mouse.y - height / 2;

        time += 1.2;

        // 1. Draw glowing background aurora blobs (Mesh Gradient)
        ctx.globalCompositeOperation = 'screen';
        blobs.forEach((blob) => {
            // Update position with drift equations
            blob.angle += blob.speed;
            const driftX = Math.cos(blob.angle * 12) * 45;
            const driftY = Math.sin(blob.angle * 15) * 45;

            // Apply absolute layout positions + drift + mouse parallax offsets
            blob.x = width * blob.baseX + driftX - offsetX * blob.parallax;
            blob.y = height * blob.baseY + driftY - offsetY * blob.parallax;

            // Radial gradient glow
            const size = Math.min(width, height) * blob.radius;
            const gradient = ctx.createRadialGradient(
                blob.x, blob.y, 0,
                blob.x, blob.y, size
            );
            gradient.addColorStop(0, blob.color);
            gradient.addColorStop(1, 'transparent');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(blob.x, blob.y, size, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalCompositeOperation = 'source-over';

        // 2. Draw subtle light ray diagonals
        ctx.strokeStyle = 'rgba(249, 250, 251, 0.02)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = -width; i < width; i += 280) {
            ctx.moveTo(i + offsetX * 0.02, 0);
            ctx.lineTo(i + 450 + offsetX * 0.02, height);
        }
        ctx.stroke();

        // 3. Draw particles
        particles.forEach(p => {
            p.update();
            p.draw(offsetX, offsetY);
        });
    }

    animate();
})();
