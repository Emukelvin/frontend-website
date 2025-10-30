// ============================================
// TradingHub - Main JavaScript
// Handles interactivity and user interactions
// ============================================

/**
 * Smooth scrolling for navigation links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just '#' or used for tabs
        if (href === '#' || this.hasAttribute('data-bs-toggle')) {
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active nav link
            updateActiveNavLink(this);
        }
    });
});

/**
 * Update active navigation link
 */
function updateActiveNavLink(clickedLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    clickedLink.classList.add('active');
}

/**
 * Highlight active section on scroll
 */
let lastScrollPosition = 0;
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    lastScrollPosition = scrollPosition;
});

/**
 * Navbar background change on scroll
 */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
    }
});

/**
 * Chart timeframe button handlers
 */
document.addEventListener('DOMContentLoaded', function() {
    const timeframeButtons = document.querySelectorAll('.chart-controls .btn');
    
    timeframeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons in the same group
            const parentControls = this.closest('.chart-controls');
            parentControls.querySelectorAll('.btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get timeframe value
            const timeframe = this.getAttribute('data-timeframe');
            
            // TODO: Implement chart update based on timeframe
            console.log(`Timeframe changed to: ${timeframe}`);
            
            // Placeholder for future implementation
            // updateChartTimeframe(timeframe);
        });
    });
});

/**
 * Market tab change handler
 */
document.addEventListener('DOMContentLoaded', function() {
    const marketTabs = document.querySelectorAll('#marketTabs button');
    
    marketTabs.forEach(tab => {
        tab.addEventListener('shown.bs.tab', function(event) {
            const targetId = event.target.getAttribute('data-bs-target');
            console.log(`Market tab changed to: ${targetId}`);
            
            // TODO: Load or refresh data for the selected market
            // This could trigger API calls to fetch fresh data
        });
    });
});

/**
 * Simulate real-time price updates for market stats
 * TODO: Replace with actual WebSocket or API polling
 */
function updateMarketStats() {
    const statItems = document.querySelectorAll('.stat-item span:last-child');
    
    statItems.forEach(item => {
        // Skip if it doesn't contain a price
        if (!item.textContent.includes('.') && !item.textContent.includes('$')) {
            return;
        }
        
        // Simulate small price change (for demonstration only)
        // In production, this would come from real API data
        if (Math.random() > 0.5) {
            // Small chance to update the display
            const hasIcon = item.querySelector('i');
            if (hasIcon) {
                // Randomly change the trend
                if (Math.random() > 0.5) {
                    item.classList.remove('text-danger');
                    item.classList.add('text-success');
                    hasIcon.classList.remove('fa-arrow-down');
                    hasIcon.classList.add('fa-arrow-up');
                } else {
                    item.classList.remove('text-success');
                    item.classList.add('text-danger');
                    hasIcon.classList.remove('fa-arrow-up');
                    hasIcon.classList.add('fa-arrow-down');
                }
            }
        }
    });
}

// Update market stats every 5 seconds (for demonstration)
// TODO: Replace with real-time data updates
// setInterval(updateMarketStats, 5000);

/**
 * Button click animations and interactions
 */
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

/**
 * Form validation (placeholder for future contact/signup forms)
 */
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('is-invalid');
        } else {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
        }
    });
    
    return isValid;
}

/**
 * Lazy loading for images (when added in the future)
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    // Observe all images with lazy class
    document.addEventListener('DOMContentLoaded', function() {
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => imageObserver.observe(img));
    });
}

/**
 * Mobile menu auto-close after clicking a link
 */
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
});

/**
 * Animate elements on scroll
 */
function animateOnScroll() {
    const elements = document.querySelectorAll('.signal-card, .education-card, .feature-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => observer.observe(el));
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', animateOnScroll);

/**
 * Performance monitoring (optional, for development)
 */
if (window.performance && console.table) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        const connectTime = perfData.responseEnd - perfData.requestStart;
        const renderTime = perfData.domComplete - perfData.domLoading;
        
        console.log('Page Performance Metrics:');
        console.table({
            'Page Load Time': `${pageLoadTime}ms`,
            'Server Response Time': `${connectTime}ms`,
            'DOM Render Time': `${renderTime}ms`
        });
    });
}

/**
 * Console welcome message
 */
console.log('%c Welcome to TradingHub! ', 'background: #2962ff; color: white; font-size: 16px; padding: 10px;');
console.log('%c Professional Trading Platform ', 'color: #787b86; font-size: 12px;');

// ============================================
// Future Enhancement Placeholders
// ============================================

/**
 * TODO: Implement user authentication
 * - Login/Register functionality
 * - Session management
 * - Protected routes
 * - User preferences storage
 */

/**
 * TODO: Add notifications system
 * - Price alerts
 * - Signal notifications
 * - News updates
 * - Toast notifications
 */

/**
 * TODO: Implement watchlist feature
 * - Add/remove instruments to watchlist
 * - Local storage or database sync
 * - Quick access to favorite markets
 */

/**
 * TODO: Add market search functionality
 * - Search for stocks, forex pairs, crypto
 * - Autocomplete suggestions
 * - Recent searches
 */

/**
 * TODO: Implement theme toggle
 * - Light/Dark mode switch
 * - User preference storage
 * - Smooth theme transitions
 */

/**
 * TODO: Add advanced filters
 * - Filter markets by performance
 * - Sort by volume, change, etc.
 * - Custom filters and screeners
 */

/**
 * TODO: Integrate real-time news feed
 * - Financial news API
 * - Market-specific news
 * - Breaking news alerts
 */

/**
 * TODO: Add portfolio tracking
 * - Track holdings
 * - P&L calculations
 * - Performance analytics
 */

/**
 * TODO: Implement social features
 * - Share signals and analysis
 * - Community discussions
 * - Following other traders
 */

/**
 * TODO: Add educational content
 * - Video tutorials
 * - Trading courses
 * - Interactive lessons
 * - Progress tracking
 */
