document.addEventListener('DOMContentLoaded', function() {
    initializePage(false);
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!name || !validEmail || !message) {
            displayMessage('contactMessageContainer', 'Please complete all required fields with a valid email address.', 'error');
            return;
        }
        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push({ name: name, email: email, subject: document.getElementById('contactSubject').value, message: message, sentAt: new Date().toISOString() });
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        form.reset();
        displayMessage('contactMessageContainer', 'Message received — we’ll be in touch soon.', 'success');
    });
});
