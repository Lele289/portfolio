// Menu mobile: è un <details> e funziona anche senza questo file.
// Qui solo comodità: si chiude dopo il clic su una voce, con Esc (il focus torna al pulsante)
// e con un clic fuori dal menu.
document.querySelectorAll('details.menu-mobile').forEach((menu) => {
  const pulsante = menu.querySelector('summary');
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      pulsante.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
});
