/* ================================================
   MAAZ FAROOQ PORTFOLIO — JAVASCRIPT
   ================================================ */

// ── Preloader ──
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('fade-out');

            // Remove from DOM after fade animation completes
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    }, 1000); // 2 seconds delay
});

// ── Typing Effect ──
const typedTextEl = document.getElementById('typed-text');
const phrases = [
    'IT Student & Developer',
    'Web Developer',
    'Cyber Security Explorer',
    'Python Enthusiast',
    'Problem Solver',
    'Lifelong Learner'
];

let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingPaused = false;

function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
        typedTextEl.textContent = currentPhrase.slice(0, charIdx - 1);
        charIdx--;
    } else {
        typedTextEl.textContent = currentPhrase.slice(0, charIdx + 1);
        charIdx++;
    }

    let delay = isDeleting ? 50 : 80;

    if (!isDeleting && charIdx === currentPhrase.length) {
        delay = 2000;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = 400;
    }

    setTimeout(type, delay);
}

// Start typing after a short delay
setTimeout(type, 800);


// ── Navbar Scroll Effect ──
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
    // Navbar scrolled state
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', onScroll, { passive: true });


// ── Mobile Menu ──
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');
let menuOpen = false;

hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    navLinksEl.classList.toggle('open', menuOpen);
    hamburger.innerHTML = menuOpen
        ? '<span style="transform:rotate(45deg) translate(5px,5px)"></span><span style="opacity:0"></span><span style="transform:rotate(-45deg) translate(5px,-5px)"></span>'
        : '<span></span><span></span><span></span>';
});

// Close menu on link click
navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        navLinksEl.classList.remove('open');
        hamburger.innerHTML = '<span></span><span></span><span></span>';
    });
});


// ── Scroll Reveal Animation ──
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger children in same parent
            const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
            const delay = siblings.indexOf(entry.target) * 80;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));


// ── Skill Bar Animation ──
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target;
            const targetWidth = fill.getAttribute('data-width');
            setTimeout(() => {
                fill.style.width = `${targetWidth}%`;
            }, 300);
            skillObserver.unobserve(fill);
        }
    });
}, { threshold: 0.5 });

skillFills.forEach(fill => skillObserver.observe(fill));


// ── Counter Animation ──
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const interval = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target;
            clearInterval(interval);
        } else {
            el.textContent = Math.floor(current);
        }
    }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));


// ── Contact Form ──
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btnSpan = submitBtn.querySelector('span');
        const originalText = btnSpan ? btnSpan.textContent : 'Send Message';
        
        if (btnSpan) {
            btnSpan.textContent = 'Sending Message...';
        }
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        const nameVal = document.getElementById('name').value;
        const emailVal = document.getElementById('email').value;
        const messageVal = document.getElementById('message').value;

        // FormSubmit AJAX API URL
        const API_URL = 'https://formsubmit.co/ajax/maazbajwaa@gmail.com';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: nameVal,
                    email: emailVal,
                    message: messageVal,
                    _subject: 'New Portfolio Contact Message!',
                    _captcha: 'false',
                    _template: 'table'
                })
            });

            const data = await response.json();

            // FormSubmit returns success status (either string "true" or boolean true)
            if (response.ok && (data.success === 'true' || data.success === true)) {
                if (formSuccess) {
                    formSuccess.classList.add('show');
                    setTimeout(() => {
                        formSuccess.classList.remove('show');
                    }, 5000);
                }
                contactForm.reset();
            } else {
                alert(data.message || 'Failed to send message. Please try again.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Could not submit the form. Please check your internet connection.');
        } finally {
            if (btnSpan) {
                btnSpan.textContent = originalText;
            }
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
        }
    });
}


// ── Smooth Scroll ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});


// ── Mouse Parallax on Hero Shapes ──
const heroSection = document.querySelector('.hero');
const shapes = document.querySelectorAll('.shape');

heroSection.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xPct = (clientX / innerWidth - 0.5) * 2;
    const yPct = (clientY / innerHeight - 0.5) * 2;

    shapes.forEach((shape, i) => {
        const depth = (i + 1) * 8;
        shape.style.transform = `translate(${xPct * depth}px, ${yPct * depth}px)`;
    });
});


// ── Page load animation ──
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});


