function toggleMusic() {
    const music = document.getElementById('bg-music');
    const icon = document.querySelector('.music-toggle i');

    if (music.paused) {
        music.play();
        icon.classList.remove('fa-music');
        icon.classList.add('fa-pause');
    } else {
        music.pause();
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-music');
    }
}

document.addEventListener('DOMContentLoaded', () => {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Added .timeline-item to observed elements
    const animatedElements = document.querySelectorAll('.letter-content, .moment-card, .promise-item, .chai-card, .title-main, .subtitle, .timeline-item');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Floating Hearts Generator
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = ['❤️', '💖', '💘', '💝', '💕'][Math.floor(Math.random() * 5)];
        heart.classList.add('floating-heart');

        const startLeft = Math.random() * 100;
        const duration = 10 + Math.random() * 15;
        const size = 15 + Math.random() * 25;

        heart.style.left = startLeft + 'vw';
        heart.style.animationDuration = duration + 's';
        heart.style.fontSize = size + 'px';

        document.querySelector('.bg-hearts').appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Spawn hearts every 800ms
    setInterval(createHeart, 800);

    // Surprise Trigger
    window.triggerSurprise = function () {
        const btn = document.querySelector('.surprise-btn');
        btn.innerHTML = "I Love You! ❤️";
        btn.style.background = "#c9184a";

        // Burst 50 hearts
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = ['❤️', '💖', '💘', '💝', '💕', '🌹'][Math.floor(Math.random() * 6)];
                heart.classList.add('floating-heart');

                const startLeft = 40 + Math.random() * 20; // Near center
                const duration = 2 + Math.random() * 3;

                heart.style.left = startLeft + 'vw';
                heart.style.bottom = '50vh'; // Middle of screen
                heart.style.fontSize = (20 + Math.random() * 30) + 'px';
                heart.style.transition = 'all ' + duration + 's ease-out';

                document.querySelector('.bg-hearts').appendChild(heart);

                // Explode outwards
                setTimeout(() => {
                    heart.style.transform = `translate(${(Math.random() - 0.5) * 100}vw, ${(Math.random() - 0.5) * 100}vh) scale(2)`;
                    heart.style.opacity = '0';
                }, 10);

                setTimeout(() => heart.remove(), duration * 1000);
            }, i * 50);
        }

        // Play music if paused
        const music = document.getElementById('bg-music');
        if (music.paused) toggleMusic();
    };
});
