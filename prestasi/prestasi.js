// Data Prestasi Santri
const prestasiData = [
    {
        id: 1,
        name: "Kemas Irfan Hamid",
        achievement: "Juara 1",
        description: "Bersyukur kepada Allah sang Pemilik kekuatan Lahir dan Batin atas karunia-Nya pada Hari Jumat, 10 Oktober 2025 Telah Selesai Menyetorkan HAFALAN AL-QURAN 30 JUZ BIL GHOIB",
        category: "tahfidz Qur'an",
        year: "2025",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/kemas.png",
        avatar: "/prestasi/list/ikhwan/kemas.png",
        class: "XII IPA",
        rank: 1
    },
    {
        id: 2,
        name: "Ahmad Fathurrohman",
        achievement: "Juara 1 Olimpiade Matematika Nasional",
        description: "Meraih medali emas dalam Olimpiade Matematika Nasional tingkat SMA se-Indonesia yang diselenggarakan oleh Kementerian Pendidikan dan Kebudayaan.",
        category: "akademik",
        year: "2023",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/fatur.png",
        avatar: "/prestasi/list/ikhwan/fatur.png",
        class: "XII IPS",
        rank: 3
    },
    {
        id: 3,
        name: "Hafiz Firansyah",
        achievement: "Juara 2 Musabaqah Tilawatil Qur'an",
        description: "Mengharumkan nama sekolah dalam Musabaqah Tilawatil Qur'an tingkat provinsi dengan bacaan yang merdu dan tartil.",
        category: "Tahfidz Qur'an",
        year: "2025",
        level: "nasional",
        image: "/prestasi/list/ikhwan/piren.png",
        avatar: "/prestasi/list/ikhwan/piren.png",
        class: "XI IPA",
        rank: 1
    },
    {
        id: 4,
        name: "Zidan Attaulah",
        achievement: "Juara 3 Lomba Robotik Regional",
        description: "Mengembangkan robot pemilah sampah otomatis yang berhasil meraih juara 3 dalam kompetisi robotik regional Jawa Barat.",
        category: "akademik",
        year: "2024",
        level: "lokal",
        image: "/prestasi/list/ikhwan/apd.png",
        avatar: "/prestasi/list/ikhwan/apd.png",
        class: "X IPA 3",
        rank: 3
    },
    {
        id: 5,
        name: "Muhammad Aufa Abdullah",
        achievement: "Juara 1 Lomba Kaligrafi Islam",
        description: "Karya kaligrafi dengan tema 'Keindahan Islam' berhasil memukau juri dan meraih juara 1 tingkat kabupaten.",
        category: "Tahfidz Qur'an",
        year: "2023",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/aufa.png",
        avatar: "/prestasi/list/ikhwan/aufa.png",
        class: "XII IPA 2",
        rank: 3
    },
    {
        id: 6,
        name: "Fatih Nararya",
        achievement: "Juara 2 Taekwondo Championship",
        description: "Menunjukkan performa terbaik dalam kejuaraan taekwondo antar pesantren se-Jabodetabek.",
        category: "olahraga",
        year: "2023",
        level: "provinsi",
        image: "/prestasi/list/ikhwan/fatih.png",
        avatar: "/prestasi/list/ikhwan/fatih.png",
        class: "XI IPA 1",
        rank: 2
    },
    {
        id: 7,
        name: "Kemas Irfan Hamid",
        achievement: "Hafal 30 Juz Al-Qur'an",
        description: "Berhasil menyelesaikan hafalan 30 juz Al-Qur'an dengan mutqin dalam program tahfidz sekolah.",
        category: "Tahfidz Qur'an",
        year: "2023",
        level: "nasional",
        image: "/prestasi/list/ikhwan/kemas.png",
        avatar: "/prestasi/list/ikhwan/kemas.png",
        class: "XII IPA 1",
        rank: 2
    },
    {
        id: 8,
        name: "Ahmad Fathurrohman",
        achievement: "Juara 1 Lomba Debat Bahasa Inggris",
        description: "Menguasai teknik debat dan kemampuan bahasa Inggris yang excellent dalam kompetisi debat antar sekolah.",
        category: "Tahfidz Qur'an",
        year: "2022",
        level: "provinsi",
        image: "/prestasi/list/ikhwan/fatur.png",
        avatar: "/prestasi/list/ikhwan/fatur.png",
        class: "XII IPA 1",
        rank: 1
    },
    {
        id: 9,
        name: "Dinda Danisyara",
        achievement: "Juara 3 Lomba Cipta Puisi Islami",
        description: "Puisi bertema 'Cahaya Ilahi' berhasil menyentuh hati juri dan meraih juara 3 tingkat nasional.",
        category: "Tahfidz Qur'an",
        year: "2022",
        level: "nasional",
        image: "/prestasi/list/akhwat/ds.png",
        avatar: "prestasi/list/akhwat/ds.png",
        class: "XI IPA 1",
        rank: 3
    },
    {
        id: 10,
        name: "Cut Intan Damara Kalifa",
        achievement: "Juara 3 Lomba Cipta Puisi Islami",
        description: "Puisi bertema 'Cahaya Ilahi' berhasil menyentuh hati juri dan meraih juara 3 tingkat nasional.",
        category: "Tahfidz Qur'an",
        year: "2023",
        level: "nasional",
        image: "/prestasi/list/akhwat/cin.png",
        avatar: "/prestasi/list/akhwat/cin.png",
        class: "XI IPS 1",
        rank: 3
    },
    {
        id: 11,
        name: "Hafiz Firansyah",
        achievement: "Juara 1",
        description: "Meraih medali emas dalam OPPSI",
        category: "akademik",
        year: "2025",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/piren.png",
        avatar: "/prestasi/list/ikhwan/piren.png",
        class: "XII IPA",
        rank: 1
    },
    {
        id: 12,
        name: "Kemas Irfan Hamid",
        achievement: "Juara 1",
        description: "Meraih medali emas dalam OPPSI",
        category: "akademik",
        year: "2025",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/kemas.png",
        avatar: "/prestasi/list/ikhwan/kemas.png",
        class: "XII IPA",
        rank: 1
    },
    {
        id: 13,
        name: "Kemas Irfan Hamid",
        achievement: "Juara 1",
        description: "Meraih medali emas dalam OPPSI",
        category: "akademik",
        year: "2025",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/kemas.png",
        avatar: "/prestasi/list/ikhwan/kemas.png",
        class: "XII IPA",
        rank: 1
    },
    {
        id: 14,
        name: "Kemas Irfan Hamid",
        achievement: "Juara 1",
        description: "Meraih medali emas dalam OPPSI",
        category: "akademik",
        year: "2025",
        level: "kabupaten",
        image: "/prestasi/list/ikhwan/kemas.png",
        avatar: "/prestasi/list/ikhwan/kemas.png",
        class: "XII IPA",
        rank: 1
    },
];

