/* ═══════════════════════════════
   SCRIPT.JS — Professional Portfolio
   ═══════════════════════════════ */

// ─── Cursor ───────────────────────────────────
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
});
(function animateFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateFollower);
})();

// ─── Particle Canvas ──────────────────────────
(function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx    = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x  = Math.random() * W;
            this.y  = Math.random() * H;
            this.vx = (Math.random() - .5) * .4;
            this.vy = (Math.random() - .5) * .4;
            this.r  = Math.random() * 1.5 + .3;
            this.a  = Math.random() * .5 + .1;
            this.color = Math.random() > .5 ? '108,99,255' : '0,212,255';
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color},${this.a})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 90; i++) particles.push(new Particle());

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(108,99,255,${.08 * (1 - dist/110)})`;
                    ctx.lineWidth = .6;
                    ctx.stroke();
                }
            }
        }
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        requestAnimationFrame(loop);
    }
    loop();
})();

// ─── Navbar ───────────────────────────────────
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('solid', window.scrollY > 40);

    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 130) current = s.id;
    });
    navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
});

// ─── Hamburger ────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
});
document.querySelectorAll('.mob-link').forEach(l => {
    l.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
});

// ─── Typed Text ───────────────────────────────
const typedEl = document.getElementById('typed-out');
const roles   = ['Full-Stack Developer 💻', 'Coding the Future 🚀', 'UI/UX Enthusiast 🎨', 'Node.js Engineer 🟢', 'Python Specialist 🐍'];
let ri = 0, ci = 0, deleting = false;

function typeLoop() {
    const word = roles[ri];
    const shown = deleting ? word.slice(0, ci - 1) : word.slice(0, ci + 1);
    typedEl.innerHTML = shown + '<span class="typed-cursor">|</span>';
    if (!deleting) {
        ci++;
        if (ci > word.length) { deleting = true; setTimeout(typeLoop, 1600); return; }
    } else {
        ci--;
        if (ci < 0) { deleting = false; ri = (ri + 1) % roles.length; ci = 0; setTimeout(typeLoop, 400); return; }
    }
    setTimeout(typeLoop, deleting ? 45 : 80);
}
typeLoop();

// ─── Counter Animation ────────────────────────
function runCounter(el, target, dur = 1400) {
    const step = target / (dur / 16);
    let val = 0;
    const t = setInterval(() => {
        val += step;
        if (val >= target) { el.textContent = target; clearInterval(t); }
        else el.textContent = Math.floor(val);
    }, 16);
}

const metricEls = document.querySelectorAll('.metric-val');
let counted = false;
const heroObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
        counted = true;
        metricEls.forEach(el => runCounter(el, +el.dataset.target));
    }
}, { threshold: 0.5 });
const heroSec = document.getElementById('home');
if (heroSec) heroObs.observe(heroSec);

// ─── Scroll Reveal ────────────────────────────
const revealEls = document.querySelectorAll('.fade-up, .reveal-left, .reveal-right');
const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => revObs.observe(el));

// ─── Skill Bars ───────────────────────────────
const fills = document.querySelectorAll('.skill-fill');
const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.style.width = e.target.dataset.w + '%';
            barObs.unobserve(e.target);
        }
    });
}, { threshold: 0.3 });
fills.forEach(f => barObs.observe(f));

// ─── Project Cards Stagger ────────────────────
const projCards = document.querySelectorAll('.proj-card');
const projObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 120);
            projObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
projCards.forEach(c => { c.classList.add('fade-up'); projObs.observe(c); });

// ─── Toast ────────────────────────────────────
function showToast(msg, dur = 3500) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), dur);
}

// ─── Contact Form ─────────────────────────────
function handleFormSubmit(e) {
    e.preventDefault();
    const btn  = document.getElementById('submit-btn');
    const name = document.getElementById('c-name').value.trim();

    btn.disabled = true;
    btn.innerHTML = '<span>Sending…</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';

    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<span>Send Message</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
        document.getElementById('contact-form').reset();
        showToast(`✅ Message sent, ${name}! I'll get back to you soon.`);
    }, 1800);
}

// ─── Hire Me Button ───────────────────────────
function showMessage() {
    showToast('🎉 Great! Let\'s build something amazing together.');
    setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior:'smooth' }), 700);
}

// ─── Smooth scroll ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const id = this.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); }
    });
});

// ─── Parallax orbs ────────────────────────────
document.addEventListener('mousemove', e => {
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
    document.querySelectorAll('.pfloat').forEach((el, i) => {
        const f = (i + 1) * 8;
        el.style.transform = `translateY(${Math.sin(Date.now()/1000 + i) * 8}px) translate(${dx*f}px,${dy*f}px)`;
    });
});

// Spin keyframe
const s = document.createElement('style');
s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
document.head.appendChild(s);

// ─── 3D Card Tilt Effect ──────────────────────
document.querySelectorAll('.proj-card, .metric, .about-svg-wrap, .hero-img-card-wrap, .contact-card, .contact-form').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        
        const angleX = (yc - y) / 18;
        const angleY = (x - xc) / 18;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
        card.style.transition = 'none';
    });
    
    card.style.transformStyle = 'preserve-3d';
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    });
});
