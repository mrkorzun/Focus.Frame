const menu = document.querySelector('#mobile-menu');
const openButton = document.querySelector('.burger-btn');
const closeButton = menu.querySelector('.mobile-menu-close');

openButton.addEventListener('click', () => {
  menu.showModal();
  openButton.setAttribute('aria-expanded', 'true');
});

closeButton.addEventListener('click', () => menu.close());

menu.addEventListener('click', event => {
  // клик по затемнению или по ссылке меню
  if (event.target === menu || event.target.closest('a')) {
    menu.close();
  }
});

menu.addEventListener('close', () => {
  openButton.setAttribute('aria-expanded', 'false');
});

// на десктопе меню не нужно
window.matchMedia('(min-width: 1280px)').addEventListener('change', event => {
  if (event.matches) menu.close();
});

const header = document.querySelector('.page-header');
const toggleHeaderBackground = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 0);
};

window.addEventListener('scroll', toggleHeaderBackground, { passive: true });
toggleHeaderBackground();