// Data Juara Utama untuk Slider
const juaraData = [
    {
        id: 1,
        name: "Kemas Irfan Hamid",
        achievement: "Juara 1 Olimpiade Matematika Nasional 2024",
        description: "Santri berprestasi yang konsisten dalam bidang akademik, khususnya matematika. Telah meraih berbagai penghargaan tingkat nasional.",
        image: "/prestasi/list/ikhwan/kemas.png",
        totalAchievements: 12,
        yearsActive: 3,
        rank: 1
    },
    {
        id: 2,
        name: "Cut Intan Damara Kalifa",
        achievement: "Juara 2 MTQ Tingkat Provinsi 2024",
        description: "Santriwati dengan suara merdu dan hafalan Qur'an yang kuat. Aktif dalam berbagai kegiatan keagamaan dan tahfidz.",
        image: "/prestasi/list/akhwat/cin.png",
        totalAchievements: 8,
        yearsActive: 2,
        rank: 2
    },
    {
        id: 3,
        name: "Fakhri Zhafran Mukhtar",
        achievement: "Hafizh 25 Juz Al-Qur'an 2025",
        description: "Santriwati teladan yang berhasil menghafal seluruh Al-Qur'an dengan mutqin. Menjadi inspirasi bagi santri lainnya.",
        image: "/prestasi/list/ikhwan/ai.png",
        totalAchievements: 15,
        yearsActive: 3,
        rank: 3
    }
];

