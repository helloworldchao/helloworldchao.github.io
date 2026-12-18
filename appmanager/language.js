'use strict';

const select = selector => document.querySelector(selector);
const languages = select('.language');
languages.addEventListener('click', event => {
  const link = event.target.closest('a[hreflang]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  try { localStorage.setItem('appmanager.locale', link.hreflang); } catch {}
  languages.open = false;
});
document.addEventListener('click', event => {
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && languages.open) {
    languages.open = false;
    select('.language summary').focus();
  }
});
languages.addEventListener('focusout', event => {
  if (event.relatedTarget && !languages.contains(event.relatedTarget)) languages.open = false;
});
