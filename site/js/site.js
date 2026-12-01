(() => {
    'use strict';

    const projectCategory = new URLSearchParams(window.location.search).get('category');
    if (window.location.pathname === '/projects/' || window.location.pathname === '/projects') {
        const allProjectsLink = Array.from(document.querySelectorAll('a[href="/projects/"]'))
            .find((link) => link.textContent.trim() === 'All');
        const categoryLinks = document.querySelectorAll('a[href*="/projects/?category="]');

        if (allProjectsLink) {
            allProjectsLink.classList.toggle('btn-orange', !projectCategory);
            allProjectsLink.classList.toggle('btn-outline-navy', Boolean(projectCategory));
        }

        categoryLinks.forEach((link) => {
            const category = new URL(link.href).searchParams.get('category');
            const selected = category?.toLowerCase() === projectCategory?.toLowerCase();
            link.classList.toggle('btn-orange', selected);
            link.classList.toggle('btn-outline-navy', !selected);
        });
    }

    if (projectCategory) {
        document.querySelectorAll('.project-card').forEach((card) => {
            const category = card.querySelector('.badge-category')?.textContent.trim();
            const project = card.closest('.col-md-4');
            if (project) {
                project.hidden = category?.toLowerCase() !== projectCategory.toLowerCase();
            }
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (!contactForm) {
        return;
    }

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const values = new FormData(contactForm);
        const subject = `Consultation request: ${values.get('ServiceInterest')}`;
        const body = [
            `Name: ${values.get('FullName')}`,
            `Email: ${values.get('Email')}`,
            `Phone: ${values.get('Phone') || 'Not provided'}`,
            `Service: ${values.get('ServiceInterest')}`,
            '',
            'Message:',
            values.get('Message')
        ].join('\n');

        document.getElementById('contactFormStatus').textContent =
            'Your email app should open with the request. If it does not, email abujaltrainingandresearch@gmail.com directly.';
        window.location.href = `mailto:abujaltrainingandresearch@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
})();
