// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing portfolio app...');
    
    // Initialize all functionality with error handling
    try {
        initMobileMenu();
        initSmoothScrolling();
        initScrollAnimations();
        initNavbarScroll();
        initActiveNavigation();
        initEnhancedEffects();
        fixExternalLinks();
        handleProfileImage();
    } catch (error) {
        console.error('Error initializing app:', error);
    }
});

// Mobile Menu Toggle
function initMobileMenu() {
    console.log('Initializing mobile menu...');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        console.log('Mobile menu elements found');
        
        navToggle.addEventListener('click', function(e) {
            console.log('Mobile menu toggle clicked');
            e.preventDefault();
            e.stopPropagation();
            
            navMenu.classList.toggle('active');
            console.log('Menu active state:', navMenu.classList.contains('active'));
            
            // Toggle hamburger icon
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });

        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                console.log('Nav link clicked, closing mobile menu');
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            }
        });
    } else {
        console.log('Mobile menu elements not found');
    }
}

// Enhanced Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    console.log('Initializing smooth scrolling...');
    
    // Handle all navigation links
    const allNavLinks = document.querySelectorAll('a[href^="#"]');
    console.log('Found navigation links:', allNavLinks.length);
    
    allNavLinks.forEach((link, index) => {
        const href = link.getAttribute('href');
        console.log(`Setting up link ${index}: ${href}`);
        
        link.addEventListener('click', function(e) {
            console.log('Link clicked:', href);
            e.preventDefault();
            e.stopPropagation();
            
            // Skip if it's just a hash
            if (href === '#') return;
            
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                console.log('Found target section:', href);
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                console.log('Scrolling to position:', offsetPosition);
                
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const navToggle = document.getElementById('nav-toggle');
                    const icon = navToggle?.querySelector('i');
                    if (icon) {
                        icon.className = 'fas fa-bars';
                    }
                }
                
                // Smooth scroll
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
            } else {
                console.log('Target section not found:', href);
            }
        });
    });
}

// Handle profile image loading and fallback
function handleProfileImage() {
    console.log('Handling profile image...');
    const profileImg = document.querySelector('.profile-img');
    const profileContainer = document.querySelector('.profile-image');
    
    if (profileImg && profileContainer) {
        // Set up image load handlers
        profileImg.addEventListener('load', function() {
            console.log('Profile image loaded successfully');
            profileContainer.classList.add('loaded');
        });
        
        profileImg.addEventListener('error', function() {
            console.log('Profile image failed to load, using fallback');
            profileContainer.classList.remove('loaded');
            this.style.display = 'none';
        });
        
        // Check if image is already loaded (cached)
        if (profileImg.complete) {
            if (profileImg.naturalWidth > 0) {
                console.log('Profile image already loaded (cached)');
                profileContainer.classList.add('loaded');
            } else {
                console.log('Profile image failed to load (cached), using fallback');
                profileContainer.classList.remove('loaded');
                profileImg.style.display = 'none';
            }
        }
        
        // Set a timeout to show fallback if image takes too long
        setTimeout(() => {
            if (!profileContainer.classList.contains('loaded')) {
                console.log('Profile image timeout, using fallback');
                profileImg.style.display = 'none';
                profileContainer.classList.remove('loaded');
            }
        }, 3000);
    }
}

