document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       DYNAMIC GLOW EFFECTS (Mouse Tracking)
       ========================================== */
    const cursorGlow = document.getElementById('cursorGlow');
    const blob1 = document.getElementById('blob1');
    const blob2 = document.getElementById('blob2');

    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        
        // Custom cursor glow position update
        if (cursorGlow) {
            cursorGlow.style.left = `${clientX}px`;
            cursorGlow.style.top = `${clientY}px`;
        }

        // Slightly nudge background blobs based on mouse offset to create depth
        const xOffset = (clientX - window.innerWidth / 2) * 0.05;
        const yOffset = (clientY - window.innerHeight / 2) * 0.05;
        
        if (blob1) {
            blob1.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        }
        if (blob2) {
            blob2.style.transform = `translate(${-xOffset}px, ${-yOffset}px)`;
        }
    });

    /* ==========================================
       SCROLL HEADER EFFECT
       ========================================== */
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================
       MOBILE NAVIGATION MENU
       ========================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================
       TYPING EFFECT
       ========================================== */
    const typingText = document.getElementById('typingText');
    const words = ["React Applications", "User Interfaces", "Responsive Designs", "Modern Web Apps"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up deleting
        } else {
            // Add character
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150;
        }

        // Handle full word typing complete
        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typingText) {
        setTimeout(type, 1000);
    }

    /* ==========================================
       SCROLL REVEAL (Intersection Observer)
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Trigger Skill Bars loading once visible
                if (entry.target.classList.contains('skills-section') || entry.target.closest('#skills')) {
                    animateSkillBars();
                }
                // Trigger Stats counter once visible
                if (entry.target.classList.contains('about-section') || entry.target.closest('#about')) {
                    animateStats();
                }
                // Once revealed, no need to keep observing
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Helper: Animate Skill level indicators
    function animateSkillBars() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(level => {
            const targetWidth = level.parentElement.nextElementSibling.textContent;
            level.style.transition = 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)';
            level.style.width = targetWidth;
        });
    }

    // Helper: Animate numeric stats counting up
    let statsAnimated = false;
    function animateStats() {
        if (statsAnimated) return;
        const statNums = document.querySelectorAll('.stat-num');
        
        statNums.forEach(num => {
            const target = parseFloat(num.getAttribute('data-val'));
            const isFloat = target % 1 !== 0;
            let current = 0;
            const duration = 1500; // ms
            const stepTime = 15; // ms
            const steps = duration / stepTime;
            const increment = target / steps;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                if (isFloat) {
                    num.textContent = current.toFixed(1);
                } else {
                    num.textContent = Math.floor(current);
                }
            }, stepTime);
        });
        statsAnimated = true;
    }

    /* ==========================================
       NAV LINK ACTIVE HIGH LIGHTING ON SCROLL
       ========================================== */
    const sections = document.querySelectorAll('section');
    
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => {
        navObserver.observe(section);
    });

    /* ==========================================
       PROJECTS FILTERING
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all and add to current
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger fade-in animation
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    // Delay display:none until transition finishes
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==========================================
       CONTACT FORM HANDLING (Visual Demo states)
       ========================================== */
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');
    const resetFormBtn = document.getElementById('resetFormBtn');

    if (contactForm && successMsg) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add submitting state (visual loader)
            contactForm.classList.add('submitting');
            
            // Simulate API request
            setTimeout(() => {
                contactForm.classList.remove('submitting');
                // Switch forms
                contactForm.style.opacity = '0';
                setTimeout(() => {
                    contactForm.style.display = 'none';
                    successMsg.classList.add('active');
                }, 300);
            }, 1800);
        });
    }

    if (resetFormBtn && contactForm && successMsg) {
        resetFormBtn.addEventListener('click', () => {
            successMsg.classList.remove('active');
            
            setTimeout(() => {
                contactForm.reset();
                // Reset form control labels
                const formControls = contactForm.querySelectorAll('.form-control');
                formControls.forEach(control => {
                    // Triggers the :placeholder-shown state to float label back down
                    control.value = '';
                });
                
                contactForm.style.display = 'flex';
                setTimeout(() => {
                    contactForm.style.opacity = '1';
                }, 50);
            }, 300);
        });
    }

    // Set Footer Copyright Year
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
