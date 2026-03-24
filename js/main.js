/* ============================================
   DYPCOEI INCUBATION CENTRE — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Hide loader
  setTimeout(() => {
    const loader = document.querySelector('.loader');
    if (loader) loader.classList.add('hidden');
  }, 800);

  initThemeToggle();
  initNavbar();
  initScrollReveal();
  initStatsCounter();
  initTerminal();
  initBackToTop();
  initParticles();
});

/* ---- Dark / Light Mode Toggle ---- */
function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateToggleIcon(toggle, savedTheme);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateToggleIcon(toggle, next);
  });
}

function updateToggleIcon(btn, theme) {
  btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
}

/* ---- Mobile Navbar ---- */
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navMenu.querySelectorAll('.nav-link:not(.has-dropdown)').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Mobile dropdown toggle
  navMenu.querySelectorAll('.has-dropdown').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const item = link.closest('.nav-item');
        item.classList.toggle('open');
      }
    });
  });

  // Highlight current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---- Scroll Reveal Animations ---- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ---- Stats Counter with Animation ---- */
function initStatsCounter() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        const duration = 2000;
        const start = performance.now();

        function updateCount(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = prefix + current + suffix;
          if (progress < 1) requestAnimationFrame(updateCount);
        }
        requestAnimationFrame(updateCount);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ---- Terminal Typing Animation ---- */
function initTerminal() {
  const terminal = document.querySelector('.terminal-body');
  if (!terminal) return;

  const lines = [
    { type: 'prompt', text: '~', cmd: 'whoami' },
    { type: 'output', text: 'DYPCOEI Incubation Centre' },
    { type: 'prompt', text: '~', cmd: 'cat services.txt' },
    { type: 'output', text: '→ Web Development' },
    { type: 'output', text: '→ App Development' },
    { type: 'output', text: '→ Cloud Hosting' },
    { type: 'output', text: '→ Custom Software Solutions' },
    { type: 'prompt', text: '~', cmd: 'echo $TEAM_SIZE' },
    { type: 'output', text: '80+ Student Developers 🚀' },
    { type: 'prompt', text: '~', cmd: 'echo $STATUS' },
    { type: 'output', text: 'Ready to build something amazing!' },
    { type: 'prompt', text: '~', cmd: '' },
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let currentLineEl = null;

  function typeNextLine() {
    if (lineIndex >= lines.length) return;

    const line = lines[lineIndex];

    if (line.type === 'prompt') {
      currentLineEl = document.createElement('div');
      currentLineEl.className = 'terminal-line';
      currentLineEl.style.animationDelay = `${lineIndex * 0.05}s`;

      const prompt = document.createElement('span');
      prompt.className = 'terminal-prompt';
      prompt.textContent = `❯ `;

      const cmd = document.createElement('span');
      cmd.className = 'terminal-command';

      currentLineEl.appendChild(prompt);
      currentLineEl.appendChild(cmd);
      terminal.appendChild(currentLineEl);

      charIndex = 0;
      typeChar(cmd, line.cmd);
    } else {
      const outputEl = document.createElement('div');
      outputEl.className = 'terminal-line';
      outputEl.style.animationDelay = `${lineIndex * 0.05}s`;

      const output = document.createElement('span');
      output.className = 'terminal-output';
      output.textContent = line.text;

      outputEl.appendChild(output);
      terminal.appendChild(outputEl);

      lineIndex++;
      setTimeout(typeNextLine, 100);
    }
  }

  function typeChar(el, text) {
    if (charIndex < text.length) {
      el.textContent += text[charIndex];
      charIndex++;
      setTimeout(() => typeChar(el, text), 40 + Math.random() * 30);
    } else {
      // Remove cursor from previous line if exists
      const oldCursor = terminal.querySelector('.terminal-cursor');
      if (oldCursor) oldCursor.remove();

      if (text === '') {
        const cursor = document.createElement('span');
        cursor.className = 'terminal-cursor';
        el.appendChild(cursor);
      }

      lineIndex++;
      setTimeout(typeNextLine, 300);
    }
  }

  // Start typing when terminal is in view
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setTimeout(typeNextLine, 500);
      observer.disconnect();
    }
  }, { threshold: 0.3 });

  observer.observe(terminal);
}

/* ---- Back to Top Button ---- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Particle Background ---- */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }

  animate();
}

/* ---- Smooth button ripple ---- */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (btn) {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--ripple-x', ((e.clientX - rect.left) / rect.width * 100) + '%');
    btn.style.setProperty('--ripple-y', ((e.clientY - rect.top) / rect.height * 100) + '%');
  }
});

/* ---- Contact Form Handler ---- */
function handleContactForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate sending
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #34d399, #06b6d4)';
    form.reset();

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
}