// DOM Elements
const prestasiContainer = document.getElementById('prestasi-container');
const tahunFilter = document.getElementById('tahun-filter');
const jenisFilter = document.getElementById('jenis-filter');
const tingkatFilter = document.getElementById('tingkat-filter');
const resetFilter = document.getElementById('reset-filter');
const loadMoreBtn = document.getElementById('load-more');

// Initial State
let filteredData = [...prestasiData];
let displayedCount = 6;

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing...');
    initializeNavbar();
    initializePage();
    initializeSwiper();
    initializeEventListeners();
    initializeCounterAnimation();
});

// ========== NAVBAR FUNCTIONALITY ==========
function initializeNavbar() {
    console.log('Initializing navbar...');
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        console.log('Mobile menu elements found');
        
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Mobile menu button clicked');
            
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Update aria attributes
            const isExpanded = this.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
            
            // Toggle body scroll ketika menu mobile terbuka
            if (isExpanded) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    } else {
        console.log('Mobile menu elements not found:', { mobileMenuBtn, mobileMenu });
    }

    // Mobile Dropdown functionality
    const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
    
    mobileDropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Mobile dropdown clicked');
            this.classList.toggle('active');
            const dropdownContent = this.nextElementSibling;
            
            if (dropdownContent && dropdownContent.classList.contains('mobile-dropdown-content')) {
                dropdownContent.classList.toggle('active');
            }
        });
    });

    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-dropdown-content a');
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Mobile link clicked');
            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
                
                // Reset mobile dropdowns
                const mobileDropdowns = document.querySelectorAll('.mobile-dropdown-toggle');
                mobileDropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                    const content = dropdown.nextElementSibling;
                    if (content && content.classList.contains('mobile-dropdown-content')) {
                        content.classList.remove('active');
                    }
                });
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (mobileMenu && mobileMenuBtn && 
            mobileMenu.classList.contains('active') && 
            !mobileMenu.contains(event.target) && 
            !mobileMenuBtn.contains(event.target)) {
            
            console.log('Clicked outside - closing mobile menu');
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu on escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
            console.log('Escape key pressed - closing mobile menu');
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileMenu && mobileMenuBtn && mobileMenu.classList.contains('active')) {
            console.log('Window resized - closing mobile menu');
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    console.log('Navbar initialization complete');
}

// ========== PAGE FUNCTIONALITY ==========
function initializePage() {
    console.log('Initializing page...');
    renderPrestasiCards();
    renderJuaraSlider();
    populateFilterOptions();
}

function initializeSwiper() {
    // Check if Swiper is available
    if (typeof Swiper === 'undefined') {
        console.warn('Swiper is not loaded. Skipping slider initialization.');
        return;
    }
    
    try {
        const swiper = new Swiper('.juara-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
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
        console.log('Swiper initialized successfully');
    } catch (error) {
        console.error('Error initializing Swiper:', error);
    }
}

function initializeEventListeners() {
    console.log('Initializing event listeners...');
    
    // Filter functionality
    if (tahunFilter) tahunFilter.addEventListener('change', filterPrestasi);
    if (jenisFilter) jenisFilter.addEventListener('change', filterPrestasi);
    if (tingkatFilter) tingkatFilter.addEventListener('change', filterPrestasi);
    if (resetFilter) resetFilter.addEventListener('click', resetFilters);
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMorePrestasi);
    
    // Back to top button
    window.addEventListener('scroll', toggleBackToTop);
    
    // Back to top click event
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    console.log('Event listeners initialized');
}