// ── Interactive Particle Image Effect ──
const particleCanvas = document.getElementById('particle-canvas');
if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d', { willReadFrequently: true });
    // Set fixed internal resolution for standardizing particle density
    particleCanvas.width = 340;
    particleCanvas.height = 340;

    let particlesArray = [];
    let mouse = {
        x: null,
        y: null,
        radius: 45
    };

    function updateMousePosition(clientX, clientY) {
        const rect = particleCanvas.getBoundingClientRect();
        const scaleX = particleCanvas.width / rect.width;
        const scaleY = particleCanvas.height / rect.height;
        mouse.x = (clientX - rect.left) * scaleX;
        mouse.y = (clientY - rect.top) * scaleY;
    }

    particleCanvas.addEventListener('mousemove', function (event) {
        updateMousePosition(event.clientX, event.clientY);
    });

    particleCanvas.addEventListener('mouseleave', function () {
        mouse.x = undefined;
        mouse.y = undefined;
    });

    // Touch events for mobile
    particleCanvas.addEventListener('touchmove', function (event) {
        event.preventDefault();
        const touch = event.touches[0];
        updateMousePosition(touch.clientX, touch.clientY);
    }, { passive: false });

    particleCanvas.addEventListener('touchend', function () {
        mouse.x = undefined;
        mouse.y = undefined;
    });

    class Particle {
        constructor(x, y, color) {
            this.x = x + (Math.random() * 20 - 10);
            this.y = y + (Math.random() * 20 - 10);
            this.baseX = x;
            this.baseY = y;
            this.size = 1.8;
            this.color = color;
            this.density = (Math.random() * 15) + 1;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
        update() {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let maxDistance = mouse.radius;
            let force = (maxDistance - distance) / maxDistance;
            let directionX = forceDirectionX * force * this.density;
            let directionY = forceDirectionY * force * this.density;

            if (distance < mouse.radius) {
                this.x -= directionX;
                this.y -= directionY;
            } else {
                if (this.x !== this.baseX) {
                    let dx = this.x - this.baseX;
                    this.x -= dx / 10;
                }
                if (this.y !== this.baseY) {
                    let dy = this.y - this.baseY;
                    this.y -= dy / 10;
                }
            }
        }
    }

    function generateFallbackParticles() {
        // Generate a stylish circular particle pattern as fallback when CORS blocks image reading
        particlesArray = [];
        const centerX = particleCanvas.width / 2;
        const centerY = particleCanvas.height / 2;
        const maxRadius = particleCanvas.width * 0.42;

        // Warm amber/brown palette matching the portfolio theme
        const colors = [
            'rgb(212, 135, 58)',   // amber
            'rgb(233, 168, 90)',   // amber-light
            'rgb(176, 104, 37)',   // amber-dark
            'rgb(196, 95, 58)',    // terracotta
            'rgb(122, 158, 126)', // sage
            'rgb(107, 76, 59)',    // warm-brown
            'rgb(244, 197, 133)', // light gold
        ];

        const step = 4;
        for (let y = 0; y < particleCanvas.height; y += step) {
            for (let x = 0; x < particleCanvas.width; x += step) {
                const dx = x - centerX;
                const dy = y - centerY;
                const dist = Math.sqrt(dx * dx + dy * dy);

                // Only create particles inside the circle
                if (dist < maxRadius) {
                    // Add some noise to make it look organic
                    const noise = Math.sin(x * 0.08) * Math.cos(y * 0.08) * 20;
                    if (dist + noise < maxRadius) {
                        // Pick color based on distance from center for gradient effect
                        const colorIdx = Math.floor((dist / maxRadius) * (colors.length - 1));
                        const color = colors[Math.min(colorIdx, colors.length - 1)];
                        particlesArray.push(new Particle(x, y, color));
                    }
                }
            }
        }
        animateParticles();
    }

    function initParticles() {
        particlesArray = [];
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = typeof PROFILE_IMAGE_DATA !== 'undefined' ? PROFILE_IMAGE_DATA : 'assets/profile.png';

        image.onload = function () {
            // Draw image scaled to fit canvas
            const scale = Math.min(particleCanvas.width / image.width, particleCanvas.height / image.height);
            const drawWidth = image.width * scale;
            const drawHeight = image.height * scale;
            const offsetX = (particleCanvas.width - drawWidth) / 2;
            const offsetY = (particleCanvas.height - drawHeight) / 2;

            ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);

            try {
                const pixels = ctx.getImageData(0, 0, particleCanvas.width, particleCanvas.height);
                ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

                const step = 4; // Lower value = more dots/detail
                for (let y = 0; y < particleCanvas.height; y += step) {
                    for (let x = 0; x < particleCanvas.width; x += step) {
                        const index = (y * particleCanvas.width + x) * 4;
                        const r = pixels.data[index];
                        const g = pixels.data[index + 1];
                        const b = pixels.data[index + 2];
                        const alpha = pixels.data[index + 3];

                        // Create particle if pixel is opaque enough
                        if (alpha > 128) {
                            // Convert extremely light colors to slightly darker so they show up on white background
                            let finalR = r, finalG = g, finalB = b;
                            if (r > 240 && g > 240 && b > 240) {
                                finalR -= 80; finalG -= 80; finalB -= 80;
                            }
                            const color = `rgb(${finalR},${finalG},${finalB})`;
                            particlesArray.push(new Particle(x, y, color));
                        }
                    }
                }
                animateParticles();
            } catch (error) {
                // CORS fallback for local file:// execution: generate themed particle circle
                console.warn("CORS blocked getImageData (file:// protocol). Using fallback particle pattern.");
                ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
                generateFallbackParticles();
            }
        }

        image.onerror = function () {
            // Image not found — still show particles
            console.warn("Could not load assets/profile.png — using fallback particles.");
            generateFallbackParticles();
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].draw();
            particlesArray[i].update();
        }
        requestAnimationFrame(animateParticles);
    }

    // Slight delay to initialize after preloader
    window.addEventListener('load', () => {
        setTimeout(initParticles, 100);
    });
}