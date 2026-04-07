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

    AOS.init({ duration: 1000, once: true });

    // Added .timeline-item to observed elements
    const animatedElements = document.querySelectorAll('.letter-content, .promise-item, .title-main, .subtitle');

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

    // Lightbox for images
    const images = document.querySelectorAll('.meet-card img, .gallery-item img');
    images.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            const lightbox = document.createElement('div');
            lightbox.id = 'lightbox';
            lightbox.style.position = 'fixed';
            lightbox.style.top = '0';
            lightbox.style.left = '0';
            lightbox.style.width = '100vw';
            lightbox.style.height = '100vh';
            lightbox.style.backgroundColor = 'rgba(0,0,0,0.9)';
            lightbox.style.zIndex = '30000';
            lightbox.style.display = 'flex';
            lightbox.style.justifyContent = 'center';
            lightbox.style.alignItems = 'center';
            lightbox.style.cursor = 'zoom-out';
            
            const lbImg = document.createElement('img');
            lbImg.src = img.src;
            lbImg.style.maxWidth = '90%';
            lbImg.style.maxHeight = '90%';
            lbImg.style.borderRadius = '10px';
            lbImg.style.boxShadow = '0 0 30px rgba(255,255,255,0.2)';
            
            lightbox.appendChild(lbImg);
            document.body.appendChild(lightbox);
            
            lightbox.addEventListener('click', () => {
                lightbox.remove();
            });
        });
    });

});

// === Global Functions ===

// Login Gate Logic
document.body.style.overflow = 'hidden'; // Freeze scrolling initially
function checkPassword() {
    const input = document.getElementById('gate-pass').value.toLowerCase();
    const error = document.getElementById('gate-error');
    if(input.includes('maitri') || input === '11.11' || input.includes('gunu') || input === '1402') {
        document.getElementById('gate-screen').classList.add('hidden');
        document.body.style.overflow = 'auto'; // allow scrolling
    } else {
        error.style.display = 'block';
    }
}

// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', function(e) {
    const posX = e.clientX;
    const posY = e.clientY;
    
    if(cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }
    
    if(cursorOutline) {
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// Scroll Event Logic (Navbar, Progress Bar, Back to Top)
window.addEventListener('scroll', function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    
    const myBar = document.getElementById("myBar");
    if(myBar) myBar.style.width = scrolled + "%";

    const navbar = document.getElementById('navbar');
    if(navbar) {
        if(winScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    const backBtn = document.getElementById('backTopBtn');
    if(backBtn) {
        if (winScroll > 300) {
            backBtn.classList.add('show');
        } else {
            backBtn.classList.remove('show');
        }
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Send Message Simulation
function sendMessage() {
    const btn = document.querySelector('.send-btn');
    const msg = document.getElementById('msg-success');
    btn.innerHTML = "<i class='fas fa-spinner fa-spin'></i> Sending...";
    setTimeout(() => {
        btn.innerHTML = "Send to Ganesh ❤️";
        document.getElementById('msg-subject').value = '';
        document.getElementById('msg-body').value = '';
        msg.style.display = 'block';
        setTimeout(() => msg.style.display = 'none', 3000);
    }, 1500);
}
