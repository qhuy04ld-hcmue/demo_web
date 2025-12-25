const items = document.querySelectorAll('.fade-up');

window.addEventListener('scroll', () => {
  items.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});
