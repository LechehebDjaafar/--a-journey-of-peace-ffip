const sections = document.querySelectorAll('section');sections.forEach(section => {
  section.addEventListener('click', (e) => {
    if (e.target.classList.contains('cta-button')) {
      e.preventDefault();
      const targetSection = document.getElementById('features');
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});