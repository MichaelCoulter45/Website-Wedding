
/////////////////////////////////////////////////////
/////////////////////////////////////////////////////
// Image carousel on Home page
const CHANGE_SLIDE_TIMER = 10000;
const SLIDES = document.querySelectorAll('.bg-slide');
let currentSlide = 0;

function nextSlide() {
    SLIDES[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % SLIDES.length;
    SLIDES[currentSlide].classList.add('active');
}

// Change image every 10000ms (10 seconds)
if (SLIDES.length > 1) {
    setInterval(nextSlide, CHANGE_SLIDE_TIMER);
}
/////////////////////////////////////////////////////
/////////////////////////////////////////////////////
// Navigation ribbon menu button for mobile
const menuButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
});
