'use strict';

const PROJECTS = [
  {
    title: 'VulnScanX — Web Recon Scanner',
    category: 'security',
    tag: 'Ethical Hacking',
    desc: 'Async Python scanner that checks authorized targets for subdomains, headers, and OWASP misconfigurations.',
    stack: ['Python', 'AsyncIO', 'OWASP'],
    github: 'https://github.com/'
  },
  {
    title: 'AuthVault — Zero-Trust SaaS Kit',
    category: 'fullstack',
    tag: 'Full-Stack',
    desc: 'Hardened full-stack starter with rotating JWT refresh tokens, Argon2id hashing, RBAC, and audit logs.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/',
    demo: 'https://example.com'
  },
  {
    title: 'NetPulse — Live Packet Monitor',
    category: 'security',
    tag: 'Ethical Hacking',
    desc: 'Real-time TCP/port traffic visualizer that flags SYN-scan bursts over WebSockets.',
    stack: ['Python', 'Scapy', 'WebSockets'],
    github: 'https://github.com/'
  },
  {
    title: 'DevFlow — Sprint & Bug Board',
    category: 'fullstack',
    tag: 'Full-Stack',
    desc: 'Collaborative Kanban & security-triage app with real-time sync and XSS-safe markdown.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com/',
    demo: 'https://example.com'
  },
  {
    title: 'TokenAudit — JWT Security CLI',
    category: 'security',
    tag: 'Ethical Hacking',
    desc: 'Fast Go CLI to inspect JWT signatures, weak HMAC secrets, and cookie security flags.',
    stack: ['Go', 'Cryptography', 'CLI'],
    github: 'https://github.com/'
  },
  {
    title: 'CampusPulse — Study Room App',
    category: 'fullstack',
    tag: 'Full-Stack',
    desc: 'Live campus seat finder with instant filters and WebSocket occupancy updates.',
    stack: ['React', 'Node.js', 'SQL'],
    github: 'https://github.com/',
    demo: 'https://example.com'
  }
];

const ROLES = ['Full-Stack Developer', 'Ethical Hacker', 'CS University Student'];

// Render Projects
const grid = document.getElementById('projects-grid');
function renderProjects(filter = 'all') {
  grid.innerHTML = '';
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  list.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card project-card';
    card.style.animationDelay = `${i * 70}ms`;
    card.innerHTML = `
      <div>
        <span class="project-tag">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
      </div>
      <div class="project-links">
        <a href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
      </div>
    `;
    grid.appendChild(card);
  });
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// Shared Typewriter Effect
function startTypewriter(el, phrases, options = {}) {
  if (!el || !phrases.length) return;
  const { pauseMs = 1700, restartMs = 300, typeMs = 62, deleteMs = 34, render } = options;
  let pIdx = 0;
  let cIdx = phrases[0].length;
  let deleting = true;

  const draw = (text) => {
    if (render) render(el, text);
    else el.textContent = text;
  };

  function tick() {
    const word = phrases[pIdx];
    cIdx += deleting ? -1 : 1;
    draw(word.slice(0, cIdx));

    if (deleting && cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(tick, restartMs);
    } else if (!deleting && cIdx === word.length) {
      deleting = true;
      setTimeout(tick, pauseMs);
    } else {
      setTimeout(tick, deleting ? deleteMs : typeMs);
    }
  }

  setTimeout(tick, pauseMs);
}

startTypewriter(document.getElementById('role-text'), ROLES);

const HEADLINES = [
  'Hi, I’m Abeni. I build full-stack apps & secure systems.',
  'Hi, I’m Abeni. I craft fast React, Node & SQL products.',
  'Hi, I’m Abeni. I test APIs & hunt security flaws.'
];

startTypewriter(document.getElementById('headline-text'), HEADLINES, {
  pauseMs: 4400,
  restartMs: 600,
  typeMs: 104,
  deleteMs: 52,
  render(el, text) {
    const idx = text.indexOf('Abeni');
    if (idx === -1) {
      el.textContent = text;
      return;
    }
    el.textContent = '';
    el.appendChild(document.createTextNode(text.slice(0, idx)));
    const accent = document.createElement('span');
    accent.className = 'accent';
    accent.textContent = 'Abeni';
    el.appendChild(accent);
    el.appendChild(document.createTextNode(text.slice(idx + 5)));
  }
});

const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');

function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  const isLight = mode === 'light';
  themeIcon.textContent = isLight ? '☀️' : '🌙';
  themeLabel.textContent = isLight ? 'Day' : 'Night';
  try {
    localStorage.setItem('abeni-theme', mode);
  } catch {
    // Ignore storage restriction on file://
  }
}

(function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem('abeni-theme');
  } catch {
    saved = null;
  }
  setTheme(saved === 'light' ? 'light' : 'dark');
})();

themeBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'light' ? 'dark' : 'light');
});

// Mobile Nav, Section Window Switch, Copy Email & Contact Form
const navLinks = document.getElementById('nav-links');
const navAnchors = navLinks.querySelectorAll('a');
document.getElementById('menu-btn').addEventListener('click', () => navLinks.classList.toggle('open'));

function playSectionTransition(target) {
  if (!target) return;
  target.classList.remove('visible');
  void target.offsetWidth;
  target.classList.add('visible');
}

navAnchors.forEach((a) => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const target = document.querySelector(a.getAttribute('href'));
    playSectionTransition(target);
  });
});

document.getElementById('copy-btn').addEventListener('click', async () => {
  const email = document.getElementById('email-text').textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    document.getElementById('copy-btn').textContent = 'Copied!';
    setTimeout(() => (document.getElementById('copy-btn').textContent = 'Copy'), 2000);
  } catch {
    alert(email);
  }
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const status = document.getElementById('form-status');
  if (!f.name.value.trim() || !f.email.value.includes('@') || f.message.value.trim().length < 5) {
    status.textContent = 'Please fill in all fields.';
    return;
  }
  const to = document.getElementById('email-text').textContent.trim();
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Portfolio inquiry from ${f.name.value}`)}&body=${encodeURIComponent(f.message.value)}`;
  status.textContent = 'Opening mail client...';
  f.reset();
});

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('visible');
      const id = en.target.getAttribute('id');
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    });
  },
  { threshold: 0.18 }
);
document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
}, { passive: true });

document.getElementById('year').textContent = new Date().getFullYear();
renderProjects();
