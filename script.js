// Hlavný DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== JAZYKOVÝ PREPÍNAČ ==========
    // Detekcia aktuálnej stránky pre jazykový prepínač
    const currentPage = window.location.pathname.split('/').pop();
    const langSK = document.getElementById('lang-sk');
    const langEN = document.getElementById('lang-en');
    
    // Aktualizácia aktívneho jazyka podľa aktuálnej stránky
    if (langSK && langEN) {
        if (currentPage === 'indexEN.html' || 
            currentPage === 'kontaktEN.html' || 
            currentPage === 'rezervacieEN.html' || 
            currentPage.includes('EN.html')) {
            langSK.classList.remove('active');
            langEN.classList.add('active');
        } else {
            langSK.classList.add('active');
            langEN.classList.remove('active');
        }
    }
    
    // ========== HAMBURGER MENU ==========
    // Menu toggle pre mobilné zariadenia
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            console.log('Menu clicked!'); // Debug
            mainNav.classList.toggle('active');
            
            // Animácia ikony menu
            const bars = menuToggle.querySelectorAll('.bar');
            if (bars.length >= 3) {
                bars[0].classList.toggle('cross-top');
                bars[1].classList.toggle('cross-middle');
                bars[2].classList.toggle('cross-bottom');
            }
        });
    }
    
    // ========== PLYNULÉ SKROLOVANIE ==========
    // Plynulé skrolovanie k sekciám
    const navLinks = document.querySelectorAll('.nav-link, .footer-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Ak link má target="_blank", nechaj spravať natívne
            if (this.target === "_blank") {
                return;
            }
            // Ak link vedie mimo aktuálnej stránky (nie je to kotva)
            if (this.getAttribute('href') && !this.getAttribute('href').startsWith('#')) {
                return;
            }
            e.preventDefault();

            // Zatvorenie mobilného menu po kliknutí na odkaz
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');

                const bars = menuToggle.querySelectorAll('.bar');
                if (bars.length >= 3) {
                    bars[0].classList.remove('cross-top');
                    bars[1].classList.remove('cross-middle');
                    bars[2].classList.remove('cross-bottom');
                }
            }

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== AKTÍVNY ODKAZ V NAVIGÁCII ==========
    // Aktualizácia aktívneho odkazu v navigácii pri skrolovaní
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // ========== PARALLAX EFEKT ==========
    // Efekt Parallax pre Hero sekciu
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            if (scrollPosition < 800) {
                heroSection.style.backgroundPositionY = scrollPosition * 0.1 + 'px';
            }
        });
    }
    
    // ========== HEADER SCROLL EFEKT ==========
    // Zmena veľkosti a farby hlavičky pri skrolovaní
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });
    
    // ========== CAROUSEL PRE REFERENCIE ==========
    // Carousel pre referencie
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    
    if (slides.length > 0 && dots.length > 0) {
        let currentSlide = 0;
        
        function showSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            currentSlide = (n + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
            nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showSlide(index));
        });
        
        // Automatické presúvanie slajdov
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000);
    }
    
    // ========== READ MORE FUNKCIA PRE O MNE SEKCIU ==========
    const aboutText = document.querySelector('.about-text');
    const readMoreBtn = document.querySelector('.read-more-btn');

    if (aboutText && readMoreBtn) {
        readMoreBtn.addEventListener('click', function() {
            aboutText.classList.toggle('expanded');
            this.classList.toggle('active');
            
            // Detekcia jazyka
            const currentPage = window.location.pathname.split('/').pop();
            const isEnglish = currentPage.includes('EN.html');
            
            if (aboutText.classList.contains('expanded')) {
                this.innerHTML = isEnglish 
                    ? '<i class="fas fa-chevron-up"></i> Show less'
                    : '<i class="fas fa-chevron-up"></i> Zobraziť menej';
            } else {
                this.innerHTML = isEnglish
                    ? '<i class="fas fa-chevron-down"></i> Read more'
                    : '<i class="fas fa-chevron-down"></i> Čítať viac';
                
                // Plynulé scrollovanie späť
                setTimeout(() => {
                    const aboutSection = document.getElementById('o-nas') || document.getElementById('about-me');
                    if (aboutSection) {
                        window.scrollTo({
                            top: aboutSection.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                }, 100);
            }
        });
    }
    
    // ========== VALIDÁCIA FORMULÁRA ==========
    // Validácia kontaktného formulára
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Základná validácia
            let valid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            if (!name.value.trim()) {
                valid = false;
                name.classList.add('input-error');
            } else {
                name.classList.remove('input-error');
            }
            
            if (!email.value.trim() || !validateEmail(email.value)) {
                valid = false;
                email.classList.add('input-error');
            } else {
                email.classList.remove('input-error');
            }
            
            if (!message.value.trim()) {
                valid = false;
                message.classList.add('input-error');
            } else {
                message.classList.remove('input-error');
            }
            
            if (valid) {
                // Tu by bola reálna odosielacia funkcionalita
                alert('Ďakujeme za vašu správu! Budeme vás kontaktovať čo najskôr.');
                contactForm.reset();
            } else {
                alert('Prosím, vyplňte všetky povinné polia správne.');
            }
        });
    }
    
    // ========== ANIMÁCIE PRI SKROLOVANÍ ==========
    // Animácie pri skrolovaní
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    function checkElementVisibility() {
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    window.addEventListener('scroll', checkElementVisibility);
    checkElementVisibility(); // Kontrola pri načítaní stránky
});

// ========== POMOCNÉ FUNKCIE ==========
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function toggleServiceCard(clickedEl) {
    const card = clickedEl.closest('.service-card-clear');
    // Zavrie všetky ostatné
    document.querySelectorAll('.service-card-clear.active').forEach(function(activeCard) {
        if (activeCard !== card) {
            activeCard.classList.remove('active');
        }
    });
    // Otvorí/zavrie kliknutú
    card.classList.toggle('active');
}