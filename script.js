// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(navLinks);

    function highlightActiveNav() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksArray.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Add scroll event listener
    window.addEventListener('scroll', highlightActiveNav);

    // Form submission handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            this.reset();
        });
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Enhanced notification system with more pop
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add enhanced styles with more visual impact
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1.2rem 1.8rem;
            border-radius: 16px;
            color: white;
            font-weight: 600;
            z-index: 10000;
            max-width: 350px;
            box-shadow: 0 20px 60px rgba(30, 95, 116, 0.3), 0 10px 30px rgba(0, 0, 0, 0.15);
            transform: translateX(100%) scale(0.7) rotate(5deg);
            transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            backdrop-filter: blur(25px);
            border: 2px solid rgba(30, 95, 116, 0.4);
            font-size: 1.1rem;
        `;

        // Set background color based on type with enhanced gradients
        switch(type) {
            case 'success':
                notification.style.background = 'linear-gradient(135deg, #1E5F74, #4DA8A1, #1E5F74)';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(135deg, #1E5F74, #4DA8A1, #1E5F74)';
                break;
            default:
                notification.style.background = 'linear-gradient(135deg, #1E5F74, #4DA8A1, #1E5F74)';
        }

        // Add to page
        document.body.appendChild(notification);

        // Animate in with enhanced bounce effect
        setTimeout(() => {
            notification.style.transform = 'translateX(0) scale(1) rotate(0deg)';
        }, 100);

        // Auto remove after 6 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%) scale(0.7) rotate(-5deg)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 6000);
    }

    // Add active state styles for navigation with enhanced effects
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            background: rgba(30, 95, 116, 0.2) !important;
            color: #1E5F74 !important;
            box-shadow: 0 6px 30px rgba(30, 95, 116, 0.3) !important;
            transform: scale(1.05) !important;
        }
        
        .notification {
            font-family: inherit;
        }

        /* Enhanced hover effects with more pop */
        .symptom-card:hover .symptom-icon,
        .lifestyle-card:hover .lifestyle-icon {
            transform: scale(1.15) rotate(8deg) !important;
            box-shadow: 0 15px 45px rgba(30, 95, 116, 0.4), inset 0 3px 10px rgba(255, 255, 255, 0.5) !important;
        }

        /* Enhanced glowing effect for active elements */
        .nav-link.active::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 25px;
            height: 3px;
            background: linear-gradient(90deg, #1E5F74, #4DA8A1, #F5A623);
            border-radius: 2px;
            box-shadow: 0 0 15px rgba(30, 95, 116, 0.8);
            animation: pulse 2s infinite;
        }

        /* Enhanced focus effects with more visual impact */
        .btn:focus,
        .nav-link:focus {
            box-shadow: 0 0 0 4px rgba(30, 95, 116, 0.4), 0 10px 40px rgba(0, 0, 0, 0.2) !important;
            transform: scale(1.02) !important;
        }

        /* Enhanced card hover animations */
        .symptom-card:hover,
        .lifestyle-card:hover,
        .treatment-category:hover {
            animation: cardFloat 0.6s ease-out forwards;
        }

        @keyframes cardFloat {
            0% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-15px) scale(1.05); }
            100% { transform: translateY(-12px) scale(1.04); }
        }

        /* Enhanced button hover effects */
        .btn:hover {
            animation: buttonPulse 0.6s ease-out;
        }

        @keyframes buttonPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    // Enhanced Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                
                // Add staggered animation for grid items with enhanced effects
                if (entry.target.classList.contains('symptom-card') || 
                    entry.target.classList.contains('lifestyle-card') || 
                    entry.target.classList.contains('treatment-category')) {
                    entry.target.style.animationDelay = `${Math.random() * 0.8}s`;
                    entry.target.style.animation = 'slideInUp 1s ease-out forwards';
                }
            }
        });
    }, observerOptions);

    // Add enhanced slide-in animation
    const slideInStyle = document.createElement('style');
    slideInStyle.textContent = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px) scale(0.8);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
    `;
    document.head.appendChild(slideInStyle);

    // Observe elements for animation with enhanced effects
    const animatedElements = document.querySelectorAll('.symptom-card, .lifestyle-card, .treatment-category, .stat');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px) scale(0.9)';
        el.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        el.style.animationDelay = `${index * 0.15}s`;
        observer.observe(el);
    });

    // Enhanced scroll-to-top functionality with more visual impact
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 65px;
        height: 65px;
        background: linear-gradient(135deg, #1E5F74, #4DA8A1);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        box-shadow: 0 20px 60px rgba(30, 95, 116, 0.4), 0 10px 30px rgba(0, 0, 0, 0.15);
        transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        opacity: 0;
        visibility: hidden;
        z-index: 1000;
        backdrop-filter: blur(25px);
        border: 3px solid rgba(255, 255, 255, 0.4);
    `;

    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll-to-top button with enhanced animation
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
            scrollToTopBtn.style.transform = 'scale(1) rotate(0deg)';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
            scrollToTopBtn.style.transform = 'scale(0.8) rotate(180deg)';
        }
    });

    // Enhanced scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        this.style.transform = 'scale(0.9) rotate(180deg)';
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 400);
    });

    // Enhanced hover effects for scroll-to-top button
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.15) rotate(5deg)';
        this.style.background = 'linear-gradient(135deg, #1a4f62, #3d8a84)';
        this.style.boxShadow = '0 25px 70px rgba(30, 95, 116, 0.5), 0 15px 40px rgba(0, 0, 0, 0.25)';
    });

    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
        this.style.background = 'linear-gradient(135deg, #1E5F74, #4DA8A1)';
        this.style.boxShadow = '0 20px 60px rgba(30, 95, 116, 0.4), 0 10px 30px rgba(0, 0, 0, 0.15)';
    });

    // Enhanced loading animation for page
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
            
            // Add enhanced entrance animation for hero elements
            const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
            heroElements.forEach((el, index) => {
                el.style.animation = `slideInLeft 1.2s ease-out ${index * 0.3}s both`;
            });
        }, 150);
    });

    // Enhanced keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Escape key to close mobile menu
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
        
        // Tab key navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    // Remove keyboard navigation class on mouse use
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Enhanced keyboard navigation styles with more visual impact
    const keyboardStyle = document.createElement('style');
    keyboardStyle.textContent = `
        .keyboard-navigation .nav-link:focus,
        .keyboard-navigation .btn:focus,
        .keyboard-navigation input:focus,
        .keyboard-navigation textarea:focus {
            outline: 4px solid #1E5F74 !important;
            outline-offset: 3px !important;
            box-shadow: 0 0 30px rgba(30, 95, 116, 0.5) !important;
            transform: scale(1.02) !important;
        }
    `;
    document.head.appendChild(keyboardStyle);

    // Add enhanced particle effect to hero section
    createEnhancedParticleEffect();

    // Add floating elements animation with more variety
    addEnhancedFloatingElements();

    // Add parallax effect to background
    addEnhancedParallaxEffect();

    // Add mouse trail effect for more interactivity
    addMouseTrailEffect();
});

// Create enhanced particle effect with more visual impact
function createEnhancedParticleEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    `;

    // Create more varied particles
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const opacity = Math.random() * 0.8 + 0.2;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${i % 3 === 0 ? 'rgba(30, 95, 116, ' + opacity + ')' : 
                         i % 3 === 1 ? 'rgba(77, 168, 161, ' + opacity + ')' : 
                         'rgba(245, 166, 35, ' + opacity + ')'};
            border-radius: 50%;
            animation: float-particle ${Math.random() * 15 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            box-shadow: 0 0 ${size * 2}px ${i % 3 === 0 ? 'rgba(30, 95, 116, 0.6)' : 
                         i % 3 === 1 ? 'rgba(77, 168, 161, 0.6)' : 
                         'rgba(245, 166, 35, 0.6)'};
        `;
        particleContainer.appendChild(particle);
    }

    hero.appendChild(particleContainer);

    // Add enhanced particle animation styles
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes float-particle {
            0% {
                transform: translateY(0px) translateX(0px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(150px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);
}

// Add enhanced floating elements for more dynamic feel
function addEnhancedFloatingElements() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        // Create multiple floating elements per section
        for (let i = 0; i < 3; i++) {
            const floatingElement = document.createElement('div');
            const size = Math.random() * 80 + 40;
            const delay = Math.random() * 10;
            
            floatingElement.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, rgba(30, 95, 116, 0.08) 0%, rgba(77, 168, 161, 0.05) 30%, transparent 70%);
                border-radius: 50%;
                pointer-events: none;
                animation: float-around ${Math.random() * 25 + 20}s ease-in-out infinite;
                animation-delay: ${delay}s;
                top: ${Math.random() * 80 + 10}%;
                left: ${Math.random() * 80 + 10}%;
                z-index: -1;
            `;
            
            section.style.position = 'relative';
            section.appendChild(floatingElement);
        }
    });

    // Add enhanced floating animation styles
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float-around {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg) scale(1);
            }
            25% {
                transform: translate(25px, -25px) rotate(90deg) scale(1.1);
            }
            50% {
                transform: translate(-25px, 25px) rotate(180deg) scale(0.9);
            }
            75% {
                transform: translate(-25px, -25px) rotate(270deg) scale(1.05);
            }
        }
    `;
    document.head.appendChild(floatStyle);
}

// Add enhanced parallax effect to background
function addEnhancedParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero::before, .about::before, .treatments::before');
        
        parallaxElements.forEach(element => {
            const speed = 0.3;
            element.style.transform = `translateY(${scrolled * speed}px) scale(${1 + scrolled * 0.0001})`;
        });
    });
}

// Add mouse trail effect for enhanced interactivity
function addMouseTrailEffect() {
    const trailContainer = document.createElement('div');
    trailContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(trailContainer);

    let mouseTrail = [];
    const maxTrailLength = 15;

    document.addEventListener('mousemove', function(e) {
        const trailDot = document.createElement('div');
        trailDot.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #1E5F74, #4DA8A1);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX - 3}px;
            top: ${e.clientY - 3}px;
            opacity: 0.8;
            transition: all 0.1s ease;
        `;

        trailContainer.appendChild(trailDot);
        mouseTrail.push(trailDot);

        // Remove old trail dots
        if (mouseTrail.length > maxTrailLength) {
            const oldDot = mouseTrail.shift();
            if (oldDot && oldDot.parentNode) {
                oldDot.style.opacity = '0';
                oldDot.style.transform = 'scale(0)';
                setTimeout(() => {
                    if (oldDot.parentNode) {
                        oldDot.parentNode.removeChild(oldDot);
                    }
                }, 100);
            }
        }

        // Animate trail dots
        mouseTrail.forEach((dot, index) => {
            const scale = 1 - (index / maxTrailLength) * 0.5;
            const opacity = 0.8 - (index / maxTrailLength) * 0.6;
            dot.style.transform = `scale(${scale})`;
            dot.style.opacity = opacity;
        });
    });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedHighlightNav = debounce(highlightActiveNav, 10);
window.addEventListener('scroll', debouncedHighlightNav);

// Add enhanced reveal effect for cards with more visual impact
function addEnhancedRevealEffect() {
    const cards = document.querySelectorAll('.symptom-card, .lifestyle-card, .treatment-category');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.animation = 'cardReveal 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(60px) scale(0.8) rotateX(10deg)';
        card.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        revealObserver.observe(card);
    });

    // Add enhanced reveal animation styles
    const revealStyle = document.createElement('style');
    revealStyle.textContent = `
        @keyframes cardReveal {
            0% {
                opacity: 0;
                transform: translateY(60px) scale(0.8) rotateX(10deg);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1) rotateX(0deg);
            }
        }
        
        .symptom-card.revealed,
        .lifestyle-card.revealed,
        .treatment-category.revealed {
            opacity: 1 !important;
            transform: translateY(0) scale(1) rotateX(0deg) !important;
            box-shadow: 0 25px 70px rgba(30, 95, 116, 0.15), 0 10px 30px rgba(0, 0, 0, 0.08) !important;
        }
    `;
    document.head.appendChild(revealStyle);
}

// Initialize enhanced reveal effect
document.addEventListener('DOMContentLoaded', addEnhancedRevealEffect);
