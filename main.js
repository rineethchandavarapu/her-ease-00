// Sticky Navigation
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Smooth Scrolling for Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetStr = this.getAttribute('href');
        if (targetStr === '#') return;
        
        const target = document.querySelector(targetStr);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Hero Slider Logic
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');

    let currentSlide = 0;
    let slideInterval;

    const showSlide = (n) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startSlideShow = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000); // 5 Seconds
    };

    const stopSlideShow = () => {
        clearInterval(slideInterval);
    };

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            startSlideShow(); // Reset timer on interaction
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            startSlideShow(); // Reset timer on interaction
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startSlideShow(); // Reset timer on interaction
        });
    });

    // Start initial slideshow
    if (slides.length > 0) {
        startSlideShow();
    }

    // Animated Counters for Impact
    const counters = document.querySelectorAll('.counter');
    let countersStarted = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const speed = target / 50; // Calibrated speed

                if (count < target) {
                    counter.innerText = Math.ceil(count + speed);
                    setTimeout(updateCount, 40);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counters when impact section is revealed
    window.addEventListener('scroll', () => {
        const impactSection = document.getElementById('impact');
        if (impactSection && impactSection.classList.contains('active') && !countersStarted) {
            countersStarted = true;
            startCounters();
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
                // Close all mobile dropdowns when hiding menu
                document.querySelectorAll('.mobile-dropdown-container').forEach(c => c.classList.remove('active'));
            }
        });

        // Mobile Dropdown Toggle Logic (making the arrows work!)
        const mobileDropToggles = document.querySelectorAll('.mobile-dropdown-toggle');
        mobileDropToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const container = toggle.closest('.mobile-dropdown-container');
                
                // Toggle current one
                const isActive = container.classList.contains('active');
                
                // Close others (optional, for accordion feel)
                document.querySelectorAll('.mobile-dropdown-container').forEach(c => c.classList.remove('active'));
                
                if (!isActive) {
                    container.classList.add('active');
                }
            });
        });

        // Close menu when clicking a deep link
        mobileMenu.querySelectorAll('.mobile-dropdown-content a, .mobile-nav-item').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
                document.querySelectorAll('.mobile-dropdown-container').forEach(c => c.classList.remove('active'));
            });
        });
    }

    // Desktop Dropdown Click Logic
    const desktopDropdowns = document.querySelectorAll('.dropdown');
    desktopDropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        if (trigger) {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const isActive = dropdown.classList.contains('active');
                
                // Close all other desktop dropdowns
                desktopDropdowns.forEach(d => d.classList.remove('active'));
                
                if (!isActive) {
                    dropdown.classList.add('active');
                }
            });
        }
    });

    // Global Click Listener to close all dropdowns (Mobile & Desktop)
    document.addEventListener('click', () => {
        desktopDropdowns.forEach(d => d.classList.remove('active'));
    });

    // Close mobile menu on resize if screen becomes large
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            mobileMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) icon.classList.replace('fa-times', 'fa-bars');
            document.querySelectorAll('.mobile-dropdown-container').forEach(c => c.classList.remove('active'));
        }
    });

    // Call reveal initially
    revealOnScroll();
});
