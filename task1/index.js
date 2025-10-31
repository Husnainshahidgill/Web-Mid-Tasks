const track = document.querySelector('.slides');
const dots = document.querySelectorAll('.carousal-dots button');
const slides = document.querySelectorAll('.slides .slide');

let index = 0;
const totalSlides = slides.length;
function showSlide(i) {
  index = (i + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((dot, d) => dot.setAttribute('aria-current', d === index));
}

let timer = setInterval(() => showSlide(index + 1), 5000);

document
  .querySelector('.carousel')
  .addEventListener('mouseenter', () => clearInterval(timer));
document.querySelector('.carousel').addEventListener('mouseleave', () => {
  timer = setInterval(() => showSlide(index + 1), 5000);
});

dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

showSlide(0);