function populateFilterOptions() {
    console.log('Populating filter options...');
    
    // Generate tahun dari 2021 sampai 2025 (descending)
    const years = ['2025', '2024', '2023', '2022', '2021'];
    
    if (tahunFilter) {
        tahunFilter.innerHTML = '<option value="all">📅 Semua Tahun</option>' +
            years.map(year => `<option value="${year}">${year}</option>`).join('');
    }
    
    // Populate jenis filter dari data yang ada + tambahan
    const categoriesFromData = [...new Set(prestasiData.map(item => item.category))];
    // Tambahkan kategori default jika belum ada
    const allCategories = [...new Set([...categoriesFromData, 'akademik', 'olahraga', 'tahfidz', 'teknologi', 'seni', 'lainnya'])];
    
    if (jenisFilter) {
        jenisFilter.innerHTML = '<option value="all">🎯 Semua Jenis</option>' +
            allCategories.map(category => 
                `<option value="${category}">${getCategoryLabel(category)}</option>`
            ).join('');
    }
    
    // Populate tingkat filter
    const levelsFromData = [...new Set(prestasiData.map(item => item.level))];
    const allLevels = [...new Set([...levelsFromData, 'nasional', 'provinsi', 'kabupaten', 'lokal'])];
    
    if (tingkatFilter) {
        tingkatFilter.innerHTML = '<option value="all">🏆 Semua Tingkat</option>' +
            allLevels.map(level => 
                `<option value="${level}">${getLevelLabel(level)}</option>`
            ).join('');
    }
    
    console.log('Filter options populated:', {
        years: years.length,
        categories: allCategories.length,
        levels: allLevels.length
    });
}

function getCategoryLabel(category) {
    const labels = {
        'akademik': '📚 Akademik',
        'olahraga': '⚽ Olahraga',
        'tahfidz': '📖 Tahfidz Qur\'an',
        'teknologi': '💻 Teknologi',
        'lainnya': '📋 Lainnya'
    };
    return labels[category] || `📋 ${category}`;
}

function getLevelLabel(level) {
    const labels = {
        'nasional': '🇮🇩 Nasional',
        'provinsi': '🏛️ Provinsi',
        'kabupaten': '🏘️ Kabupaten',
        'kota': '🏙️ Kota',
        'lokal': '🏫 Lokal/Sekolah'
    };
    return labels[level] || `🏆 ${level}`;
}

function initializeCounterAnimation() {
    console.log('Initializing counter animation...');
    
    const counters = document.querySelectorAll('.stat-number');
    let animationStarted = false;
    
    function startCounterAnimation() {
        if (animationStarted) return;
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count')) || 0;
            const initialText = counter.textContent;
            
            // Reset to 0 first
            counter.textContent = '0';
            counter.classList.add('animated');
            
            if (target > 0) {
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                        // Add plus sign for better visual effect
                        counter.textContent = Math.floor(current).toLocaleString() + '+';
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                }, 16);
            }
        });
        
        animationStarted = true;
    }
    
    // Start animation when hero section is in viewport
    const heroSection = document.querySelector('.prestasi-hero');
    if (heroSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('Hero section in viewport, starting counter animation');
                    // Small delay for better visual effect
                    setTimeout(startCounterAnimation, 500);
                    observer.unobserve(heroSection);
                }
            });
        }, {
            threshold: 0.5, // Start when 50% of hero section is visible
            rootMargin: '0px 0px -100px 0px'
        });
        
        observer.observe(heroSection);
    } else {
        console.warn('Hero section not found, starting counter animation immediately');
        // Fallback: start animation after page load
        setTimeout(startCounterAnimation, 1000);
    }
}

