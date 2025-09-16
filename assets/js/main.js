document.addEventListener('DOMContentLoaded', function() {
    // Header Slideshow
    const header = document.querySelector('.header');
    const box = header.querySelector('.box-text');
    
    // Create slideshow container
    const slideshow = document.createElement('div');
    slideshow.className = 'header-slideshow';
    header.insertBefore(slideshow, header.firstChild);
    
    // Slideshow data
    const slides = [
        {
            image: 'url(./images/header.jpg)',
            intro: "Hello there !",
            title: "I'm Willson Gitau",
            text: "I am professional photographer based in Nairobi, creating dreamscapes with black, white and shades in-between."
        },
        {
            image: 'url(./images/header-4.jpg)',
            intro: "What is my aim ?",
            title: "Capturing Moments",
            text: "Specializing in wedding, portrait, and commercial photography with over 15 years of experience."
        },
        {
            image: 'url(./images/header-3.jpg)',
            intro: "Hello there !",
            title: "Art Through Lens",
            text: "Creating timeless images that tell your unique story with passion and creativity."
        }
    ];
    
    // Create slide elements
    slides.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.className = `header-slide ${index === 0 ? 'active' : ''}`;
        slideElement.style.backgroundImage = slide.image;
        slideshow.appendChild(slideElement);
    });
    
    const slideElements = document.querySelectorAll('.header-slide');
    let currentIndex = 0;
    
    function changeSlide() {
        // Fade out current slide and text
        slideElements[currentIndex].classList.remove('active');
        box.style.opacity = '0';
        
        setTimeout(() => {
            // Update index
            currentIndex = (currentIndex + 1) % slides.length;
            
            // Change background image
            slideElements[currentIndex].classList.add('active');
            
            // Change text content
            box.querySelector('h4').textContent = slides[currentIndex].intro;
            box.querySelector('h1').textContent = slides[currentIndex].title;
            box.querySelector('p').textContent = slides[currentIndex].text;
            
            // Fade in new text
            box.style.opacity = '1';
        }, 3500);
    }
    
    // Initialize slideshow
    let slideshowInterval = setInterval(changeSlide, 8000);
    
    // Pause slideshow on hover
    header.addEventListener('mouseenter', () => {
        clearInterval(slideshowInterval);
    });
    
    header.addEventListener('mouseleave', () => {
        slideshowInterval = setInterval(changeSlide, 8000);
    });

    
    // Form Functionality
    const howHearSelect = document.querySelector('#how-hear');
    const otherHearInput = document.querySelector('#other-hear-wrapper');
    const roleSelect = document.querySelector('#role');
    const otherRoleInput = document.querySelector('#other-role-wrapper');
    
    // Show/hide "other" input based on selection
    howHearSelect.addEventListener('change', function() {
        otherHearInput.style.display = this.value === 'other' ? 'block' : 'none';
    });
    
    roleSelect.addEventListener('change', function() {
        otherRoleInput.style.display = this.value === 'other' ? 'block' : 'none';
    });
    
    // Initialize flatpickr for date input
flatpickr("#event-date", {
    dateFormat: "d F, Y", // Format: day (number), month (full name), year (number)
    minDate: "today",
    inline: true, // Makes calendar always visible
    static: true, // Positions calendar below input
    theme: "dark",
    onChange: function(selectedDates, dateStr, instance) {
        // You can add additional formatting here if needed
    }
})
    
    // Currency formatting
    const budgetInput = document.querySelector('#budget');
    budgetInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
    });
    
    // Country code selection
    const countryCodeSelect = document.querySelector('#country-code');
    const phoneInput = document.querySelector('#phone');
    
    countryCodeSelect.addEventListener('change', function() {
        phoneInput.value = this.value;
    });
    const countryOptions = [
    { code: "N/A", name: "Select Code", flag: "" },
    { code: "+254", name: "Kenya", flag: "🇰🇪" },
    { code: "+256", name: "Uganda", flag: "🇺🇬" },
    { code: "+251", name: "Ethopia", flag: "ETH" },
    { code: "+255", name: "Tanzania", flag: "🇹🇿" },
    { code: "+250", name: "Rwanda", flag: "🇷🇼" },
    { code: "+257", name: "Burundi", flag: "🇧🇮" },
    { code: "+211", name: "South Sudan", flag: "🇸🇸" }
];

const countrySelect = document.querySelector('#country-code');
countrySelect.innerHTML = countryOptions.map(option => 
    `<option value="${option.code}">${option.flag} ${option.name}</option>`
).join('');

    
    // Textarea auto-resize
    const specialNotes = document.querySelector('#special-notes');
    specialNotes.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
});

// Add this to your existing main.js
document.addEventListener('DOMContentLoaded', function() {
    // Contact form interactions
    const contactForm = document.querySelector('.contact form');
    
    if (contactForm) {
        // Add focus classes to inputs
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentNode.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (this.value === '') {
                    this.parentNode.classList.remove('focused');
                }
            });
            
            // Add filled class if input has value
            if (input.value !== '') {
                input.parentNode.classList.add('focused');
            }
        });
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('.btn-send');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                setTimeout(() => {
                    submitBtn.textContent = 'Contact us';
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 2000);
            }, 1500);
        });
    }
});