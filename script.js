// ============================================
// JavaScript for Dance Academy Website
// ============================================

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    try {
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const headerNav = document.querySelector('.header-nav');
        
        if (mobileMenuToggle && headerNav) {
            mobileMenuToggle.addEventListener('click', function() {
                headerNav.classList.toggle('active');
                mobileMenuToggle.classList.toggle('active');
            });
        }
    } catch (error) {
        console.error('Error initializing mobile menu:', error);
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.header-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768 && headerNav && mobileMenuToggle) {
                headerNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768) {
            const headerNav = document.querySelector('.header-nav');
            const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            if (headerNav && mobileMenuToggle) {
                if (!event.target.closest('.header-nav') && !event.target.closest('.mobile-menu-toggle')) {
                    headerNav.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        }
    });
});

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#dc3545';
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            }, { once: true });
        }
    });
    
    // Password confirmation validation for signup form
    const password = form.querySelector('#password');
    const confirmPassword = form.querySelector('#confirmPassword');
    
    if (password && confirmPassword) {
        if (password.value !== confirmPassword.value) {
            isValid = false;
            confirmPassword.style.borderColor = '#dc3545';
            confirmPassword.setCustomValidity('Passwords do not match');
        } else {
            confirmPassword.setCustomValidity('');
        }
    }
    
    return isValid;
}

// Form Submission Handling
document.addEventListener('DOMContentLoaded', function() {
    try {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm(form)) {
                    // Show success message
                    const submitButton = form.querySelector('button[type="submit"]');
                    if (submitButton) {
                        const originalText = submitButton.textContent;
                        submitButton.textContent = 'Processing...';
                        submitButton.disabled = true;
                        
                        // Simulate form submission (replace with actual API call)
                        setTimeout(() => {
                            alert('Thank you! Your form has been submitted successfully. We will get back to you soon.');
                            form.reset();
                            submitButton.textContent = originalText;
                            submitButton.disabled = false;
                        }, 1000);
                    }
                } else {
                    alert('Please fill in all required fields correctly.');
                }
            });
        });
    } catch (error) {
        console.error('Error handling form submission:', error);
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add Animation on Scroll (Simple fade-in effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.testimonial-card, .video-wrapper, .creator-card, .gallery-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Input Focus Effects
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            if (this.value.trim()) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
    });
});

// Handle Window Resize
window.addEventListener('resize', function() {
    const headerNav = document.querySelector('.header-nav');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (window.innerWidth > 768) {
        if (headerNav) headerNav.classList.remove('active');
        if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
    }
});

// Add loading state for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Handle YouTube video loading errors
document.addEventListener('DOMContentLoaded', function() {
    const videoWrappers = document.querySelectorAll('.video-wrapper');
    
    videoWrappers.forEach(wrapper => {
        const iframe = wrapper.querySelector('iframe');
        const fallback = wrapper.querySelector('.video-fallback');
        
        if (!iframe || !fallback) return;
        
        let hasLoaded = false;
        let loadTimeout;
        
        // Function to show fallback
        const showFallback = () => {
            if (!hasLoaded) {
                fallback.classList.add('show');
                iframe.style.display = 'none';
            }
        };
        
        // Set timeout to check if video loads (15 seconds)
        loadTimeout = setTimeout(() => {
            if (!hasLoaded) {
                showFallback();
            }
        }, 15000);
        
        // If iframe loads successfully
        iframe.addEventListener('load', function() {
            hasLoaded = true;
            clearTimeout(loadTimeout);
            // Verify the iframe actually has content by checking after a short delay
            setTimeout(() => {
                try {
                    // Try to access iframe content (may fail due to CORS, but that's okay)
                    if (iframe.contentWindow && iframe.contentWindow.document) {
                        // Iframe loaded successfully
                        fallback.classList.remove('show');
                        iframe.style.display = 'block';
                    }
                } catch (e) {
                    // CORS error is expected, but iframe is likely loaded
                    // This is normal for YouTube embeds
                    hasLoaded = true;
                }
            }, 1000);
        });
        
        // Handle iframe errors (though YouTube iframes rarely fire this)
        iframe.addEventListener('error', function() {
            clearTimeout(loadTimeout);
            showFallback();
        });
        
        // Check if iframe src is empty or invalid
        if (!iframe.src || iframe.src === '' || !iframe.src.includes('youtube')) {
            showFallback();
        }
    });
});

