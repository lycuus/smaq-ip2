document.addEventListener('DOMContentLoaded', function() {
    // ===== Preloader =====
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        });
    }

            // Script untuk menangani status aktif pada menu
        document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('.nav-link');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    // Hapus kelas aktif dari semua link
                    navLinks.forEach(l => l.classList.remove('active'));
                    
                    // Tambahkan kelas aktif ke link yang diklik
                    this.classList.add('active');
                });
            });
        });

    // ===== Cursor Effect =====
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            gsap.to(cursorFollower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.6,
                ease: "power3.out"
            });
        });

        const hoverElements = ['a', 'button', 'input', 'textarea', '.btn', '.nav-link', '.program-card', '.news-card', '.gallery-item'];
        hoverElements.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('active');
                    cursorFollower.classList.add('active');
                });
                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('active');
                    cursorFollower.classList.remove('active');
                });
            });
        });
    }

    // ===== Mobile Menu =====
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ===== Hero Slider =====
        var swiper = new Swiper(".hero-slider", {
            loop: true, // biar muter terus
            speed: 800, // durasi transisi antar slide (ms)
            autoplay: {
            delay: 3000, // ganti slide setiap 3 detik
            disableOnInteraction: false, // tetap jalan walau diklik
            },
            pagination: {
            el: ".swiper-pagination",
            clickable: true,
            },
            navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
            }
        });

    // ===== Facilities Slider =====
    if (document.querySelector('.facilities-slider')) {
        new Swiper('.facilities-slider', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 }
            }
        });
    }

    // ===== Testimonials Slider =====
    if (document.querySelector('.testimonials-slider')) {
        new Swiper('.testimonials-slider', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            autoplay: {
                delay: 7000,
                disableOnInteraction: false,
            },
        });
    }

    // ===== Stats Counter Animation =====
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated || !statsSection) return;
        const statsPosition = statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (statsPosition < screenPosition) {
            statNumbers.forEach(stat => {
                const target = +stat.getAttribute('data-count');
                const duration = 2000;
                const increment = target / (duration / 16);

                let current = 0;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        clearInterval(timer);
                        current = target;
                    }
                    stat.textContent = Math.floor(current);
                }, 16);
            });
            statsAnimated = true;
        }
    }
    window.addEventListener('scroll', animateStats);
    animateStats();

    // ===== Back to Top Button =====
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            backToTop.classList.toggle('active', window.pageYOffset > 300);
        });
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== Scroll Reveal Animation =====
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            origin: 'top',
            distance: '60px',
            duration: 1000,
            delay: 200,
            reset: true
        });
        sr.reveal('.section-header, .program-card, .news-card, .gallery-item, .facility-card, .testimonial-card', { interval: 200 });
    }

    // ===== Vanilla Tilt for Program Cards =====
    if (document.querySelector('.program-card')) {
        VanillaTilt.init(document.querySelectorAll('.program-card'), {
            max: 15,
            speed: 400,
            glare: true,
            'max-glare': 0.2,
        });
    }

    // ===== Fancybox for Gallery =====
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind('[data-fancybox="gallery"]', {
            Thumbs: false,
            Toolbar: false,
        });
    }

    // ===== Sticky Header on Scroll =====
    const header = document.querySelector('.glass-header');
    if (header) {
        window.addEventListener('scroll', function() {
            header.classList.toggle('scrolled', window.pageYOffset > 100);
        });
    }

    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Hero Scroll Down Button =====
    const scrollDownBtn = document.querySelector('.hero-scroll-down');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const aboutSection = document.querySelector('.about-section');
            if (aboutSection) {
                window.scrollTo({
                    top: aboutSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }

    // ===== Animation on Scroll for About Section =====
    const aboutImage = document.querySelector('.about-image');
    if (aboutImage) {
        window.addEventListener('scroll', function() {
            const aboutPosition = aboutImage.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            if (aboutPosition < screenPosition) {
                aboutImage.classList.add('animate');
            }
        });
    }

    // ===== Floating Elements Animation (GSAP) =====
    gsap.to('.el-1', { duration: 20, x: 50, y: 50, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to('.el-2', { duration: 25, x: -50, y: -50, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to('.el-3', { duration: 15, x: 30, y: -30, repeat: -1, yoyo: true, ease: "sine.inOut" });

    // ===== GSAP Hero Section Animation =====
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.hero-title', { duration: 1, y: 50, opacity: 0, ease: "power3.out" });
    gsap.from('.hero-subtitle', { duration: 1, y: 50, opacity: 0, delay: 0.3, ease: "power3.out" });
    gsap.from('.hero-btns', { duration: 1, y: 50, opacity: 0, delay: 0.6, ease: "power3.out" });

    // Section Header Animation
    gsap.utils.toArray('.section-header').forEach(section => {
        gsap.from(section, {
            scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none none" },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Program Cards Animation
    gsap.utils.toArray('.program-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none none" },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out"
        });
    });
});
