// =========================
// Floating Particle Background
// =========================
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const particleCount = 120;
const particles = [];

for (let i = 0; i < particleCount; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        // Move particle
        p.x += p.dx;
        p.y += p.dy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 188, 212, 0.7)";
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();


// =========================
// Header Scroll & Transparency
// =========================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const homeHeight = document.getElementById("home").offsetHeight;

    if (window.scrollY < homeHeight - 100) {
        header.classList.add("transparent");
    } else {
        header.classList.remove("transparent");
    }
});

// Set initial state when page loads
header.classList.add("transparent");

// =========================
// Scroll Spy for Navigation
// =========================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130; // adjust for header height
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    // Sticky Header Scroll Effect
    if (window.scrollY > 50) {
        header.style.background = 'rgba(30, 30, 30, 0.95)';
    } else {
        header.style.background = 'transparent';
    }
});
