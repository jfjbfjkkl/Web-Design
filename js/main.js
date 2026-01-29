// ===================================
// LOADER
// ===================================

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000);
});

// ===================================
// HEADER SCROLL EFFECT
// ===================================

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================

const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// ===================================
// TYPING EFFECT
// ===================================

const typingElement = document.querySelector('.typing-text');
if (typingElement) {
    const text = typingElement.getAttribute('data-text');
    let index = 0;
    typingElement.textContent = '';
    
    function type() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 500);
}

// Typewriter effect pour le hero title
const typewriterTitle = document.querySelector('.typewriter');
if (typewriterTitle) {
    const text = typewriterTitle.textContent;
    typewriterTitle.textContent = '';
    typewriterTitle.style.opacity = '1';
    let charIndex = 0;
    
    function typeChar() {
        if (charIndex < text.length) {
            typewriterTitle.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeChar, 50);
        }
    }
    
    setTimeout(typeChar, 300);
}

// ===================================
// COUNTER ANIMATION
// ===================================

const counters = document.querySelectorAll('.stat-number');

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// ===================================
// INTERSECTION OBSERVER
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate counters when visible
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
            }
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in-up, .feature-card, .service-card, .section-title, .section-subtitle').forEach(el => {
    observer.observe(el);
});

// Observe counters
counters.forEach(counter => {
    observer.observe(counter);
});

// ===================================
// PORTFOLIO SLIDER
// ===================================

const portfolioSlider = document.getElementById('portfolioSlider');
if (portfolioSlider) {
    const track = portfolioSlider.querySelector('.portfolio-track');
    const items = portfolioSlider.querySelectorAll('.portfolio-item');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const dotsContainer = document.getElementById('sliderDots');
    
    let currentIndex = 0;
    const itemsPerView = window.innerWidth > 768 ? 3 : 1;
    const totalSlides = Math.ceil(items.length / itemsPerView);
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    
    function updateSlider() {
        const itemWidth = items[0].offsetWidth + 30; // including gap
        track.style.transform = `translateX(-${currentIndex * itemWidth * itemsPerView}px)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
        updateSlider();
    }
    
    prevBtn?.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });
    
    nextBtn?.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });
    
    // Auto-play
    let autoplayInterval = setInterval(() => {
        if (currentIndex >= totalSlides - 1) {
            goToSlide(0);
        } else {
            goToSlide(currentIndex + 1);
        }
    }, 5000);
    
    // Pause autoplay on hover
    portfolioSlider.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });
    
    portfolioSlider.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            if (currentIndex >= totalSlides - 1) {
                goToSlide(0);
            } else {
                goToSlide(currentIndex + 1);
            }
        }, 5000);
    });
}

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===================================
// FORM VALIDATION
// ===================================

const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#EF4444';
            } else {
                input.style.borderColor = '';
            }
        });
        
        if (isValid) {
            alert('Formulaire envoyé avec succès !');
            form.reset();
        } else {
            alert('Veuillez remplir tous les champs obligatoires.');
        }
    });
});

// ===================================
// PARALLAX EFFECT
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-bg');
    
    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

console.log('🚀 Web Design - Site loaded successfully!');
