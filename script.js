// Smooth Scroll
document.querySelectorAll('nav a').forEach(link => {
  link.onclick = e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  };
});

// Scroll Animation
window.addEventListener('scroll', () => {
  document.querySelectorAll('.reveal').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
});

// Dark / Light Mode
const toggle = document.getElementById('themeToggle');
toggle.onclick = () => {
  document.body.classList.toggle('light');
  toggle.textContent =
    document.body.classList.contains('light') ? '🌞' : '🌙';
};
