// Элементтер
const searchBtn = document.querySelector('.header__search-btn');
const searchInput = document.querySelector('.header__search-input');
const searchResults = document.querySelector('.header__search-results');
const requestBtn = document.querySelector('.header__request-btn');
const burgerBtn = document.querySelector('.header__burger-btn');
const nav = document.querySelector('.header__nav');
const filterButtons = document.querySelectorAll('.products__filter-btn');
const productItems = document.querySelectorAll('.products__item');
const buyButtons = document.querySelectorAll('.products__buy-btn');

// Іздеу функционалы
searchBtn.addEventListener('click', () => {
  searchInput.classList.toggle('active');
  searchResults.style.display = 'none';
  if (searchInput.classList.contains('active')) {
    searchInput.focus();
  }
});

// Іздеу нәтижелері (имитация)
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  if (query.length > 0) {
    searchResults.style.display = 'block';
    searchResults.innerHTML = `
      <p>Нәтижелер "${query}" үшін:</p>
      <ul>
        <li>MacBook Air: ${query}</li>
        <li>MacBook Pro: ${query}</li>
        <li>Аксессуарлар: ${query}</li>
      </ul>
    `;
  } else {
    searchResults.style.display = 'none';
  }
});

// Өтініш алерті
requestBtn.addEventListener('click', () => {
  alert('Өтініш сәтті жіберілді!');
});

// Бургер-меню
burgerBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
  burgerBtn.textContent = nav.classList.contains('active') ? '✕' : '☰';
});

// Іздеу аймағынан тыс жерді басқанда жабу
document.addEventListener('click', (e) => {
  if (!e.target.closest('.header__search-container') && !e.target.closest('.header__search-btn')) {
    searchInput.classList.remove('active');
    searchResults.style.display = 'none';
  }
});

// Өнімдерді сүзу
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    
    // Фильтр түймелерінің активті класын басқару
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Өнімдерді сүзу
    productItems.forEach(item => {
      const category = item.getAttribute('data-category');
      if (filter === 'all' || filter === category) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Сатып алу алерті
buyButtons.forEach(button => {
  button.addEventListener('click', () => {
    const productName = button.parentElement.querySelector('h3').textContent;
    alert(`${productName} сатып алуға өтініш қабылданды!`);
  });
});