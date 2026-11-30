import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { projects, categories as allCategories } from '../js/projects.js';
import { site } from '../js/site.js';
// A short fingerprint of each file goes into its link, so browsers fetch the new copy after every change
// instead of mixing a fresh page with an old stylesheet from their cache.
const stamp = async file => createHash('sha1').update(await readFile(new URL(`../${file}`, import.meta.url))).digest('hex').slice(0, 8);
const cssV = await stamp('css/style.css'), jsV = await stamp('js/main.js');
const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'dist');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categories = allCategories.filter(([key]) => projects.some(p => p.formats?.includes(key)));
// Where a work area's links go: its own page, or straight to one project when the area names one.
const areaHref = (href, direct) => direct ? `/project/${direct}/` : href;
const nav = [...categories.map(([key,name,href,direct]) => [key,name,areaHref(href,direct),direct ? null : `${name} — Eren Çınar`])];
const icons = {
  'E-posta': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>',
  Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" class="dot"/></svg>',
  LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6S16 11.4 16 13v3"/></svg>'
};
const socials = () => `<ul class="socials">${site.contacts.filter(c => icons[c.label]).map(c => `<li><a href="${esc(c.href)}" aria-label="${esc(c.label)}"${c.href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${icons[c.label]}</a></li>`).join('')}</ul>`;
function picture(media, eager = false) {
  const src = media.src || media.image;
  return `<picture>${media.avif ? `<source type="image/avif" srcset="${esc(media.avif)}">` : ''}${media.webp ? `<source type="image/webp" srcset="${esc(media.webp)}">` : ''}<img src="${esc(src)}" alt="${esc(media.alt)}" ${media.srcset ? `srcset="${esc(media.srcset)}" sizes="${esc(media.sizes || '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw')}"` : ''} loading="${eager ? 'eager' : 'lazy'}" ${eager ? 'fetchpriority="high"' : ''} decoding="async" width="1200" height="1200" style="object-position:${esc(media.position || '50% 50%')}"></picture>`;
}
function ambient(src) { return `<video data-preview="${esc(src)}" muted playsinline loop preload="none" aria-hidden="true" tabindex="-1"></video>`; }
function page({title = site.title, description = site.description, route = '/', active = '', content, noindex = false, hero = false, ring = false}) {
  const canonical = site.url + route;
  return `<!doctype html>
<html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}">${noindex ? '<meta name="robots" content="noindex">' : ''}<link rel="canonical" href="${esc(canonical)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(site.name)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${site.url}/assets/images/og-cover.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Eren Çınar — Film, yapay zekâ ve yaratıcı yönetmenlik"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#F6F5F0"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="preload" href="/assets/fonts/work-sans-regular.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/css/style.css?v=${cssV}"><script>document.documentElement.classList.add('js');window.readyTimer=setTimeout(()=>document.documentElement.classList.add('ready'),2500)</script><script type="module" src="/js/main.js?v=${jsV}"></script></head><body${hero ? ' class="is-index"' : ring ? ' class="is-ring"' : ''}>
<a class="skip-link" href="#main">İçeriğe geç</a><header class="site-header"><div class="bar"><a class="wordmark" href="/" aria-label="Eren Çınar — ana sayfa">Eren Çınar</a><span></span><div class="bar-end"><a class="about-link" href="/about/"${active === 'about' ? ' aria-current="page"' : ''}>Hakkımda</a>${socials()}</div></div>${ring ? '' : `<div class="bar bar-2"><nav class="navigation" aria-label="Kategoriler">${nav.map(([key,label,href,navTitle]) => `<a href="${href}"${navTitle ? ` data-filter="${key}" data-title="${esc(navTitle)}"` : ''}${key === active ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('')}</nav>${hero ? '<label class="search"><span>Ara</span><input type="search" autocomplete="off" spellcheck="false" aria-label="İşlerde ara"></label>' : ''}</div>`}</header>${hero || ring ? `<div class="intro" hidden data-text="${esc(site.intro)}"><p class="intro-text" aria-hidden="true"></p><button type="button" class="intro-skip">Atla</button></div>` : ''}
<main id="main" tabindex="-1">${content}</main><footer class="site-footer"><p>© ${new Date().getFullYear()} Eren Çınar</p><a href="/contact/">İletişime geç</a></footer>
</body></html>`;
}
function initials(title) {
  return title.replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toLocaleUpperCase('tr');
}
const drift = [[0, 0], [12, 30], [-8, 12], [6, 42], [-14, 6], [10, 24], [-4, 36], [14, 10], [-10, 32], [4, 18]];
// Cards sit in staggered rows: five, then four set between them, then five again.
const rowCol = k => (k % 9 < 5 ? 1 + 2 * (k % 9) : 2 + 2 * (k % 9 - 5));
function card(project, index, activeKey, order = index) {
  const cats = project.formats || [];
  // Web sites and apps live only on their own category page, not on the home grid.
  const visible = activeKey === 'all' ? project.home !== false : cats.includes(activeKey);
  const thumb = project.placeholder ? `<span class="thumb-ph" aria-hidden="true"></span>` : picture(project, index < 8);
  const tags = (project.tags || []).map(t => `<li>${esc(t)}</li>`).join('');
  const [dx, dy] = drift[index % drift.length];
  const depth = 4 + (index * 7) % 11;
  return `<li class="work-item is-in" data-cats="${esc(cats.join(' '))}"${project.home === false ? ' data-home="false"' : ''} data-search="${esc([project.title, project.category, ...(project.tags || [])].join(' ').toLocaleLowerCase('tr'))}" style="--dx:${dx}px;--dy:${dy}px;--d:${depth}${visible ? `;--i:${order};--col:${rowCol(order)}` : ''}"${visible ? '' : ' hidden'}><a class="work-card" href="/project/${project.slug}/"><h2 class="work-title"><span class="work-title-in"><span class="work-no">${String(index + 1).padStart(2, '0')}.</span> ${esc(project.title)}</span></h2><span class="thumb${project.fit === 'contain' ? ' thumb--contain' : ''}" style="--rim:url(#rim-${project.slug})">${thumb}${project.previewVideo ? `<video data-hover="${esc(project.previewVideo)}" muted playsinline loop preload="none" aria-hidden="true" tabindex="-1"></video>` : ''}${cardRim(project.slug, index)}</span><p class="work-meta">${esc(project.category)}</p>${tags ? `<ul class="work-tags">${tags}</ul>` : ''}<span class="work-year">${esc(project.year || '')}</span></a></li>`;
}
function gallery(activeKey = 'all') {
  return `<h1 class="sr-only">Eren Çınar — ${esc(site.headline)}</h1><div class="gallery-shell"><ul class="work-grid" data-view="grid" aria-label="Seçili işler">${(() => { let n = 0; return projects.map((p, i) => card(p, i, activeKey, (activeKey === 'all' || p.formats?.includes(activeKey)) ? n++ : 0)).join(''); })()}</ul><p class="no-results" hidden>Bu aramaya uyan iş yok.</p></div>`;
}
// Caption under a film or image, with an optional link out (e.g. to play the game).
function caption(text, link) {
  if (!text && !link) return '';
  return `<figcaption>${text ? esc(text) : ''}${link ? ` <a class="play-link" href="${esc(link.href)}" target="_blank" rel="noopener">${esc(link.label || 'Aç')}</a>` : ''}</figcaption>`;
}
function mediaBlock(block) {
  // A set of images in their own proportions: the first wide, the rest two by two, one caption for all.
  if (block.type === 'gallery') return `<figure class="media-gallery${block.cols === 3 ? ' media-gallery--three' : ''}"><div class="gallery-grid">${block.items.map(item => item.tall ? picture(item).replace('<picture>', '<picture class="tall">') : picture(item)).join('')}</div>${caption(block.caption, block.link)}</figure>`;
  if (block.type === 'pair') return `<div class="media-pair">${block.items.map(item => `<figure class="media-block">${picture(item)}${item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : ''}</figure>`).join('')}</div>`;
  let media;
  if (block.type === 'video') media = `<video controls playsinline preload="none"${block.poster ? ` poster="${esc(block.poster)}"` : ''} aria-label="${esc(block.title || 'Proje filmi')}"><source src="${esc(block.src)}" type="${esc(block.mime || 'video/mp4')}">${block.captions ? `<track kind="captions" src="${esc(block.captions)}" srclang="${esc(block.captionsLanguage || 'tr')}" label="${esc(block.captionsLabel || 'Türkçe')}" default>` : ''}<p><a href="${esc(block.src)}">Filmi indir</a></p></video>`;
  else media = picture(block);
  return `<figure class="media-block${block.fit === 'contain' ? ' media-block--contain' : ''}">${media}${caption(block.caption, block.link)}</figure>`;
}
// Pencil layout sheet behind the home circle: sketchy rings, frame ticks, centre cross and
// registration marks, the way an animator roughs out a drawing before inking it.
// The reel's edge: a slightly uneven, hand-cut circle with soft corners, like a crater rim.
// Points as [angle, radius share]; seeded so every build gives the same shape.
// Uneven, hand-cut circles. Each seed gives its own tilt and bumps; the home reel uses seed 7.
function makeRim(seed, plain = false) {
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  const [a0, p0, a1, p1, p2] = plain ? [0, 0, 0.022, 1, 2.4] : [0.02 + 0.04 * (rnd() + 0.5), 6 * rnd(), 0.015 + 0.02 * (rnd() + 0.5), 6 * rnd(), 6 * rnd()];
  return Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2;
    return [a, 1 + a0 * Math.sin(2 * a + p0) + a1 * Math.sin(3 * a + p1) + 0.012 * Math.sin(5 * a + p2) + 0.016 * rnd()];
  });
}
const rim = makeRim(7, true);
const rimPath = (cx, cy, r, turn = 0, wob = 0, pts = rim) => pts.map(([a, k], i) => {
  const rr = r * k * 0.97 + wob * Math.sin(7 * a + turn * 3);
  const x = cx + rr * Math.cos(a + turn), y = cy + rr * Math.sin(a + turn);
  return `${i ? 'L' : 'M'}${x.toFixed(3)} ${y.toFixed(3)}`;
}).join('') + 'Z';
// A card's own circle: the image is clipped to it and two pencil strokes trace its edge.
function cardRim(slug, index) {
  const pts = makeRim(index * 7919 + 101);
  const shape = rimPath(0.5, 0.5, 0.5, 0, 0, pts);
  return `<svg class="thumb-rim" viewBox="0 0 1 1" aria-hidden="true" focusable="false"><clipPath id="rim-${slug}" clipPathUnits="objectBoundingBox"><path d="${shape}"/></clipPath><path d="${rimPath(0.5, 0.5, 0.505, 0, 0, pts)}"/><path d="${rimPath(0.503, 0.497, 0.51, 0.03, 0.004, pts)}"/></svg>`;
}
function sketch(keys) {
  const n = keys.length;
  const C = 600, R = 500, P = v => v.toFixed(1);
  const rings = [[0, 0, 497, 12], [3, -2, 504, 131], [-2, 3, 509, 247]]
    .map(([dx, dy, r, rot], i) => `<circle class="sk-line" style="--k:${i}" cx="${C + dx}" cy="${C + dy}" r="${r}" pathLength="1" transform="rotate(${rot} ${C} ${C})"/>`).join('');
  let ticks = '';
  for (let i = 0; i < 48; i++) {
    const a = (i * 7.5 - 90) * Math.PI / 180, long = i % 4 === 2, r1 = 522, r2 = long ? 548 : 532;
    ticks += `<line x1="${P(C + r1 * Math.cos(a))}" y1="${P(C + r1 * Math.sin(a))}" x2="${P(C + r2 * Math.cos(a))}" y2="${P(C + r2 * Math.sin(a))}"/>`;
  }
  // Frame numbers sit between the work areas so they never touch a label.
  const nums = Array.from({ length: n }, (_, i) => {
    const a = (-90 + (i + 0.5) * 360 / n) * Math.PI / 180;
    return `<text x="${P(C + 572 * Math.cos(a))}" y="${P(C + 572 * Math.sin(a) + 5)}">${String((i + 1) * 4).padStart(2, '0')}</text>`;
  }).join('');
  const edge = [[0, 0, 0, 0, 4], [2, -1, 0.02, 4, 5]]
    .map(([dx, dy, turn, wob, k]) => `<path class="sk-line sk-edge" style="--k:${k}" pathLength="1" d="${rimPath(C + dx, C + dy, 304, turn, wob)}"/>`).join('');
  // A loose web out of the reel: one thread to each work area, faint short strands between them,
  // and a few cross strands linking neighbours. Seeded so the drawing stays the same between builds.
  let ws = 11; const wr = () => (ws = (ws * 16807) % 2147483647) / 2147483647;
  const pt = (deg, r) => { const a = deg * Math.PI / 180; return `${P(C + r * Math.cos(a))} ${P(C + r * Math.sin(a))}`; };
  const threads = keys.map((key, i) => {
    const deg = -90 + i * 360 / n;
    return `<path class="sk-line sk-thread" data-key="${key}" style="--k:${6 + i * 0.3}" pathLength="1" d="M${pt(deg, 316)}L${pt(deg + 1.2, 380)}L${pt(deg, 452)}"/>`;
  }).join('');
  const spokes = [];
  for (let i = 0; i < n; i++) for (const f of [0.33, 0.67]) spokes.push(-90 + (i + f + (wr() - 0.5) * 0.12) * 360 / n);
  const strands = spokes.map((deg, j) => `<path class="sk-line sk-strand" style="--k:${7 + j * 0.15}" pathLength="1" d="M${pt(deg, 314)}L${pt(deg + (wr() - 0.5) * 3, 350 + wr() * 110)}"/>`).join('');
  const all = [...keys.map((_, i) => -90 + i * 360 / n), ...spokes].sort((a, b) => a - b);
  const links = all.map((deg, j) => {
    if (j % 2) return '';
    const next = all[(j + 1) % all.length] + (j + 1 === all.length ? 360 : 0), r = 345 + wr() * 40;
    return `<path class="sk-line sk-strand" style="--k:${8 + j * 0.1}" pathLength="1" d="M${pt(deg, r)}Q${pt((deg + next) / 2, r - 6)} ${pt(next, r + (wr() - 0.5) * 16)}"/>`;
  }).join('');
  const cross = `<path class="sk-line sk-cross" style="--k:3" pathLength="1" d="M40 ${C}H285M915 ${C}H1160M${C} 40V285M${C} 915V1160"/>`;
  const reg = [[70, 70], [1130, 70], [70, 1130], [1130, 1130]]
    .map(([x, y]) => `<g class="sk-reg"><circle cx="${x}" cy="${y}" r="13"/><path d="M${x - 24} ${y}H${x + 24}M${x} ${y - 24}V${y + 24}"/></g>`).join('');
  return `<svg class="ring-sketch" viewBox="0 0 1200 1200" aria-hidden="true" focusable="false"><defs><filter id="pencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="wobble"/><feDisplacementMap in="SourceGraphic" in2="wobble" scale="7" result="hand"/><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="9" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.5 1.35" result="graphite"/><feComposite in="hand" in2="graphite" operator="in"/></filter></defs><g filter="url(#pencil)">${rings}${edge}<g class="sk-web">${strands}${links}${threads}</g>${cross}<g class="sk-ticks">${ticks}</g>${reg}</g><g class="sk-nums">${nums}</g></svg>`;
}
// Home: the work areas sit on a circle; hovering one shows a cover from it in the middle.
function ring() {
  const items = categories.map(([key, name, base, direct], i) => {
    const href = areaHref(base, direct);
    const list = projects.filter(p => p.formats?.includes(key));
    const cover = list.find(p => !p.placeholder);
    return { key, name, href, count: list.length, cover, angle: -90 + i * 360 / categories.length, i };
  });
  return `<h1 class="sr-only">Eren Çınar — ${esc(site.headline)}</h1><div class="ring">${sketch(items.map(it => it.key))}<svg class="rim-defs" width="0" height="0" aria-hidden="true" focusable="false"><clipPath id="reel-rim" clipPathUnits="objectBoundingBox"><path d="${rimPath(0.5, 0.5, 0.5)}"/></clipPath></svg><div class="ring-centre" aria-hidden="true"><video class="ring-reel" data-src="/assets/videos/showreel.mp4" poster="/assets/images/showreel.jpg" muted loop playsinline preload="none" tabindex="-1"></video>${items.map(it => it.cover ? `<img data-key="${it.key}" src="${esc(it.cover.image)}" alt="" loading="lazy">` : '').join('')}</div><nav aria-label="İş alanları"><ul>${items.map(it => `<li style="--ang:${it.angle}deg;--i:${it.i}"><a href="${it.href}" data-key="${it.key}"><span class="ring-name">${esc(it.name)}</span> <span class="ring-count">${it.count}</span></a></li>`).join('')}</ul></nav></div>`;
}
const pages = new Map();
// The sky behind the home circle, drawn in pencil: graphite specks, little crosses, hand-drawn stars
// and a few small planets, all wobbled and grained like the ring sketch. Seeded so every build draws the same sky.
function stars() {
  let seed = 23; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const f = v => v.toFixed(1);
  const spots = []; // keep shapes apart and out of the circle's centre
  const place = (gap) => {
    for (let k = 0; k < 40; k++) {
      const x = 40 + r() * 1520, y = 40 + r() * 920;
      if (Math.hypot((x - 800) / 1.3, y - 500) < 310) continue;
      if (spots.some(([a, b]) => Math.hypot(a - x, b - y) < gap)) continue;
      spots.push([x, y]); return [x, y];
    }
    return null;
  };
  const tw = () => r() < 0.3 ? ` class="tw" style="--t:${f(2.5 + r() * 3)}s"` : '';
  let specks = '', lines = '';
  for (let i = 0; i < 90; i++) { const p = place(18); if (!p) continue;
    specks += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${(0.7 + r() * 1.3).toFixed(2)}" opacity="${(0.35 + r() * 0.45).toFixed(2)}"/>`; }
  for (let i = 0; i < 16; i++) { const p = place(60); if (!p) continue; const [x, y] = p, k = 4 + r() * 5, t = (r() - 0.5) * 0.5;
    lines += `<path${tw()} d="M${f(x - k)} ${f(y + t * k)}L${f(x + k)} ${f(y - t * k)}M${f(x + t * k)} ${f(y - k)}L${f(x - t * k)} ${f(y + k)}"/>`; }
  for (let i = 0; i < 9; i++) { const p = place(90); if (!p) continue; const [x, y] = p, R = 6 + r() * 6, rot = r() * Math.PI;
    let d = ''; for (let j = 0; j <= 10; j++) { const a = rot + j * Math.PI / 5, rr = (j % 2 ? R * 0.42 : R) * (0.9 + r() * 0.2);
      d += `${j ? 'L' : 'M'}${f(x + rr * Math.cos(a))} ${f(y + rr * Math.sin(a))}`; }
    lines += `<path${tw()} d="${d}"/>`; }
  for (let i = 0; i < 4; i++) { const p = place(140); if (!p) continue; const [x, y] = p, R = 5 + r() * 6;
    lines += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R)}"/><circle cx="${f(x + 0.8)}" cy="${f(y - 0.6)}" r="${f(R * 1.04)}" opacity=".5"/>`;
    if (i % 2 === 0) lines += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(R * 2)}" ry="${f(R * 0.55)}" transform="rotate(${Math.round(-25 + r() * 20)} ${f(x)} ${f(y)})"/>`; }
  return `<svg class="sky" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><filter id="graphite" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="wobble"/><feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.5" result="hand"/><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="1" seed="11" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.6 1.3" result="tooth"/><feComposite in="hand" in2="tooth" operator="in"/></filter></defs><g filter="url(#graphite)"><g class="sky-specks">${specks}</g><g class="sky-lines">${lines}</g></g></svg>`;
}
pages.set('/', page({active:'all',ring:true,content:stars() + ring() + '<p class="ring-line">Eğitim için animasyon, oyun ve simülasyon üretiyorum.</p>'}));
for (const [key,name,href] of categories) pages.set(href, page({title:`${name} — Eren Çınar`,route:href,active:key,hero:true,content:gallery(key)}));
pages.set('/about/', page({title:'Hakkımda — Eren Çınar',route:'/about/',active:'about',content:`<section class="about-page" aria-labelledby="about-heading"><h1 class="page-title" id="about-heading">Hakkımda</h1><div class="about-grid"><figure class="portrait">${picture(site.portrait)}${site.portrait.placeholder ? '<figcaption>Portre yakında</figcaption>' : ''}</figure><div class="about-copy"><p class="intro-text">${esc(site.about)}</p><div class="about-body">${(site.aboutParagraphs || []).map(text => `<p>${esc(text)}</p>`).join('')}</div><section class="disciplines" aria-labelledby="disciplines-heading"><h2 class="eyebrow" id="disciplines-heading">Çalışma alanları</h2><ul>${site.disciplines.map(d=>`<li>${esc(d)}</li>`).join('')}</ul><a class="text-link" href="/contact/">Birlikte anlamlı işler üretelim</a></section></div></div></section>`}));
pages.set('/contact/',page({title:'İletişim — Eren Çınar',route:'/contact/',active:'contact',content:`<section class="page-intro contact-intro"><h1 class="page-title">İletişim</h1></section><div class="contact-list">${site.contacts.map(c=>`<div class="contact-row"><span class="eyebrow">${esc(c.label)}</span><a href="${esc(c.href)}"${c.href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(c.text)}${c.placeholder ? '<span class="sr-only"> (örnek bağlantı)</span>' : ''}</a></div>`).join('')}${site.contacts.some(c=>c.placeholder) ? '<p class="contact-note">İletişim bilgileri güncelleniyor. Bu bağlantılar şimdilik örnektir.</p>' : ''}</div>`}));
// The watchable film (or the short clip, or the cover) sits under the project text.
function watch(p) {
  const src = p.video || p.previewVideo;
  if (src) return `<figure class="watch"><video controls playsinline preload="metadata" poster="${esc(p.videoPoster || p.image)}" aria-label="${esc(p.title)} videosu"><source src="${esc(src)}" type="video/mp4"></video>${caption(p.videoCaption, p.videoLink)}</figure>`;
  if (!p.placeholder) return `<figure class="watch">${picture(p, false)}</figure>`;
  return '';
}
projects.forEach((p,i) => {
  const next = projects[(i+1)%projects.length];
  pages.set(`/project/${p.slug}/`,page({title:`${p.title} — Eren Çınar`,description:p.description,route:`/project/${p.slug}/`,active:categories.find(c => c[3] === p.slug)?.[0] || '',content:`<section class="project-info"><dl class="project-meta"><div><dt>Alan</dt><dd>${esc(p.category)}</dd></div><div><dt>Odak</dt><dd>${esc(p.role)}</dd></div>${p.year ? `<div><dt>Yıl</dt><dd>${esc(p.year)}</dd></div>` : ''}${p.tags?.length ? `<div><dt>Etiketler</dt><dd><ul class="tag-list">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul></dd></div>` : ''}${p.tools?.length ? `<div><dt>Araçlar</dt><dd><ul class="tag-list">${p.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul></dd></div>` : ''}<div><dd><a class="text-link" href="/">Tüm işler</a></dd></div></dl><div><h1>${esc(p.title)}</h1><p class="description">${esc(p.description)}</p>${watch(p)}</div></section>${p.media.map(mediaBlock).join('')}<a class="next-project" href="/project/${next.slug}/"><span class="eyebrow">Sonraki proje</span><strong>${esc(next.title)}</strong></a>`}));
});
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const dir of ['assets','css']) await cp(path.join(root,dir),path.join(out,dir),{recursive:true});
await mkdir(path.join(out,'js'),{recursive:true});
await cp(path.join(root,'js/main.js'),path.join(out,'js/main.js'));
for (const [route,html] of pages) {
  const dir = path.join(out,route);
  await mkdir(dir,{recursive:true});
  await writeFile(path.join(dir,'index.html'),html);
}
await writeFile(path.join(out,'404.html'),page({title:'Sayfa bulunamadı — Eren Çınar',noindex:true,active:'',route:'/404',content:'<section class="page-intro not-found"><p class="eyebrow">404 / BULUNAMADI</p><div><h1>Kadrajın dışında.</h1><p>Aradığınız sayfa bulunamadı.</p><a class="text-link" href="/">Seçili işlere dön</a></div></section>'}));
await writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages.keys()].map(route=>`<url><loc>${site.url}${route}</loc></url>`).join('')}</urlset>`);
await writeFile(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
await cp(path.join(root,'_headers'),path.join(out,'_headers'));
console.log(`Built ${pages.size} pages + 404 in dist/ (no runtime dependencies).`);
