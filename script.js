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

function splitText(el) {
    const text = el.innerText;
    el.innerHTML = "";

    [...text].forEach((char, i) => {
        const span = document.createElement("span");
        span.className = "char";
        span.style.transitionDelay = `${i * 0.03}s`;
        span.innerHTML = char === " " ? "&nbsp;" : char;
        el.appendChild(span);
    });
}

document.querySelectorAll("[data-scroll-float]").forEach(el => {
    splitText(el);

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                el.classList.add("is-visible");
            } else {
                el.classList.remove("is-visible"); // 🔁 reset animation
            }
        },
        {
            threshold: 0.15
        }
    );
    observer.observe(el);
});

document.querySelectorAll("[data-blur-text]").forEach(el => {
    const animateBy = el.dataset.animateBy || "letters";
    const text = el.innerText.trim();

    el.innerHTML = ""; // Clear content safely

    // Split text into words or letters
    const segments = animateBy === "words" ? text.split(" ") : text.split("");

    segments.forEach((seg, i) => {
        const span = document.createElement("span");
        span.className = "segment";
        span.innerHTML = seg === " " ? "\u00A0" : seg;

        // Stagger for smooth sequential animation
        span.style.transitionDelay = `${i * 0.1}s`;

        el.appendChild(span);

        // Add space after word if needed
        if (animateBy === "words" && i < segments.length - 1) {
            el.appendChild(document.createTextNode("\u00A0"));
        }
    });

    // IntersectionObserver to trigger on scroll
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                el.classList.add("is-visible"); // Animate in
            } else {
                el.classList.remove("is-visible"); // Reset to allow looping
            }
        },
        { threshold: 0.1 }
    );

    observer.observe(el);
});

const carousel = document.querySelector(".circular-gallery");
const wrapper = document.querySelector(".gallery-wrapper");

// Duplicate for seamless loop
wrapper.innerHTML += wrapper.innerHTML;

let position = 0;      // current translateX
let speed = 0.5;       // smooth scroll speed
let isDragging = false;
let startX = 0;
let lastX = 0;

// Drag support
carousel.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX;
});

carousel.addEventListener("mouseup", () => {
    isDragging = false;
});

carousel.addEventListener("mouseleave", () => {
    isDragging = false;
});

carousel.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const delta = e.pageX - startX;
    position += delta;
    startX = e.pageX; // update start
});

// Auto-loop & render
function animate() {
    if (!isDragging) {
        position -= speed; // auto scroll left
    }

    // reset for infinite loop
    if (position <= -wrapper.scrollWidth / 2) {
        position = 0;
    }

    wrapper.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
}

animate();


document.querySelectorAll("[data-type-text]").forEach(el => {
    const fullText = el.innerText;
    const typingSpeed = parseInt(el.dataset.typingSpeed || 50);
    const loop = el.dataset.loop === "true";

    el.innerHTML = ""; // clear text
    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    cursor.textContent = "|";
    el.appendChild(cursor);

    let index = 0;

    function type() {
        el.textContent = fullText.slice(0, index);
        el.appendChild(cursor); // keep cursor at the end
        index++;

        if (index <= fullText.length) {
            setTimeout(type, typingSpeed);
        } else if (loop) {
            setTimeout(() => {
                index = 0;
                type();
            }, 2000); // pause before looping
        }
    }

    // Scroll-trigger: start typing when visible
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                type();
                observer.disconnect();
            }
        },
        { threshold: 0.1 }
    );

    observer.observe(el);
});


// Trip journal data
const tripJournals = {
    trip1: {
        img: "images/journal1.jpg",
        title: "UP",
        observations: "The UP Business Incubator for IT provides a supportive and innovative environment that helps early-stage tech startups develop their ideas into viable solutions. It demonstrates strong collaboration among students, mentors, and industry partners, allowing teams to gain practical skills and technical guidance.",
        learnings: "We learned about different existing and innovative systems, along with their pros and cons. We also discovered that behind every successful and innovative system or project, there are challenges encountered throughout the development journey."
    },
    trip2: {
        img: "images/journal2.jpg",
        title: "RivanIT",
        observations: "Observations content for RivanIT...",
        learnings: "Learnings content for RivanIT..."
    },
    trip3: {
        img: "images/journal3.jpg",
        title: "Dynata",
        observations: "Observations content for Dynata...",
        learnings: "Learnings content for Dynata..."
    },
    trip4: {
        img: "images/journal4.jpg",
        title: "Dynata",
        observations: "Observations content for Dynata...",
        learnings: "Learnings content for Dynata..."
    },
    trip5: {
        img: "images/journal5.jpg",
        title: "Dynata",
        observations: "Observations content for Dynata...",
        learnings: "Learnings content for Dynata..."
    },
};

