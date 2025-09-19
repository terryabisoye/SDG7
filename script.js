// Toggle menu on small screens
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Animation on scroll
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0,
  rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});


// Contact form validation
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    // Clear previous errors
    const errorMessages = contactForm.querySelectorAll('.error-message');
    errorMessages.forEach(msg => (msg.textContent = ''));

    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => input.classList.remove('error'));

    let isValid = true;

    // Validate Name
    const name = contactForm['contact-name'];
    if (!name.value.trim()) {
      showError(name, 'Name is required.');
      isValid = false;
    } else if (name.value.trim().length < 2) {
      showError(name, 'Name must be at least 2 characters.');
      isValid = false;
    }

    // Validate Email
    const email = contactForm['contact-email'];
    if (!email.value.trim()) {
      showError(email, 'Email is required.');
      isValid = false;
    } else if (!validateEmail(email.value.trim())) {
      showError(email, 'Please enter a valid email.');
      isValid = false;
    }

    // Validate Message
    const message = contactForm['contact-message'];
    if (!message.value.trim()) {
      showError(message, 'Message is required.');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, 'Message must be at least 10 characters.');
      isValid = false;
    }

    if (isValid) {
      contactForm.style.display = 'none';
      contactSuccess.style.display = 'block';
    }
  });
}
