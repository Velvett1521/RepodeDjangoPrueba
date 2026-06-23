// Scroll reveal — fade-in elements as they enter viewport
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll(
    '.service-card, .process__step, .why__card, .stats__item'
  );

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));

  // Nav background on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.background = 'rgba(8, 11, 16, 0.92)';
    } else {
      nav.style.background = 'rgba(8, 11, 16, 0.7)';
    }
  }, { passive: true });
});
