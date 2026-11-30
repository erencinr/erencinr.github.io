// Optional ambient previews only load while visible and motion is permitted.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const ambientVideos = [...document.querySelectorAll('video[data-preview]')];
let manuallyPaused = false;
const observer = new IntersectionObserver(entries => {
  entries.forEach(({ target: video, isIntersecting }) => {
    video.dataset.visible = String(isIntersecting);
    if (isIntersecting && !motion.matches && !manuallyPaused && !document.hidden) {
      if (!video.src) video.src = video.dataset.preview;
      video.play().catch(() => {});
    } else video.pause();
  });
}, { threshold: 0.2 });
ambientVideos.forEach(video => observer.observe(video));
function updatePlayback() {
  ambientVideos.forEach(video => {
    if (motion.matches || manuallyPaused || document.hidden || video.dataset.visible !== 'true') video.pause();
    else {
      if (!video.src) video.src = video.dataset.preview;
      video.play().catch(() => {});
    }
  });
}
motion.addEventListener('change', updatePlayback);
document.addEventListener('visibilitychange', updatePlayback);
document.querySelectorAll('.reel-control').forEach(button => {
  button.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    button.textContent = manuallyPaused ? 'Oynat' : 'Duraklat';
    button.setAttribute('aria-pressed', String(manuallyPaused));
    updatePlayback();
  });
});
// Keep the fallback image visible when a supplied preview cannot load.
ambientVideos.forEach(video => video.addEventListener('error', () => { video.hidden = true; }));

// Work index: category filters and search in place, grid/list view,
// a typewriter intro once per visit, squares opening from the centre and a slow mouse drift.
const root = document.documentElement;
const grid = document.querySelector('.work-grid');
const filterLinks = [...document.querySelectorAll('.navigation a[data-filter]')];
const workItems = [...document.querySelectorAll('.work-item')];
const searchInput = document.querySelector('.search input');
const noResults = document.querySelector('.no-results');
let activeFilter = filterLinks.find(l => l.getAttribute('aria-current'))?.dataset.filter || 'all';

function openFromCentre(hold = 450) {
  if (!grid) return;
  // Every card starts stacked in a small pile at the middle of the screen,
  // then the top card leaves first and each flies out to its own place.
  const cx = innerWidth / 2, cy = innerHeight / 2;
  const shown = workItems.filter(item => !item.hidden);
  shown.forEach((item, n) => {
    const card = item.querySelector('.work-card');
    item.classList.remove('is-in');
    const r = item.getBoundingClientRect();
    card.style.setProperty('--fx', `${Math.round(cx - (r.left + r.width / 2))}px`);
    card.style.setProperty('--fy', `${Math.round(cy - (r.top + r.height / 2))}px`);
    card.style.setProperty('--rot', `${((n * 37) % 15) - 7}deg`);
    card.style.setProperty('--delay', `${hold + n * 55}ms`);
    item.style.zIndex = String(shown.length - n);
    void item.offsetWidth;
    item.classList.add('is-in');
    card.addEventListener('animationend', () => { item.style.zIndex = ''; }, { once: true });
  });
}

function applyFilters(animate = true) {
  const q = (searchInput?.value || '').trim().toLocaleLowerCase('tr');
  let shown = 0;
  workItems.forEach(item => {
    const inCategory = activeFilter === 'all' ? item.dataset.home !== 'false' : item.dataset.cats.split(' ').includes(activeFilter);
    const matches = !q || item.dataset.search.includes(q);
    item.hidden = !(inCategory && matches);
    if (!item.hidden) shown++;
  });
  // Staggered rows of five and four, counted over the cards still shown.
  let k = 0;
  workItems.forEach(item => { if (!item.hidden) { item.style.setProperty('--col', k % 9 < 5 ? 1 + 2 * (k % 9) : 2 + 2 * (k % 9 - 5)); k++; } });
  if (noResults) noResults.hidden = shown > 0;
  if (animate) openFromCentre(120);
}
function setCategory(key) {
  activeFilter = key;
  filterLinks.forEach(link => {
    if (link.dataset.filter === key) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const active = filterLinks.find(link => link.dataset.filter === key);
  if (active?.dataset.title) document.title = active.dataset.title;
  applyFilters();
}
filterLinks.forEach(link => link.addEventListener('click', event => {
  if (!workItems.length) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  if (link.getAttribute('aria-current')) return;
  setCategory(link.dataset.filter);
  history.pushState({ filter: link.dataset.filter }, '', link.getAttribute('href'));
}));
addEventListener('popstate', () => {
  const link = filterLinks.find(l => l.getAttribute('href') === location.pathname);
  if (link && workItems.length) setCategory(link.dataset.filter);
});
let searchTimer;
searchInput?.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => applyFilters(), 160); });

