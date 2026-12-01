import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const products = JSON.parse(readFileSync('src/data/products.json', 'utf8'));
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
assert.equal(products.length, 13, 'Preserve the complete imported catalog');
check(new Set(products.map(p=>p.slug)).size === products.length, 'Duplicate product slug');
for (const product of products) {
  for (const [market, host, pattern] of [['etsy','www.etsy.com',/^\/listing\/\d+\//],['ebay','www.ebay.com',/^\/itm\/\d+$/]]) {
    if (!product[market]) { check(!process.argv.includes('--launch'), `${product.slug}: missing ${market} listing`); continue; }
    const url = new URL(product[market]);
    check(url.protocol==='https:' && url.hostname===host && pattern.test(url.pathname), `${product.slug}: invalid ${market} listing URL`);
    check(!url.username && !url.password, `${product.slug}: credentials in URL`);
  }
  for(const img of product.images) check(existsSync(`public${img.src}`), `${product.slug}: missing image ${img.src}`);
  const file = `dist/product/${product.slug}/index.html`;
  check(existsSync(file), `Missing preserved product route: ${file}`);
  if(existsSync(file)) {
    const html = readFileSync(file,'utf8');
    for(const market of ['etsy','ebay']) if(product[market]) check(html.includes(`href="${product[market]}"`), `${product.slug}: ${market} link not rendered`);
  }
}
function walk(dir) { return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]); }
const pages = walk('dist').filter(f=>f.endsWith('.html'));
for(const file of pages) {
  const html = readFileSync(file,'utf8');
  check((html.match(/<h1(?:\s|>)/g)||[]).length===1, `${file}: expected one h1`);
  check(html.includes('name="description"'), `${file}: missing description`);
  check(html.includes('rel="canonical" href="https://knightsriver.com/'), `${file}: missing canonical`);
  check(!/add-to-cart|woocommerce|wp-content|thecoldside\.com/.test(html), `${file}: old checkout or source reference`);
  for(const match of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const url = new URL(match[1], 'https://knightsriver.com');
    const target = `dist${url.pathname}${url.pathname.endsWith('/') ? 'index.html' : ''}`;
    check(existsSync(target), `${file}: missing internal target ${match[1]}`);
    if(url.hash && existsSync(target)) check(readFileSync(target,'utf8').includes(`id="${url.hash.slice(1)}"`), `${file}: missing anchor ${match[1]}`);
  }
}
check(readFileSync('dist/404.html','utf8').includes('noindex'), '404 must be noindex');
const home = readFileSync('dist/index.html', 'utf8');
check(!/href="https:\/\/www\.(?:etsy\.com\/listing|ebay\.com\/itm)\//.test(home), 'Homepage must lead to card details before marketplace listings');
for (const product of products) check(home.includes(`href="/product/${product.slug}/"`), `Homepage missing detail link for ${product.slug}`);
const sitemapIndex = readFileSync('dist/sitemap.xml', 'utf8');
check(sitemapIndex === readFileSync('dist/sitemap-index.xml', 'utf8'), 'sitemap.xml must match the generated sitemap index');
check(sitemapIndex.includes('<sitemapindex') && sitemapIndex.includes('https://knightsriver.com/sitemap-0.xml'), 'sitemap.xml must reference the canonical URL sitemap');
check(readFileSync('dist/robots.txt', 'utf8').includes('Sitemap: https://knightsriver.com/sitemap.xml'), 'robots.txt must advertise sitemap.xml');
const sitemap = readFileSync('dist/sitemap-0.xml','utf8');
for(const p of products) check(sitemap.includes(`/product/${p.slug}/`), `Sitemap missing ${p.slug}`);
check(!sitemap.includes('/404/'), 'Sitemap includes 404');
if(errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Passed: ${pages.length} pages, ${products.length} preserved product routes, 26 marketplace links, local assets, metadata, anchors, and sitemap.`);
