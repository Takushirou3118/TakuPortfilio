// ---- Theme toggle ----
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeToggle.textContent = theme === 'light' ? '◑' : '◐';
}

const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  setTheme(current);
});

// ---- Terminal type effect ----
// Edit these lines if you want the terminal to show different information.
const lines = [
  '$ profile --check',
  'name:     Khant Htoo San',
  'focus:    programming · web · software',
  'status:   learning & building',
  'goal:     Game Developer',
  '$ _______________________________________'
];

const terminalBody = document.getElementById('terminalBody');
let lineIndex = 0;
let charIndex = 0;

function typeLine() {
  if (lineIndex >= lines.length) return;

  const current = lines[lineIndex];

  if (charIndex <= current.length) {
    terminalBody.textContent =
      lines.slice(0, lineIndex).join('\n') +
      (lineIndex > 0 ? '\n' : '') +
      current.slice(0, charIndex);

    charIndex++;
    setTimeout(typeLine, 28);
  } else {
    lineIndex++;
    charIndex = 0;
    setTimeout(typeLine, 350);
  }
}

typeLine();

// ---- Scroll reveal ----
document.querySelectorAll(
  '.card, .section__heading, .stack__group, .timeline__item, .about__facts, .profile-note'
).forEach(el => {
  el.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- Active navigation ----
const navLinks = document.querySelectorAll('.nav__links a');
const sections = document.querySelectorAll('main > section[id]');

function updateActiveNav() {
  let current = '';
  const offset = window.scrollY + 140;

  sections.forEach(section => {
    if (section.offsetTop <= offset) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    const target = link.getAttribute('href').slice(1);
    link.classList.toggle('active', target === current);
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// ---- Prevent placeholder project links from jumping to the top ----
document.querySelectorAll('.placeholder-link').forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Add your real project URL here in index.html.');
  });
});

// ---- Footer year ----
document.getElementById('year').textContent = new Date().getFullYear();

console.log(
  '%c Designed and Developed by Khant Htoo San ',
  'background: var(--accent); color: #0E1117; font-weight: 700; padding: 8px 12px; border-radius: 4px;'
);
