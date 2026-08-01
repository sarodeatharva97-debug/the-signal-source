// Mobile hamburger nav toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });
}

// Scroll-triggered fade-in animation
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

fadeEls.forEach(el => observer.observe(el));

// Contact form -> pre-filled WhatsApp message (no backend needed)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();

        if (!name || !phone) {
            formStatus.textContent = 'Please fill in your name and phone number.';
            formStatus.style.color = '#f87171';
            formStatus.classList.add('show');
            return;
        }

        const whatsappNumber = '7710864145'; // country code + number, no plus/spaces
        const text = `Hello, I'm ${name} (${phone}).%0AService needed: ${service}%0AMessage: ${message || 'N/A'}`;
        const url = `https://wa.me/${whatsappNumber}?text=${text}`;

        formStatus.textContent = 'Opening WhatsApp to send your request...';
        formStatus.style.color = '#4ade80';
        formStatus.classList.add('show');

        window.open(url, '_blank');
        contactForm.reset();
    });
}
