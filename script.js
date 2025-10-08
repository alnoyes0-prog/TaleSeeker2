const burgerBtn = document.querySelector('.burger__btn');
const nav = document.querySelector('.nav');
const navItems = document.querySelectorAll('.nav__item');
const navActive = document.querySelectorAll('.nav__active');



burgerBtn.addEventListener('click', () => {
  nav.classList.toggle('nav__active');
  burgerBtn.classList.toggle('burger__btn-active');
  document.body.classList.toggle('no-scroll');
})

navItems.forEach(item => {
  item.addEventListener('click', () => {
    nav.classList.toggle('nav__active');
    burgerBtn.classList.toggle('burger__btn-active');
    document.body.classList.remove('no-scroll');
  });
})

const year = document.querySelector('.year');
const thisYear = new Date().getFullYear();
year.textContent = thisYear;

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.stack-slider');
  if (!slider) return; // Выход, если слайдера нет на странице

  const slides = Array.from(slider.querySelectorAll('.slide'));
  if (!slides.length) return; // Выход, если слайды отсутствуют

  const prevBtn = slider.querySelector('.prev');
  prevBtn.addEventListener('click', prevSlide);
  const nextBtn = slider.querySelector('.next');
  nextBtn.addEventListener('click', nextSlide);

  // Присваиваем data-id каждому слайду
  slides.forEach((slide, index) => {
    slide.dataset.id = index;
  });

  // Назначение позиций (разные сдвиги как на скрине)
  function assignPositions() {
    const shifts = [-1, 1, -2, 2, -3,  3]; // Проценты сдвига
    slides.forEach((slide, i) => {
      slide.style.zIndex = slides.length - i;
      const shift = shifts[i % shifts.length]; // Циклический сдвиг
      const rotate = i * 1;
      const scale = 1 - i * 0.01;
      slide.style.transform = `translateX(${shift}%) translateY(${shift}%) rotate(${rotate}deg) scale(${scale})`;
    });
  }

  // Следующий слайд
  function nextSlide() {
    const last = slides.pop();
    slides.unshift(last);
    assignPositions();
  }

  // Предыдущий слайд
  function prevSlide() {
    const first = slides.shift();
    slides.push(first);
    assignPositions();
  }

  // Инициализация
  assignPositions();
});


