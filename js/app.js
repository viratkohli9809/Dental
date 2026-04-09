document.addEventListener('DOMContentLoaded', () => {

    /* --- Preloader --- */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 300); // short delay to ensure rendering
    });

    /* --- Set Current Year in Footer --- */
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* --- Scroll Progress Bar --- */
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    /* --- Sticky Navbar & Active Link --- */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- Mobile Hamburger Menu --- */
    const hamburger = document.getElementById('hamburger');
    const navbar = document.getElementById('navbar');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });

    /* --- Scroll Reveal Animations --- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* --- FAQ Accordion --- */
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            accordionItems.forEach(acc => {
                acc.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* --- Swiper Initialization for Testimonials --- */
    if (typeof Swiper !== 'undefined') {
        new Swiper('.testimonialSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }

    /* --- Appointment Form Logic & WhatsApp Redirect --- */
    const form = document.getElementById('appointmentForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMsg');
    const phoneInput = document.getElementById('phone');
    const nameInput = document.getElementById('name');
    const phoneError = document.getElementById('phoneError');
    const nameError = document.getElementById('nameError');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            let isValid = true;
            
            if (nameInput.value.trim() === '') {
                nameInput.classList.add('input-error');
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameInput.classList.remove('input-error');
                nameError.style.display = 'none';
            }

            // Simple phone validation (must be at least 10 chars)
            if (phoneInput.value.trim().length < 10) {
                phoneInput.classList.add('input-error');
                phoneError.style.display = 'block';
                isValid = false;
            } else {
                phoneInput.classList.remove('input-error');
                phoneError.style.display = 'none';
            }

            if (!isValid) return;

            // Form is valid, proceed with fake submission & Redirect
            const name = nameInput.value.trim();
            const service = document.getElementById('service').value || 'General Consultation';
            const date = document.getElementById('date').value || 'As soon as possible';
            const message = document.getElementById('message').value;
            
            // Show success styling and hide button
            submitBtn.style.display = 'none';
            successMsg.style.display = 'block';

            // Construct WhatsApp Message
            const clinicPhone = '919354806678';
            let waText = `Hello SMRITI DENTAL CARE!%0A%0AI would like to book an appointment.%0A*Name:* ${name}%0A*Phone:* ${phoneInput.value.trim()}%0A*Service:* ${service}%0A*Preferred Date:* ${date}`;
            
            if (message) {
                waText += `%0A*Message:* ${message}`;
            }

            const waLink = `https://wa.me/${clinicPhone}?text=${waText}`;

            // Redirect after 2 seconds to simulate processing
            setTimeout(() => {
                window.open(waLink, '_blank');
                // Optional: Reset form after redirect
                form.reset();
                submitBtn.style.display = 'inline-flex';
                successMsg.style.display = 'none';
            }, 2000);
        });

        // Clear errors on input
        nameInput.addEventListener('input', () => {
            nameInput.classList.remove('input-error');
            nameError.style.display = 'none';
        });

        phoneInput.addEventListener('input', () => {
            phoneInput.classList.remove('input-error');
            phoneError.style.display = 'none';
        });
    }
});
