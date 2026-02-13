/* ========================================
   MODERN PORTFOLIO WEBSITE - JAVASCRIPT
   Interactive features and smooth scroll functionality
   ======================================== */

// ========================================
// 1. DOM ELEMENTS
// ========================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');

// ========================================
// 2. MOBILE MENU TOGGLE
// ========================================

// Toggle mobile menu when hamburger is clicked
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ========================================
// 3. NAVBAR SCROLL EFFECTS
// ========================================

// Add shadow to navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// ========================================
// 4. SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================

// Smooth scroll behavior for internal navigation links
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

// ========================================
// 5. SCROLL ANIMATIONS - REVEAL ON SCROLL
// ========================================

// Observe elements and animate them when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply animation to skill cards and info items
document.querySelectorAll('.skill-card, .info-item, .about-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// 6. FORM VALIDATION (if needed in future)
// ========================================

// Email validation function
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ========================================
// 7. ACTIVE NAV LINK HIGHLIGHTING
// ========================================

// Highlight the current section in navigation
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-dark)';
        }
    });
});

// ========================================
// 8. SKILL CARD HOVER ANIMATION
// ========================================

// Add additional interactivity to skill cards
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ========================================
// 9. SCROLL TO TOP BUTTON (Optional)
// ========================================

// Create and manage scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
    z-index: 999;
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// 10. CONTACT BUTTON CLICK HANDLERS
// ========================================

// Add smooth behavior and confirmation feedback
document.querySelectorAll('.contact-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
});

// ========================================
// 11. INITIALIZATION
// ========================================

// Log that the site has loaded
console.log('%cWelcome to Aniket\'s Portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS & Vanilla JavaScript', 'color: #8b5cf6; font-size: 14px;');

// Initialize AOS-like effects on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ========================================
// 12. THEME PREFERENCES (Optional)
// ========================================

// Store user preference (can be extended for dark mode)
function initializeTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        console.log('User prefers dark theme');
        // You can implement dark mode here in the future
    }
}

initializeTheme();

// ========================================
// 13. PERFORMANCE OPTIMIZATION
// ========================================

// Lazy load images (if added in future)
if ('IntersectionObserver' in window) {
    console.log('Browser supports IntersectionObserver for lazy loading');
}

// ========================================
// 14. RESPONSIVE UTILITIES
// ========================================

// Detect device type
function getDeviceType() {
    if (window.innerWidth <= 480) {
        return 'mobile';
    } else if (window.innerWidth <= 768) {
        return 'tablet';
    } else {
        return 'desktop';
    }
}

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('Device type:', getDeviceType());
    }, 250);
});

// Initial device type log
console.log('Initial device type:', getDeviceType());
