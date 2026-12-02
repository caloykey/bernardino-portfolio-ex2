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

// The opening contact sheet advances only when a visitor chooses a frame.
const frames = [
  { file: 'portrait', width: 1080, small: 600, caption: 'Portrait with violin', alt: 'Carlos holding his violin upright' },
  { file: 'outdoors', width: 900, small: 560, caption: 'Outdoor violin practice', alt: 'Carlos bowing his violin beside a tree' },
  { file: 'flood-grid', width: 1300, caption: 'Mapping floods in the Philippines', alt: 'Paired Philippine maps showing historical flood frequency and elevation' }
];
const controls = document.querySelector('.frame-controls');
const frameImage = document.querySelector('#frame-image');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
controls.hidden = false;
controls.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  const index = Number(button.dataset.frame);
  const frame = frames[index];
  const base = 'assets/images/' + frame.file;
  for (const item of controls.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  frameImage.srcset = frame.small ? base + '-small.webp ' + frame.small + 'w, ' + base + '.webp ' + frame.width + 'w' : '';
  frameImage.src = base + '.webp';
  frameImage.alt = frame.alt;
  frameImage.parentElement.dataset.kind = frame.small ? 'portrait' : 'map';
  document.querySelector('.frame-title').textContent = frame.caption;
  document.querySelector('.frame-counter').textContent = String(index + 1).padStart(2, '0') + ' / 03';
  if (!motionPreference.matches && frameImage.animate) {
    frameImage.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 300 });
  }
});

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const entrance = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrived');
        entrance.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.work-heading, .field-photo, .motion-study, .skills h2').forEach(element => entrance.observe(element));
}

const tuning = document.querySelector('.tuning audio');
const labels = document.querySelectorAll('.notes i');
function showPitch() {
  const interval = 1.42; // Each tone lasts 1.24 seconds, followed by a short rest.
  const sounding = !tuning.paused && tuning.currentTime % interval < 1.24;
  const current = Math.floor(tuning.currentTime / interval);
  labels.forEach((label, index) => label.classList.toggle('sounding', sounding && index === current));
}
['playing', 'timeupdate', 'seeked', 'ended', 'pause'].forEach(event => tuning.addEventListener(event, showPitch));