// Modal Elements
const modal = document.getElementById("journalModal");
const modalImg = document.getElementById("journal-img");
const modalTitle = document.getElementById("journal-title");
const modalObs = document.getElementById("journal-observations");
const modalLearn = document.getElementById("journal-learnings");
const closeBtn = document.querySelector(".close-btn");

// Open modal on journal button click
document.querySelectorAll(".journal-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const trip = btn.dataset.trip;
        const data = tripJournals[trip];

        modalImg.src = data.img;
        modalTitle.textContent = data.title;
        modalObs.textContent = data.observations;
        modalLearn.textContent = data.learnings;

        modal.style.display = "block";
    });
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target == modal) {
        modal.style.display = "none";
    }
});

// Open modal when journal button is clicked
document.querySelectorAll(".journal-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const tripId = btn.dataset.trip;
        const data = tripJournals[tripId];

        modalImg.src = data.img;
        modalTitle.textContent = data.title;
        modalObs.textContent = data.observations;
        modalLearn.textContent = data.learnings;

        modal.style.display = "block";
    });
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close modal on outside click
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('[data-decrypt]');
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+';

    elements.forEach(el => {
        const originalText = el.textContent;

        // Wrap letters in spans
        el.innerHTML = originalText.split('').map(c => `<span>${c}</span>`).join('');
        const spanEls = el.querySelectorAll('span');

        const decryptAnimation = () => {
            let revealedIndices = new Set();
            let scrambling = true;
            let interval = setInterval(() => {
                // scramble unrevealed letters
                spanEls.forEach((span, i) => {
                    if (!revealedIndices.has(i) && span.textContent !== ' ') {
                        span.textContent = characters[Math.floor(Math.random() * characters.length)];
                        span.className = 'encrypted';
                    }
                });

                // reveal next letter
                for (let i = 0; i < spanEls.length; i++) {
                    if (!revealedIndices.has(i)) {
                        revealedIndices.add(i);
                        spanEls[i].textContent = originalText[i];
                        spanEls[i].className = 'revealed';
                        break;
                    }
                }

                // stop when done
                if (revealedIndices.size >= spanEls.length) {
                    clearInterval(interval);
                }
            }, 50); // speed
        };

        // Intersection Observer to trigger on viewport
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        decryptAnimation();
                    }
                });
            },
            { threshold: 0.1 } // 10% visible
        );

        observer.observe(el);
    });
});

(function () {
    const loopContainer = document.getElementById("curved-loop");
    const loopText = document.getElementById("loop-text");

    let offset = 0;
    const speed = 1; // pixels per frame
    let isDragging = false;
    let startX = 0;
    let velocity = 0;

    // Duplicate text for seamless loop
    loopText.innerHTML += loopText.innerHTML;

    // Drag functionality
    loopContainer.addEventListener("pointerdown", (e) => {
        isDragging = true;
        startX = e.clientX;
        e.target.setPointerCapture(e.pointerId);
    });

    loopContainer.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        startX = e.clientX;
        offset += dx;
        velocity = dx;
        loopText.style.transform = `translateX(${offset}px)`;
    });

    function endDrag() {
        isDragging = false;
        // optional: change direction based on drag velocity
    }

    loopContainer.addEventListener("pointerup", endDrag);
    loopContainer.addEventListener("pointerleave", endDrag);

    // Animation loop
    function animate() {
        if (!isDragging) {
            offset -= speed; // auto-scroll left
        }

        // Reset for seamless loop
        const textWidth = loopText.offsetWidth / 2;
        if (offset <= -textWidth) {
            offset = 0;
        } else if (offset > 0) {
            offset = -textWidth;
        }

        loopText.style.transform = `translateX(${offset}px)`;
        requestAnimationFrame(animate);
    }

    animate();
})();

(() => {
    const track = document.querySelector(".glass-track");
    const dots = document.querySelectorAll(".glass-dots .dot");

    if (!track) return;

    const total = track.children.length;
    let index = 0;

    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    function setPosition(x) {
        track.style.transform = `translateX(${x}px)`;
    }

    function snap() {
        track.style.transition = "transform 0.35s ease";
        track.style.transform = `translateX(-${index * track.offsetWidth}px)`;

        dots.forEach((d, i) => {
            d.classList.toggle("active", i === index);
        });
    }

    track.addEventListener("pointerdown", e => {
        isDragging = true;
        startX = e.clientX;
        currentX = -index * track.offsetWidth;
        track.style.transition = "none";
        track.setPointerCapture(e.pointerId);
    });

    track.addEventListener("pointermove", e => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        setPosition(currentX + dx);
    });

    track.addEventListener("pointerup", e => {
        isDragging = false;
        const dx = e.clientX - startX;

        if (dx < -80 && index < total - 1) index++;
        if (dx > 80 && index > 0) index--;

        snap();
    });

    snap();
})();


