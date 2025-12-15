// Toggle Class Active
const navbarNav = document.querySelector('.navbar-nav');

// Ketika Hmaburger Menu Di Klik
document.querySelector('#hamburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};
