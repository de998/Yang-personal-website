// Darken the sticky header once the page has been scrolled
const header = document.querySelector('header');

function handleScroll() {
    header.classList.toggle('scrolled', window.scrollY > 0);
}

window.addEventListener('scroll', handleScroll);
handleScroll();
