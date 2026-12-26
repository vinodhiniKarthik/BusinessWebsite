const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const open = document.getElementById('nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.faq button').forEach(b => b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open);
  b.nextElementSibling.hidden = !open;
}));
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('[data-cat]').forEach(c =>
    c.hidden = b.dataset.filter !== 'all' && c.dataset.cat !== b.dataset.filter);
}));
