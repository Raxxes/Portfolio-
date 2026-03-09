// Typing Animation Logic
const typingTextElement = document.querySelector('.typing-text');
const phrases = [
    "Frontend Developer",
    "IT Student",
    "Future Software Engineer"
];

let currentPhraseIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;
let deletingSpeed = 50;
let pauseBetweenPhrases = 2000;

function typeEffect() {
    const currentPhrase = phrases[currentPhraseIndex];

    if (isDeleting) {
        typingTextElement.textContent = currentPhrase.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        typingTextElement.textContent = currentPhrase.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && currentCharIndex === currentPhrase.length) {
        speed = pauseBetweenPhrases;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        speed = 500; // brief pause before typing next phrasing
    }

    setTimeout(typeEffect, speed);
}

// Start the typing animation
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1000);
});

// Mobile Hamburger Menu Logic
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking on a link
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar background on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Progress Bar Animation on Scroll using Intersection Observer
const progressBars = document.querySelectorAll('.progress');
const skillsSection = document.querySelector('#skills');

const progressObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate each progress bar wrapper
            progressBars.forEach(bar => {
                const targetWidth = bar.getAttribute('data-width');
                bar.style.width = targetWidth;
            });
            // Stop observing once animated
            observer.disconnect();
        }
    });
}, { threshold: 0.3 }); // Trigger when 30% of skills section is visible

if (skillsSection) {
    progressObserver.observe(skillsSection);
}

// Active Nav Link highlighting on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    // AOS Initialize
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            offset: 100,
            once: true, // Whether animation should happen only once while scrolling down
            mirror: false // Whether elements should animate out while scrolling past them
        });
    }
});

// EmailJS Form Submission
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnIcon = document.getElementById('btn-icon');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        // Change button state to loading
        const originalText = btnText.innerText;
        btnText.innerText = 'Sending...';
        btnIcon.className = 'fas fa-spinner fa-spin';
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';

        // NOTE: Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS IDs
        const serviceID = 'service_6x1mgqi';
        const templateID = 'template_9rsnwoo';

        // Send the form using EmailJS
        // We pass 'this' which refers to the form element
        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                // Success
                btnText.innerText = 'Sent Successfully!';
                btnIcon.className = 'fas fa-check-circle';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                contactForm.reset(); // Clear the form

                // Reset button after 3 seconds
                setTimeout(() => {
                    btnText.innerText = originalText;
                    btnIcon.className = 'fas fa-paper-plane';
                    submitBtn.style.background = ''; // Revert to default CSS
                    submitBtn.style.opacity = '1';
                    submitBtn.style.pointerEvents = 'auto';
                }, 3000);
            }, (error) => {
                // Error
                console.error('EmailJS Error:', error);
                btnText.innerText = 'Failed to Send';
                btnIcon.className = 'fas fa-times-circle';
                submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #b91c1c)';

                // Reset button after 3 seconds
                setTimeout(() => {
                    btnText.innerText = originalText;
                    btnIcon.className = 'fas fa-paper-plane';
                    submitBtn.style.background = '';
                    submitBtn.style.opacity = '1';
                    submitBtn.style.pointerEvents = 'auto';
                }, 3000);
            });
    });
}
