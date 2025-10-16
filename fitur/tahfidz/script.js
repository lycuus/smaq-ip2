        // Header Functionality
        document.addEventListener('DOMContentLoaded', function() {
            const header = document.querySelector('.header');
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const mobileCloseBtn = document.querySelector('.mobile-close-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
            const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .dropdown-content a, .mobile-dropdown-content a');
            
            // Header scroll effect
            function handleScroll() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
            
            window.addEventListener('scroll', handleScroll);
            handleScroll(); // Initial check
            
            // Mobile menu functionality
            function toggleMobileMenu() {
                const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
                mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
                mobileMenu.classList.toggle('active');
                document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
            }
            
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
            mobileCloseBtn.addEventListener('click', toggleMobileMenu);
            
            // Mobile dropdown functionality
            mobileDropdownToggles.forEach(toggle => {
                toggle.addEventListener('click', function(e) {
                    e.stopPropagation();
                    this.classList.toggle('active');
                    const content = this.nextElementSibling;
                    content.classList.toggle('active');
                });
            });
            
            // Close mobile menu when clicking on links
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (mobileMenu.classList.contains('active')) {
                        toggleMobileMenu();
                    }
                    
                    // Close all mobile dropdowns
                    mobileDropdownToggles.forEach(toggle => {
                        toggle.classList.remove('active');
                        toggle.nextElementSibling.classList.remove('active');
                    });
                });
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.nav-container') && 
                    !e.target.closest('.mobile-menu') && 
                    mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
            
            // Handle escape key to close mobile menu
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
            
            // Active link highlighting
            function setActiveLink() {
                const currentPath = window.location.pathname;
                const currentHash = window.location.hash;
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const linkHref = link.getAttribute('href');
                    
                    if (linkHref) {
                        // Check for hash links
                        if (currentHash && linkHref === currentHash) {
                            link.classList.add('active');
                        }
                        // Check for path matches
                        else if (currentPath.includes(linkHref.replace('../', '').replace('/', ''))) {
                            link.classList.add('active');
                        }
                        // Special case for index page
                        else if (currentPath === '/' && linkHref.includes('index.html#beranda')) {
                            link.classList.add('active');
                        }
                    }
                });
            }
            
            setActiveLink();
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
            
            // Add loading animation to logo
            const logo = document.querySelector('.logo');
            logo.style.opacity = '0';
            logo.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                logo.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                logo.style.opacity = '1';
                logo.style.transform = 'translateY(0)';
            }, 300);
        });

        // Preloader simulation (remove this in production)
        window.addEventListener('load', function() {
            setTimeout(() => {
                document.querySelector('.preloader').style.display = 'none';
            }, 1000);
        });