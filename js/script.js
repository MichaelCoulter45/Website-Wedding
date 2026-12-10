

/////////////////////////////////////////////////////
const slides = document.querySelectorAll('.bg-slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Change image every 5000ms (5 seconds)
setInterval(nextSlide, 10000);
