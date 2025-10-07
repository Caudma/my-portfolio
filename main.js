document.addEventListener('DOMContentLoaded', function() {
    // Typing animation for the name
    new Typed('#typed-name', {
        strings: ['CARLOS UDINA MARTIN'],
        typeSpeed: 100,
        backSpeed: 50,
        loop: false,
        showCursor: true,
        cursorChar: '_',
    });

    // Avatar interaction
    const pupils = document.querySelectorAll('.pupil');
    document.addEventListener('mousemove', (e) => {
        pupils.forEach(pupil => {
            const rect = pupil.parentElement.getBoundingClientRect();
            const eyeX = rect.left + rect.width / 2;
            const eyeY = rect.top + rect.height / 2;
            const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
            const pupilX = Math.cos(angle) * 6; // 6 is half of the pupil's travel distance
            const pupilY = Math.sin(angle) * 6;
            pupil.style.transform = `translate(-50%, -50%) translate(${pupilX}px, ${pupilY}px)`;
        });
    });

    // Tab navigation
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const tab = link.dataset.tab;

            tabLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            tabContents.forEach(content => {
                if (content.id === tab) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });
});
