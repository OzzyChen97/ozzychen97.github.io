const root = document.documentElement;
const theme = document.querySelector('.theme');
theme.hidden = false;
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
theme.addEventListener('click', () => {
  const mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = mode;
  theme.setAttribute('aria-pressed', mode === 'dark');
  try { localStorage.setItem('homepage-theme', mode); } catch (_) {}
});

// Only load an alternate painting when the visitor selects it.
const paintings = document.querySelectorAll('.hero picture');
const credits = document.querySelectorAll('.gallery a');
let current = 0;
document.querySelectorAll('.gallery button').forEach((button, i) => {
  button.hidden = false;
  button.addEventListener('click', () => {
    const next = (current + (i ? 1 : -1) + paintings.length) % paintings.length;
    const picture = paintings[next];
    const source = picture.querySelector('source');
    const image = picture.querySelector('img');
    if (!image.hasAttribute('src')) {
      source.srcset = source.dataset.srcset;
      image.src = image.dataset.src;
    }
    credits[current].hidden = paintings[current].hidden = true;
    credits[next].hidden = picture.hidden = false;
    current = next;
  });
});

const nav = document.querySelector('nav');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
function highlightSection() {
  const top = nav.getBoundingClientRect().bottom + 60;
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= top) active = i;
  });
  // On wide screens About and News share the same row.
  if (active === 1 && sections[0].offsetTop === sections[1].offsetTop && location.hash !== links[1].hash) {
    active = 0;
  }
  if (!links[active].hasAttribute('aria-current')) {
    links.forEach(link => link.removeAttribute('aria-current'));
    links[active].setAttribute('aria-current', 'location');
  }
}
['scroll', 'resize', 'hashchange'].forEach(event => window.addEventListener(event, highlightSection, { passive: true }));
highlightSection();

const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const area = button.dataset.area;
  filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', item === button));
  document.querySelectorAll('.paper-box').forEach(paper => {
    paper.hidden = area !== 'all' && paper.dataset.area !== area;
  });
  document.querySelectorAll('.group-title').forEach(title => {
    let paper = title.nextElementSibling;
    while (paper && paper.hidden && paper.matches('.paper-box')) paper = paper.nextElementSibling;
    title.hidden = !paper || !paper.matches('.paper-box');
  });
});

// Use real image links so figures still open without modal dialog support.
const viewer = document.getElementById('viewer');
if (viewer.showModal) {
  const figure = viewer.querySelector('img');
  document.querySelectorAll('.paper-box-image a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      figure.src = viewer.querySelector('a').href = link.href;
      figure.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
