import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { projects, categories as allCategories } from '../js/projects.js';
import { site } from '../js/site.js';
const read = route => readFile(new URL(`../dist/${route}`,import.meta.url),'utf8');
const categories=allCategories.filter(([key])=>projects.some(p=>p.formats?.includes(key))).map(([key,,href,direct])=>[href.replaceAll('/',''),key,direct]);
const routes=['index.html',...categories.map(([dir])=>`${dir}/index.html`),'about/index.html','contact/index.html',...projects.map(p=>`project/${p.slug}/index.html`)];
test('all public pages have unique SEO metadata, semantic headings and valid local assets', async()=>{
  const titles=new Set();
  for(const route of routes){
    const html=await read(route);
    assert.equal((html.match(/<h1\b/g)||[]).length,1,route);
    assert.match(html,/<main id="main"/);
    assert.match(html,/<meta name="description" content="[^"]+"/);
    assert.match(html,/<link rel="canonical" href="https:\/\/erencinar.com\//);
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    for(const [,url] of html.matchAll(/(?:src|href)="(\/[^"?#]*)"/g)){
      const file=url.endsWith('/')?`${url}index.html`:url;
      await access(new URL(`../dist${file}`,import.meta.url));
    }
  }
  assert.equal(titles.size,routes.length);
});
test('filters show the expected project groups',async()=>{
  const home=await read('index.html');
  for (const [file,,direct] of categories) { const to=direct?`project/${direct}`:file; assert.ok(home.includes(`<a href="/${to}/" data-key=`),`home ring links to /${to}/`); }
  assert.ok(projects.every(p=>p.formats?.length && p.formats.every(f=>allCategories.some(([key])=>key===f))),'every project needs a known category');
  for(const [file,group] of categories){
    const html=await read(`${file}/index.html`);
    const cards=[...html.matchAll(/<li class="work-item[^"]*"[^>]*?(\shidden)?><a class="work-card" href="\/project\/([^/]+)\//g)].filter(m=>!m[1]).map(m=>m[2]);
    assert.deepEqual(cards,projects.filter(p=>p.formats?.includes(group)).map(p=>p.slug));
  }
});
test('each project has a working next project and no invented year',async()=>{
  for(const [i,p] of projects.entries()){
    const html=await read(`project/${p.slug}/index.html`);
    assert.ok(html.includes(`class="next-project" href="/project/${projects[(i+1)%projects.length].slug}/"`));
    if(!p.year) assert.ok(!html.includes('<dt>Yıl</dt>'));
  }
});
test('sitemap covers all public routes; 404 is noindex; sharing image exists',async()=>{
  const sitemap=await read('sitemap.xml');
  assert.equal((sitemap.match(/<loc>/g)||[]).length,3+categories.length+projects.length);
  assert.ok(sitemap.includes(site.url+`/project/${projects[0].slug}/`));
  assert.match(await read('404.html'),/<meta name="robots" content="noindex">/);
  await access(new URL('../dist/assets/images/og-cover.png',import.meta.url));
});
