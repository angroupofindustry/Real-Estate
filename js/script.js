document.addEventListener('DOMContentLoaded', function() {
    // Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentIndex = 0;
    
    // Create dots
    testimonials.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToTestimonial(index);
        });
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.slider-dot');
    
    function goToTestimonial(index) {
        testimonials[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        testimonials[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }
    
    document.querySelector('.slider-next').addEventListener('click', () => {
        let nextIndex = (currentIndex + 1) % testimonials.length;
        goToTestimonial(nextIndex);
    });
    
    document.querySelector('.slider-prev').addEventListener('click', () => {
        let prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        goToTestimonial(prevIndex);
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        let nextIndex = (currentIndex + 1) % testimonials.length;
        goToTestimonial(nextIndex);
    }, 8000);
    
    // Property Modal
    const modal = document.getElementById('propertyModal');
    const propertyButtons = document.querySelectorAll('.property-cta');
    const closeModal = document.querySelector('.close-modal');
    const propertyNameField = document.getElementById('propertyName');
    
    propertyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const propertyName = button.getAttribute('data-property');
            document.getElementById('modalTitle').textContent = propertyName + ' Details';
            propertyNameField.value = propertyName;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Google Ads conversion tracking for property interest
            gtag('event', 'conversion', {
                'send_to': 'AW-123456789/AbC-D_EFGHiJKlmNoPQRs',
                'value': 1.0,
                'currency': 'USD',
                'transaction_id': ''
            });
        });
    });
    
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Form Submissions
    const leadForm = document.getElementById('leadForm');
    const propertyForm = document.getElementById('propertyForm');
    
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm(this, 'Main Form Submission');
        });
    }
    
    if (propertyForm) {
        propertyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm(this, 'Property Details Request: ' + propertyNameField.value);
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    function submitForm(form, formName) {
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Here you would typically send the data to your server
        console.log('Form Submitted:', formName, data);
        
        // Show thank you message
        alert('Thank you for your submission. Our luxury property specialist will contact you shortly.');
        
        // Reset form
        form.reset();
        
        // Google Ads conversion tracking for lead form submission
        gtag('event', 'conversion', {
            'send_to': 'AW-123456789/AbC-D_EFGHiJKlmNoPQRs',
            'value': 1.0,
            'currency': 'USD',
            'transaction_id': ''
        });
        
        // Facebook Pixel tracking (if installed)
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Phone number click tracking
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            gtag('event', 'phone_click', {
                'event_category': 'Contact',
                'event_label': 'Phone Call'
            });
        });
    });
    
    // Animation on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.property-card, .benefit-item, .testimonial');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.property-card, .benefit-item, .testimonial');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
});