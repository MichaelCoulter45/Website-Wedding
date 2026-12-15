

/////////////////////////////////////////////////////
const slide_timer = 10000
const slides = document.querySelectorAll('.bg-slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Change image every 10000ms (10 seconds)
if (slides.length > 1) {
    setInterval(nextSlide, slide_timer);
}
