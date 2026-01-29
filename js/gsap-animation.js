// ===================================
// GSAP PREMIUM ANIMATIONS
// ===================================

// Enregistrer ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Animation d'ouverture élégante
window.addEventListener('load', () => {
    // Masquer le loader
    const loader = document.getElementById('loader');
    if (loader) {
        gsap.to(loader, {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.inOut',
            onComplete: () => {
                loader.style.display = 'none';
                // Lancer l'animation hero
                initHeroAnimation();
            }
        });
    } else {
        initHeroAnimation();
    }
});

// Animation hero principale (ouverture du site)
function initHeroAnimation() {
    // Timeline principale pour l'ouverture
    const openingTimeline = gsap.timeline({
        defaults: {
            ease: 'power3.out'
        }
    });

    // 1. Badge (0s - 0.8s)
    openingTimeline.from('.hero-badge', {
        opacity: 0,
        y: 20,
        duration: 0.8
    }, 0);

    // 2. Titre principal (0.15s - 1s)
    openingTimeline.from('.hero-title', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, 0.15);

    // 3. Description (0.3s - 0.9s)
    openingTimeline.from('.hero-description', {
        opacity: 0,
        y: 20,
        duration: 0.9
    }, 0.3);

    // 4. Bouton CTA (0.45s - 0.8s)
    openingTimeline.from('.hero-cta', {
        opacity: 0,
        y: 20,
        duration: 0.8
    }, 0.45);

    // 5. Stats (0.6s - 0.9s)
    openingTimeline.from('.hero-stats', {
        opacity: 0,
        y: 15,
        duration: 0.9
    }, 0.6);

    // 6. Image de fond - fade in subtil (0s - 1.2s)
    openingTimeline.from('.hero-background', {
        opacity: 0,
        scale: 1.03,
        duration: 1.2,
        ease: 'power2.out'
    }, 0);

    // Animation continue des orbes (après l'ouverture)
    gsap.to('.orb-1', {
        x: 30,
        y: -30,
        duration: 10,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1
    });
    
    gsap.to('.orb-2', {
        x: -30,
        y: 30,
        duration: 12,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.2
    });

    // Initialiser les animations au scroll après l'ouverture
    setTimeout(() => {
        initScrollAnimations();
    }, 1000);
}

// Animations au scroll (sections suivantes)
function initScrollAnimations() {
    // Animations au scroll pour les sections
    animateOnScroll('.section-header', { y: 40, duration: 0.8 });
    animateOnScroll('.feature-card', { y: 40, stagger: 0.12, duration: 0.7 });
    animateOnScroll('.portfolio-item', { y: 40, stagger: 0.15, duration: 0.7 });
    animateOnScroll('.cta-content', { y: 40, duration: 0.8 });
    
    // Micro-interactions pour les boutons
    addButtonHoverEffects();
}

// Fonction helper pour les animations au scroll
function animateOnScroll(selector, options = {}) {
    const elements = document.querySelectorAll(selector);
    
    if (elements.length === 0) return;
    
    gsap.from(elements, {
        opacity: 0,
        y: options.y || 30,
        duration: options.duration || 0.8,
        stagger: options.stagger || 0,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: elements[0],
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });
}

// Micro-interactions pour les boutons
function addButtonHoverEffects() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-header');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                scale: 1.03,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// Animation parallax subtile pour les cartes
const cards = document.querySelectorAll('.feature-card, .portfolio-item');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;
        
        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.5,
            ease: 'power2.out',
            transformPerspective: 1000
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// Animation du scroll indicator
gsap.to('.scroll-indicator', {
    y: 10,
    duration: 1.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href) return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power3.inOut'
            });
        }
    });
});

/**
 * Initialiser l'animation au chargement de la page
 */
function initGSAPAnimation() {
    // Attendre que le DOM soit complètement chargé
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            createScrollAnimation();
        });
    } else {
        createScrollAnimation();
    }

    // Rafraîchir ScrollTrigger lors du redimensionnement
    window.addEventListener('resize', gsap.utils.debounce(() => {
        ScrollTrigger.refresh();
    }, 250));
}

// Lancer l'initialisation
// initGSAPAnimation(); // ❌ DÉSACTIVÉ - Animation de zoom désactivée

// Exporter la fonction pour utilisation externe si nécessaire
if (typeof module !== 'undefined' && module.exports) {
    module.exports = createScrollAnimation;
}
