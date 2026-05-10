// Fix: Use const/let for all variable declarations (avoids implicit globals)
// Fix: Use getElementById/querySelector with correct selectors
const burger = document.getElementById('burger');
const navbar = document.getElementById('navbar');

// Toggle mobile nav open/close by adding/removing 'open' class
// Fix: replaces the broken h-class/v-class height hack with a clean slide-in approach
burger.addEventListener('click', () => {
    navbar.classList.toggle('open');
});

// Fix: Close navbar when a nav link is clicked (better UX on mobile)
const navLinks = document.querySelectorAll('.navbar li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('open');
    });
});

// Fix: Close navbar when clicking outside of it on mobile
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !burger.contains(e.target)) {
        navbar.classList.remove('open');
    }
});
