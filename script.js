document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Scroll Reveal (Improved with IntersectionObserver)
    // Scroll Reveal with Stagger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Add a small delay based on dataset index if available, or just standard reveal
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, { threshold: 0.15 }); // Slightly higher threshold

    // Select elements to animate
    const animateElements = document.querySelectorAll('.bento-item, .stat-item, .info-group, .client-badge');

    animateElements.forEach((el, index) => {
        el.classList.add('scroll-reveal');
        // Simple stagger: modulo 3 to reset delay every row (approx)
        const staggerDelay = (index % 3) * 100;
        el.dataset.delay = staggerDelay; // Store delay
        observer.observe(el);
    });

    // --- ADVANCED INTERACTIONS ---

    // 1. Hero Parallax & Navbar Logic
    const heroContent = document.querySelector('.hero-content');
    const navbar = document.querySelector('.navbar');
    const isHomePage = document.getElementById('hero'); // specific to index.html

    // If NOT homepage (e.g. About Us), show navbar immediately
    if (navbar && !isHomePage) {
        navbar.classList.add('visible');
    }

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Parallax Text
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
            heroContent.style.opacity = 1 - (scrolled / 700);
        }

        // Navbar Reveal (Only on Homepage)
        if (navbar && isHomePage) {
            if (scrolled > 100) { // Show after 100px
                navbar.classList.add('visible');
            } else {
                navbar.classList.remove('visible');
            }
        }
    });

    // 2. 3D Tilt Effect for Bento Cards
    const bentoItems = document.querySelectorAll('.bento-item');

    bentoItems.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation (center is 0)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max 5deg tilt
            const rotateY = ((x - centerX) / centerX) * 5;

            // Apply transform
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset on leave
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // 3. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
