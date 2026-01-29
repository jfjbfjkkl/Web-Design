// ===================================
// TESTIMONIALS SLIDER
// ===================================

const testimonialsSlider = document.getElementById('testimonialsSlider');

if (testimonialsSlider) {
    const track = testimonialsSlider.querySelector('.testimonials-track');
    const cards = testimonialsSlider.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('testimonialsPrev');
    const nextBtn = document.getElementById('testimonialsNext');
    
    let currentIndex = 0;
    const cardsPerView = window.innerWidth > 768 ? 3 : 1;
    const totalSlides = Math.ceil(cards.length / cardsPerView);
    
    function updateSlider() {
        const cardWidth = cards[0].offsetWidth + 30;
        track.style.transform = `translateX(-${currentIndex * cardWidth * cardsPerView}px)`;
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
    
    testimonialsSlider.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });
    
    testimonialsSlider.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            if (currentIndex >= totalSlides - 1) {
                goToSlide(0);
            } else {
                goToSlide(currentIndex + 1);
            }
        }, 5000);
    });
}
