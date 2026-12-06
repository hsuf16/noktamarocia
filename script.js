const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.copy-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const card = button.closest('.joke-card');
    const text = Array.from(card.querySelectorAll('p')).map((paragraph) => paragraph.textContent).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = '✓';
      setTimeout(() => { button.textContent = '⧉'; }, 1400);
    } catch (_) {
      button.textContent = '!';
    }
  });
});
