// ===================================
// EMAILJS CONFIGURATION
// ===================================

// Configuration EmailJS
// IMPORTANT : Remplacez ces valeurs par vos propres identifiants EmailJS
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value || 'Non renseigné',
            company: document.getElementById('company').value || 'Non renseigné',
            service: document.getElementById('service').value,
            budget: document.getElementById('budget').value || 'Non renseigné',
            message: document.getElementById('message').value,
            gdpr: document.getElementById('gdpr').checked
        };
        
        // Validation
        let isValid = true;
        const requiredFields = ['firstName', 'lastName', 'email', 'service', 'message'];
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error-input');
                setTimeout(() => {
                    input.classList.remove('error-input');
                }, 3000);
            }
        });
        
        // Validation GDPR
        if (!formData.gdpr) {
            isValid = false;
            showNotification('Veuillez accepter la politique de confidentialité.', 'error');
            return;
        }
        
        if (!isValid) {
            showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }
        
        // Préparation du bouton
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalHTML = submitBtn.innerHTML;
        const formCard = document.getElementById('formCard');
        const confirmationCard = document.getElementById('confirmationCard');
        
        // Désactiver le bouton et afficher le loader
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="btn-loader"></span> Envoi en cours...';
        submitBtn.style.cursor = 'not-allowed';
        
        try {
            // Préparation des paramètres pour EmailJS
            const templateParams = {
                to_email: 'webdisagn28@gmail.com',
                from_name: `${formData.firstName} ${formData.lastName}`,
                from_email: formData.email,
                phone: formData.phone,
                company: formData.company,
                service_type: formData.service,
                budget: formData.budget,
                message: formData.message,
                reply_to: formData.email
            };
            
            // Envoi via EmailJS
            const response = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams
            );
            
            console.log('Email envoyé avec succès:', response);
            
            // Animation de transition élégante
            // 1. Fade out + slide up du formulaire
            contactForm.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            contactForm.style.opacity = '0';
            contactForm.style.transform = 'translateY(-30px)';
            
            // 2. Attendre la fin de l'animation puis afficher la confirmation
            setTimeout(() => {
                contactForm.style.display = 'none';
                confirmationCard.style.display = 'block';
                confirmationCard.style.opacity = '0';
                
                // Fade in de la carte de confirmation
                setTimeout(() => {
                    confirmationCard.style.transition = 'opacity 0.5s ease';
                    confirmationCard.style.opacity = '1';
                }, 50);
            }, 500);
            
            // Notification discrète (optionnelle)
            showNotification('Message envoyé avec succès !', 'success');
            
        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
            
            // Gestion d'erreur
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
            submitBtn.style.cursor = 'pointer';
            
            showNotification(
                'Une erreur est survenue. Veuillez réessayer.',
                'error'
            );
        }
    });
    
    // Bouton "Envoyer une nouvelle demande"
    const btnBack = document.getElementById('btnBack');
    if (btnBack) {
        btnBack.addEventListener('click', () => {
            const formCard = document.getElementById('formCard');
            const confirmationCard = document.getElementById('confirmationCard');
            const contactForm = document.getElementById('contactForm');
            
            // Fade out de la confirmation
            confirmationCard.style.transition = 'opacity 0.4s ease';
            confirmationCard.style.opacity = '0';
            
            setTimeout(() => {
                confirmationCard.style.display = 'none';
                contactForm.style.display = 'flex';
                contactForm.style.opacity = '0';
                contactForm.style.transform = 'translateY(20px)';
                
                // Fade in du formulaire
                setTimeout(() => {
                    contactForm.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    contactForm.style.opacity = '1';
                    contactForm.style.transform = 'translateY(0)';
                    
                    // Reset du formulaire
                    contactForm.reset();
                }, 50);
            }, 400);
        });
    }
    
    // Add input animations
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'translateY(-1px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = '';
        });
        
        // Remove error class on input
        input.addEventListener('input', function() {
            this.classList.remove('error-input');
        });
    });
}

// ===================================
// SUCCESS ANIMATION
// ===================================

function showSuccessAnimation() {
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
        <div class="success-animation">
            <div class="success-circle">
                <div class="success-checkmark">✓</div>
            </div>
            <h3 class="success-title">Message envoyé !</h3>
            <p class="success-text">Nous vous recontacterons très bientôt</p>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
        }, 500);
    }, 3000);
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================

function showNotification(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '20px 30px',
        background: type === 'success' ? '#10B981' : '#EF4444',
        color: 'white',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        zIndex: '10000',
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '600',
        animation: 'slideIn 0.3s ease-out'
    });
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
