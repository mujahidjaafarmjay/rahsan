document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('fade-out');
            }, 500);
        });
        // Fallback for loader if load event already fired
        if (document.readyState === 'complete') {
            setTimeout(() => {
                loader.classList.add('fade-out');
            }, 500);
        }
    }

    // 2. AOS Initialization
    if (window.AOS) {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    // 3. Header Scroll Effect
    const header = document.getElementById('main-header');
    const backToTop = document.getElementById('back-to-top');
    const progressBar = document.getElementById('progress-bar');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('glass-nav', 'scrolled', 'shadow-lg');
            } else {
                // If it's a subpage (not index.html), glass-nav might be default,
                // but for index.html we want to remove it when at top.
                // We check if it's currently at top and the URL is index or root
                const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
                if (isHome) {
                    header.classList.remove('glass-nav', 'scrolled', 'shadow-lg');
                } else {
                    header.classList.remove('scrolled', 'shadow-lg');
                }
            }
        }

        // Back to top button
        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('opacity-100');
                backToTop.classList.remove('opacity-0');
            } else {
                backToTop.classList.add('opacity-0');
                backToTop.classList.remove('opacity-100');
            }
        }

        // Scroll Progress
        if (progressBar) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (height > 0) {
                const scrolled = (winScroll / height) * 100;
                progressBar.style.width = scrolled + "%";
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 4. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // 5. Hero Swiper
    if (window.Swiper && document.querySelector('.hero-swiper')) {
        const heroSwiper = new Swiper('.hero-swiper', {
            loop: true,
            effect: 'fade',
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    }

    // 6. Testimonial Swiper
    if (window.Swiper && document.querySelector('.testimonial-swiper')) {
        const testimonialSwiper = new Swiper('.testimonial-swiper', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                }
            }
        });
    }

    // 7. Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target + (target === 120 || target === 150 || target === 200 || target === 15 ? '+' : '');
                }
            };
            updateCount();
        });
    };

    // Trigger counters when in view
    if ('IntersectionObserver' in window && counters.length > 0) {
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        observer.observe(counters[0].parentElement.parentElement);
    } else if (counters.length > 0) {
        // Fallback for browsers without IntersectionObserver
        runCounters();
    }

    // 8. Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const icon = darkModeToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-moon');
                icon.classList.toggle('fa-sun');
            }

            // Save preference
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });

        // Check saved theme
        if (localStorage.getItem('theme') === 'dark') {
            body.classList.add('dark-mode');
            const icon = darkModeToggle.querySelector('i');
            if (icon) {
                icon.classList.replace('fa-moon', 'fa-sun');
            }
        }
    }

    // 9. Simple GSAP Animations
    if (window.gsap && document.querySelector('.hero-swiper h1')) {
        gsap.from(".hero-swiper h1", {
            duration: 1.5,
            y: 50,
            opacity: 0,
            ease: "power4.out",
            stagger: 0.3
        });
    }
});
