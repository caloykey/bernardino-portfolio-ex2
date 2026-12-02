const menu = document.querySelector('.menu');
const nav = document.querySelector('#main-nav');
const narrowScreen = window.matchMedia('(max-width: 740px)');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = 'Menu';
}

function syncNavigation() {
  menu.hidden = !narrowScreen.matches;
  closeMenu();
}

syncNavigation();
narrowScreen.addEventListener('change', syncNavigation);
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') === 'false';
  menu.setAttribute('aria-expanded', String(opening));
  menu.textContent = opening ? 'Close' : 'Menu';
});
nav.addEventListener('click', closeMenu);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

const sample = document.querySelector('#sample');
const operator = document.querySelector('#operator');
const expression = document.querySelector('#expression');
const output = document.querySelector('#output');
const operations = {
  'SUM OF': (left, right) => left + right,
  'DIFF OF': (left, right) => left - right,
  'PRODUKT OF': (left, right) => left * right
};

sample.hidden = false;
operator.addEventListener('change', () => {
  expression.textContent = operator.value + ' 7 AN 3';
  output.textContent = 'Ready to run';
});
sample.addEventListener('submit', (event) => {
  event.preventDefault();
  const result = operations[operator.value](7, 3);
  output.textContent = 'Console output · ' + result;
});
