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
    window.triggerSurprise = function (el) {
        const btn = el || document.querySelector('.hero .surprise-btn');
        if (btn) {
            btn.innerHTML = "I Love You! ❤️";
            btn.style.background = "#c9184a";
        }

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

    // Mobile Hamburger Menu
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        };
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
        // Close after tapping a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        // Close when tapping outside the menu
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('open') &&
                !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // Live "Time Together" Counter (since 1 July 2025)
    const startDate = new Date('2025-07-01T00:00:00');
    const daysEl = document.getElementById('cnt-days');
    if (daysEl) {
        const pad = (n) => String(n).padStart(2, '0');
        const updateCounter = () => {
            let diff = Math.floor((Date.now() - startDate.getTime()) / 1000);
            if (diff < 0) diff = 0;
            daysEl.textContent = Math.floor(diff / 86400);
            document.getElementById('cnt-hours').textContent = pad(Math.floor((diff % 86400) / 3600));
            document.getElementById('cnt-mins').textContent = pad(Math.floor((diff % 3600) / 60));
            document.getElementById('cnt-secs').textContent = pad(diff % 60);
        };
        updateCounter();
        setInterval(updateCounter, 1000);
    }

});

// === Global Functions ===

// Login Gate Logic
function initGate() {
    document.body.style.overflow = 'hidden'; // Freeze scrolling initially
    // Hide all main content
    const mainContent = document.querySelectorAll('header, section, .her-gallery, .live-meet, .love-letter, .chai-feature, .moments, .timeline, .code-love, .promise, .closing, .voice-note');
    mainContent.forEach(el => {
        el.style.visibility = 'hidden';
        el.style.pointerEvents = 'none';
    });
}

function checkPassword() {
    const input = document.getElementById('gate-pass').value.toLowerCase();
    const error = document.getElementById('gate-error');
    if(input.includes('maitri') || input === '11.11' || input.includes('gunu') || input === '1402') {
        document.getElementById('gate-screen').classList.add('hidden');
        document.body.style.overflow = 'auto'; // allow scrolling
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            document.body.style.cursor = 'none'; // Re-enable custom cursor on desktop
        }
        
        // Show all main content
        const mainContent = document.querySelectorAll('header, section, .her-gallery, .live-meet, .love-letter, .chai-feature, .moments, .timeline, .code-love, .promise, .closing, .voice-note');
        mainContent.forEach(el => {
            el.style.visibility = 'visible';
            el.style.pointerEvents = 'auto';
        });
    } else {
        error.style.display = 'block';
        setTimeout(() => {
            error.style.display = 'none';
        }, 3000);
    }
}

// Initialize gate on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGate);
} else {
    initGate();
}

// Custom Cursor Logic (desktop / precise-pointer only)
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (finePointer) {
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
}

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