// Scroll Animations
function initScrollAnimations() {
    console.log('Initializing scroll animations...');
    
    if (!window.IntersectionObserver) {
        console.log('IntersectionObserver not supported, using fallback');
        const animateElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
        animateElements.forEach(el => el.classList.add('visible'));
        return;
    }

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                console.log('Element animated:', entry.target.className);
            }
        });
    }, observerOptions);

    // Animate elements
    const selectors = [
        '.section-title',
        '.about-text',
        '.about-details', 
        '.timeline-item',
        '.experience-card',
        '.skills-category',
        '.contact-info-full',
        '.contact-methods'
    ];

    selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.style.transitionDelay = `${index * 0.1}s`;
            if (!el.classList.contains('slide-in-left') && !el.classList.contains('slide-in-right')) {
                el.classList.add('fade-in');
            }
            observer.observe(el);
        });
    });

    // Timeline special animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.classList.remove('fade-in');
        if (index % 2 === 0) {
            item.classList.add('slide-in-left');
        } else {
            item.classList.add('slide-in-right');
        }
        observer.observe(item);
    });

    // Contact methods animation
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach((method, index) => {
        method.classList.add('fade-in');
        method.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(method);
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', updateNavbar);
    updateNavbar(); // Initial call
}

// Active Navigation Highlighting
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    if (!sections.length || !navLinks.length) return;
    
    function updateActiveNav() {
        let currentSection = '';
        const scrollPos = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
}

// Enhanced Effects
function initEnhancedEffects() {
    console.log('Initializing enhanced effects...');
    
    // Skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Experience cards
    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Contact method hover effects
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        method.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Profile image hover effect
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        profileImage.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
}

// Fix external links
function fixExternalLinks() {
    console.log('Fixing external links...');
    const externalLinks = document.querySelectorAll('a[href^="http"], a[href^="mailto:"], a[href^="tel:"]');
    console.log('Found external links:', externalLinks.length);
    
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const href = this.getAttribute('href');
            console.log('External link clicked:', href);
            
            if (href.startsWith('mailto:') || href.startsWith('tel:')) {
                window.location.href = href;
            } else if (href.startsWith('http')) {
                window.open(href, '_blank', 'noopener,noreferrer');
            }
        });
    });
}

// Add enhanced styles dynamically
const styles = document.createElement('style');
styles.textContent = `
    /* Navigation styles */
    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98) !important;
        box-shadow: 0 2px 30px rgba(0, 123, 255, 0.15) !important;
    }
    
    .nav-link.active {
        color: #007bff !important;
        font-weight: 600;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    /* Mobile menu visibility */
    @media (max-width: 768px) {
        .nav-toggle {
            display: block !important;
        }
        
        .nav-menu {
            position: fixed !important;
            left: -100% !important;
            top: 70px !important;
            flex-direction: column !important;
            background-color: rgba(255, 255, 255, 0.95) !important;
            width: 100% !important;
            text-align: center !important;
            transition: left 0.3s ease !important;
            padding: 24px 0 !important;
            backdrop-filter: blur(10px) !important;
            box-shadow: 0 5px 20px rgba(0, 123, 255, 0.1) !important;
            z-index: 999 !important;
        }

        .nav-menu.active {
            left: 0 !important;
        }
    }
    
    /* Animation styles */
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .slide-in-left {
        opacity: 0;
        transform: translateX(-50px);
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .slide-in-left.visible {
        opacity: 1;
        transform: translateX(0);
    }
    
    .slide-in-right {
        opacity: 0;
        transform: translateX(50px);
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .slide-in-right.visible {
        opacity: 1;
        transform: translateX(0);
    }
    
    /* Profile image fallback */
    .profile-image {
        position: relative;
    }
    
    .profile-image:not(.loaded)::after {
        content: '\\f007';
        font-family: 'Font Awesome 6 Free';
        font-weight: 900;
        color: white;
        font-size: 120px;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 2;
    }
    
    .profile-image.loaded .profile-img {
        display: block !important;
    }
    
    /* Contact method enhancements */
    .contact-method {
        cursor: pointer;
        position: relative;
        overflow: hidden;
    }
    
    .contact-method::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(0, 123, 255, 0.1), transparent);
        transition: left 0.5s;
    }
    
    .contact-method:hover::before {
        left: 100%;
    }

    /* Ensure buttons are clickable */
    .btn, .nav-link, .contact-method {
        position: relative;
        z-index: 1;
        pointer-events: auto;
    }
    
    /* Debug styles for mobile */
    @media (max-width: 768px) {
        .nav-toggle {
            color: #007bff;
            font-size: 20px;
            cursor: pointer;
            z-index: 1001;
            position: relative;
        }
    }
`;

document.head.appendChild(styles);

console.log('Portfolio JavaScript fully loaded and initialized');