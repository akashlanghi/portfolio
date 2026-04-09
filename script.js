// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Intro screen functionality
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    
    if (introScreen && mainContent) {
        // Check if intro has already been shown in this session
        const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
        
        if (!hasSeenIntro) {
            // Show intro screen for 2.5 seconds, then transition
            setTimeout(() => {
                introScreen.classList.add('fade-out');
                
                // Start showing main content with more dramatic overlap
                setTimeout(() => {
                    mainContent.classList.add('show');
                    sessionStorage.setItem('hasSeenIntro', 'true');
                }, 200); // Reduced to 200ms for more dramatic overlap
                
                // Remove intro screen completely after fade out
                setTimeout(() => {
                    introScreen.style.display = 'none';
                }, 2000);
            }, 2500);
        } else {
            // Skip intro if already seen
            introScreen.style.display = 'none';
            mainContent.classList.add('show');
        }
    }
    
    // Smooth scrolling for anchor links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Show/hide navigation bar on scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('show');
        } else {
            navbar.classList.remove('show');
        }
        
        lastScrollTop = scrollTop;
    });

    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Skills click functionality
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('click', function() {
            // Toggle selected state
            const isSelected = this.classList.contains('skill-selected');
            
            // Remove selected class from all skills
            skillCards.forEach(otherCard => {
                otherCard.classList.remove('skill-selected');
            });
            
            // Add selected class to clicked skill
            if (!isSelected) {
                this.classList.add('skill-selected');
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Observe skill cards and project cards with staggered animation
    document.querySelectorAll('.skill-card, .project-card, .stat').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Dynamic cursor effect (optional enhancement)
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect to interactive elements
    document.querySelectorAll('a, button, .skill-card, .project-card').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
});

// Add CSS for active navigation link and mobile menu
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: #3b82f6 !important;
        font-weight: 600;
    }
    
    .nav-menu {
        position: relative;
    }
    
    .custom-cursor {
        width: 20px;
        height: 20px;
        border: 2px solid #3b82f6;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        transform: translate(-50%, -50%);
    }
    
    .custom-cursor.hover {
        width: 40px;
        height: 40px;
        border-color: #2563eb;
        background: rgba(59, 130, 246, 0.1);
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
            box-shadow: 0 5px 20px rgba(59, 130, 246, 0.1);
            border-left: 1px solid rgba(59, 130, 246, 0.1);
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
        
        .nav-menu a {
            font-size: 1.2rem;
            color: #333333;
            padding: 1rem 2rem;
            border-radius: 8px;
            transition: all 0.3s ease;
        }
        
        .nav-menu a:hover {
            color: #3b82f6;
            background: rgba(59, 130, 246, 0.05);
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translateY(8px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translateY(-8px);
        }
        
        .custom-cursor {
            display: none;
        }
    }
`;
document.head.appendChild(style);