function renderPrestasiCards() {
    if (!prestasiContainer) {
        console.error('Prestasi container not found');
        return;
    }
    
    const cardsToShow = filteredData.slice(0, displayedCount);
    console.log(`Rendering ${cardsToShow.length} prestasi cards`);
    
    if (cardsToShow.length === 0) {
        prestasiContainer.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <h3 style="color: var(--text-light); margin-bottom: 1rem;">Tidak ada prestasi yang ditemukan</h3>
                <p style="color: var(--text-light);">Coba ubah filter pencarian Anda</p>
            </div>
        `;
    } else {
        prestasiContainer.innerHTML = cardsToShow.map(prestasi => `
            <div class="prestasi-card" data-category="${prestasi.category}" data-year="${prestasi.year}" data-level="${prestasi.level}">
                <div class="prestasi-img">
                    <img src="${prestasi.image}" alt="${prestasi.achievement}" onerror="this.src='/images/default-prestasi.jpg'">
                    <div class="prestasi-badge">Juara ${prestasi.rank}</div>
                </div>
                <div class="prestasi-content">
                    <div class="prestasi-meta">
                        <span class="prestasi-category">${getCategoryLabel(prestasi.category)}</span>
                        <span class="prestasi-year">${prestasi.year}</span>
                        <span class="prestasi-level">${getLevelLabel(prestasi.level)}</span>
                    </div>
                    <h3 class="prestasi-name">${prestasi.name}</h3>
                    <p class="prestasi-achievement">${prestasi.achievement}</p>
                    <p class="prestasi-description">${prestasi.description}</p>
                    <div class="prestasi-student">
                        <img src="${prestasi.avatar}" alt="${prestasi.name}" class="student-avatar" onerror="this.src='/images/default-avatar.jpg'">
                        <div class="student-info">
                            <h4>${prestasi.name}</h4>
                            <p>Kelas ${prestasi.class}</p>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Show/hide load more button
    if (loadMoreBtn) {
        loadMoreBtn.style.display = displayedCount >= filteredData.length ? 'none' : 'block';
    }
}

function renderJuaraSlider() {
    const swiperWrapper = document.querySelector('.juara-slider .swiper-wrapper');
    if (!swiperWrapper) {
        console.warn('Swiper wrapper not found');
        return;
    }
    
    swiperWrapper.innerHTML = juaraData.map(juara => `
        <div class="swiper-slide">
            <div class="juara-card">
                <div class="juara-img">
                    <img src="${juara.image}" alt="${juara.name}" onerror="this.src='/images/default-juara.jpg'">
                    <div class="juara-rank">${juara.rank}</div>
                </div>
                <div class="juara-content">
                    <h3 class="juara-name">${juara.name}</h3>
                    <p class="juara-achievement">${juara.achievement}</p>
                    <p class="juara-description">${juara.description}</p>
                    <div class="juara-stats">
                        <div class="juara-stat">
                            <span class="juara-stat-number">${juara.totalAchievements}</span>
                            <span class="juara-stat-label">Prestasi</span>
                        </div>
                        <div class="juara-stat">
                            <span class="juara-stat-number">${juara.yearsActive}</span>
                            <span class="juara-stat-label">Tahun Aktif</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    console.log('Juara slider rendered');
}

function filterPrestasi() {
    console.log('Filtering prestasi...');
    
    const tahunValue = tahunFilter ? tahunFilter.value : 'all';
    const jenisValue = jenisFilter ? jenisFilter.value : 'all';
    const tingkatValue = tingkatFilter ? tingkatFilter.value : 'all';
    
    filteredData = prestasiData.filter(prestasi => {
        const tahunMatch = tahunValue === 'all' || prestasi.year === tahunValue;
        const jenisMatch = jenisValue === 'all' || prestasi.category === jenisValue;
        const tingkatMatch = tingkatValue === 'all' || prestasi.level === tingkatValue;
        
        return tahunMatch && jenisMatch && tingkatMatch;
    });
    
    displayedCount = 6;
    renderPrestasiCards();
    
    console.log(`Filtered to ${filteredData.length} items`);
}

function resetFilters() {
    console.log('Resetting filters...');
    
    if (tahunFilter) tahunFilter.value = 'all';
    if (jenisFilter) jenisFilter.value = 'all';
    if (tingkatFilter) tingkatFilter.value = 'all';
    filterPrestasi();
}

function loadMorePrestasi() {
    console.log('Loading more prestasi...');
    
    displayedCount += 3;
    renderPrestasiCards();
    
    console.log(`Now showing ${displayedCount} items`);
}

function getCategoryLabel(category) {
    const labels = {
        'akademik': 'Akademik',
        'olahraga': 'Olahraga',
        'tahfidz': 'Tahfidz Qur\'an',
        'teknologi': 'Teknologi',
        'Tahfidz Qur\'an': 'Tahfidz Qur\'an'
    };
    return labels[category] || category;
}

function getLevelLabel(level) {
    const labels = {
        'nasional': 'Nasional',
        'provinsi': 'Provinsi',
        'kabupaten': 'Kabupaten',
        'lokal': 'Lokal'
    };
    return labels[level] || level;
}

function toggleBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
}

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

// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 500);
    }
});

console.log('Prestasi script loaded successfully');