// Typewriter intro: first visit of the session only, skippable, off for reduced motion.
const intro = document.querySelector('.intro');
// The head script shows the cards after 2.5s only as a fallback if this file fails to run.
clearTimeout(window.readyTimer);
// The home showreel only starts loading once the intro is out of the way.
const reel = document.querySelector('.ring-reel');
function startReel() {
  if (!reel || motion.matches) return;
  if (!reel.src) reel.src = reel.dataset.src;
  reel.play().catch(() => {});
}
// The home circle plays its full entrance once per session; a click or key press skips it.
function ringEntrance() {
  if (!reel) return;
  let seen = false;
  try { seen = sessionStorage.getItem('ring-seen') === '1'; sessionStorage.setItem('ring-seen', '1'); } catch {}
  if (seen) return;
  root.classList.add('ring-full');
  const skip = () => { root.classList.add('ring-skip'); stop(); };
  const stop = () => { removeEventListener('pointerdown', skip); removeEventListener('keydown', skip); };
  addEventListener('pointerdown', skip); addEventListener('keydown', skip);
  setTimeout(stop, 3200);
}
function reveal() { ringEntrance(); root.classList.add('ready'); openFromCentre(); startReel(); }
let seenIntro = true;
try { seenIntro = sessionStorage.getItem('intro-seen') === '1'; } catch {}
if (intro && !seenIntro && !motion.matches) {
  try { sessionStorage.setItem('intro-seen', '1'); } catch {}
  const text = intro.dataset.text || '';
  const out = intro.querySelector('.intro-text');
  intro.hidden = false;
  let i = 0, timer = 0, done = false;
  const finish = () => {
    if (done) return; done = true; clearTimeout(timer);
    intro.classList.add('is-leaving');
    reveal();
    setTimeout(() => { intro.hidden = true; }, 400);
  };
  const type = () => {
    out.textContent = text.slice(0, ++i);
    if (i < text.length) timer = setTimeout(type, text[i - 1] === '.' ? 260 : 28);
    else timer = setTimeout(finish, 900);
  };
  timer = setTimeout(type, 350);
  intro.querySelector('.intro-skip').addEventListener('click', finish);
  addEventListener('keydown', e => { if (e.key === 'Escape') finish(); }, { once: true });
} else {
  requestAnimationFrame(reveal);
}

// Each square drifts a little against the mouse, at its own depth.
if (grid && matchMedia('(hover: hover) and (pointer: fine)').matches && !motion.matches) {
  let frame = 0, mx = 0, my = 0;
  addEventListener('pointermove', event => {
    mx = (event.clientX / innerWidth - 0.5) * 2;
    my = (event.clientY / innerHeight - 0.5) * 2;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      grid.style.setProperty('--mx', mx.toFixed(3));
      grid.style.setProperty('--my', my.toFixed(3));
    });
  }, { passive: true });
}

// Cards with a preview clip play it while hovered or focused (mouse/keyboard only).
if (matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.work-card').forEach(card => {
    const video = card.querySelector('video[data-hover]');
    if (!video) return;
    video.addEventListener('error', () => { video.hidden = true; });
    const start = () => {
      if (motion.matches) return;
      if (!video.src) video.src = video.dataset.hover;
      card.classList.add('is-playing');
      video.play().catch(() => {});
    };
    const stop = () => { card.classList.remove('is-playing'); video.pause(); };
    card.addEventListener('pointerenter', start);
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focus', start);
    card.addEventListener('blur', stop);
  });
}

// Home ring: show a cover from the hovered or focused work area in the centre.
document.querySelectorAll('.ring a[data-key]').forEach(link => {
  const img = document.querySelector(`.ring-centre img[data-key="${link.dataset.key}"]`);
  const thread = document.querySelector(`.ring-sketch .sk-thread[data-key="${link.dataset.key}"]`);
  const on = () => { img?.classList.add('is-on'); thread?.classList.add('is-on'); };
  const off = () => { img?.classList.remove('is-on'); thread?.classList.remove('is-on'); };
  link.addEventListener('pointerenter', on); link.addEventListener('pointerleave', off);
  link.addEventListener('focus', on); link.addEventListener('blur', off);
});
