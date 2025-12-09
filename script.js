// Modal Functions
function openAuditModal() {
    document.getElementById('auditModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuditModal() {
    document.getElementById('auditModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on background click
document.getElementById('auditModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeAuditModal();
    }
});

// Show sticky CTA after scrolling
window.addEventListener('scroll', function() {
    const stickyCta = document.querySelector('.sticky-cta');
    if (window.scrollY > 500) {
        stickyCta.classList.add('show');
    } else {
        stickyCta.classList.remove('show');
    }
});

// Form submission handlers
function handleAuditFormSubmit(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById('auditName').value,
        email: document.getElementById('auditEmail').value,
        website: document.getElementById('auditWebsite').value,
        timestamp: new Date().toLocaleString()
    };
    
    // Log the data (in production, send to backend)
    console.log('Audit Form Submitted:', formData);
    alert('Thank you! We\'ll send you a comprehensive audit report to ' + formData.email + ' within 24 hours.');
    
    closeAuditModal();
    e.target.reset();
}

function handleFormSubmit(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString()
    };
    
    // Log the data (in production, send to backend)
    console.log('Contact Form Submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you shortly.');
    
    e.target.reset();
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card, .pricing-card').forEach(el => {
    observer.observe(el);
});
