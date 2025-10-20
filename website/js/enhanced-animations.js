// Enhanced Animations and Visual Effects for NeuroWeave

// Particle System
class ParticleSystem {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.particles = [];
        this.particleCount = 30;
        this.init();
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.createParticle(i);
        }
    }

    createParticle(index) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${index * 0.5}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        this.container.appendChild(particle);
        this.particles.push(particle);
    }
}

// Scroll Reveal Animation
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('[data-scroll-reveal]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('fade-in-up');
                            this.observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                }
            );

            this.elements.forEach(el => {
                el.style.opacity = '0';
                this.observer.observe(el);
            });
        }
    }
}

// Floating Elements
class FloatingElements {
    constructor() {
        this.elements = document.querySelectorAll('[data-float]');
        this.init();
    }

    init() {
        this.elements.forEach((el, index) => {
            el.style.animation = `floating ${6 + index * 0.5}s ease-in-out infinite`;
            el.style.animationDelay = `${index * 0.3}s`;
        });
    }
}

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        this.init();
    }

    init() {
        if (this.elements.length === 0) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            this.elements.forEach(el => {
                const speed = el.getAttribute('data-parallax') || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}

// Typing Effect
class TypingEffect {
    constructor(elementId, texts, typingSpeed = 100, deletingSpeed = 50, delayBetweenTexts = 2000) {
        this.element = document.getElementById(elementId);
        if (!this.element) return;
        
        this.texts = texts;
        this.typingSpeed = typingSpeed;
        this.deletingSpeed = deletingSpeed;
        this.delayBetweenTexts = delayBetweenTexts;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.isDeleting ? this.deletingSpeed : this.typingSpeed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = this.delayBetweenTexts;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Tilt Effect on Cards
class TiltEffect {
    constructor() {
        this.cards = document.querySelectorAll('[data-tilt]');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
}

// Magnetic Button Effect
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('[data-magnetic]');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// Progress Counter Animation
class ProgressCounter {
    constructor(elementId, targetValue, duration = 2000, suffix = '') {
        this.element = document.getElementById(elementId);
        if (!this.element) return;
        
        this.targetValue = targetValue;
        this.duration = duration;
        this.suffix = suffix;
        this.hasAnimated = false;
        
        this.observe();
    }

    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animate();
                    this.hasAnimated = true;
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(this.element);
    }

    animate() {
        const startTime = Date.now();
        const startValue = 0;
        
        const updateCounter = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (this.targetValue - startValue) * easeOutQuart);
            
            this.element.textContent = currentValue + this.suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                this.element.textContent = this.targetValue + this.suffix;
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
}

// Glowing Cursor Trail
class CursorTrail {
    constructor() {
        this.dots = [];
        this.maxDots = 10;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.createDot(e.clientX, e.clientY);
        });
    }

    createDot(x, y) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        dot.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, rgba(124, 58, 237, 0.8), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${x - 4}px;
            top: ${y - 4}px;
            animation: fade-out 0.8s ease-out forwards;
        `;
        
        document.body.appendChild(dot);
        this.dots.push(dot);
        
        if (this.dots.length > this.maxDots) {
            const oldDot = this.dots.shift();
            oldDot.remove();
        }
        
        setTimeout(() => {
            dot.remove();
        }, 800);
    }
}

// Add fade-out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fade-out {
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(style);

// Smooth Scroll with Offset
class SmoothScroll {
    constructor(offset = 80) {
        this.offset = offset;
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const targetPosition = target.offsetTop - this.offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Loading Animation
class LoadingAnimation {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
            
            // Trigger animations
            setTimeout(() => {
                document.querySelectorAll('[data-delay]').forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('fade-in-up');
                    }, index * 100);
                });
            }, 300);
        });
    }
}

// Initialize all enhanced animations
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system if container exists
    new ParticleSystem('particles-hero');
    
    // Initialize scroll reveals
    new ScrollReveal();
    
    // Initialize floating elements
    new FloatingElements();
    
    // Initialize parallax
    new ParallaxEffect();
    
    // Initialize tilt effect
    new TiltEffect();
    
    // Initialize magnetic buttons
    new MagneticButtons();
    
    // Initialize smooth scroll
    new SmoothScroll();
    
    // Initialize loading animation
    new LoadingAnimation();
    
    // Optional: Initialize cursor trail (can be CPU intensive)
    // new CursorTrail();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ParticleSystem,
        ScrollReveal,
        FloatingElements,
        ParallaxEffect,
        TypingEffect,
        TiltEffect,
        MagneticButtons,
        ProgressCounter,
        CursorTrail,
        SmoothScroll,
        LoadingAnimation
    };
}
