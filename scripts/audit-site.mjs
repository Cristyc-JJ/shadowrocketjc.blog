import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const errors = [];
const warnings = [];

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ does not exist. Run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(distDir);
console.log(`Found ${htmlFiles.length} HTML pages in dist/.`);

const requiredFiles = [
  'robots.txt',
  'rss.xml',
  'sitemap.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'favicon.svg',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'brand/logo.svg',
  'brand/logo.png',
  'images/hero-light-orbit.svg',
  'images/og-cover.png',
  'images/brands/bianyuanjiedian.webp',
  'images/brands/jilianyun.webp',
  'images/brands/guangnianti.webp',
  'images/brands/sujie.webp',
  'images/brands/kuaili.webp',
  'images/brands/kexinyun.webp',
  'images/brands/yunjiexian.webp',
  'images/brands/dalaoyun.webp',
  'images/brands/huanqiuti.webp',
  'images/brands/shandianshu.webp',
  'images/brands/liulianyun.webp',
  'images/brands/shenxingjiasu.webp',
  'pagefind/pagefind-ui.js',
  '7d473ddc95464c2786871b53f96a41b3.txt',
];

for (const rf of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, rf))) {
    errors.push(`Missing required file: dist/${rf}`);
  }
}

let internalLinksChecked = 0;
let affiliateLinksChecked = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');

  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`[${rel}] Missing <title>`);
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) errors.push(`[${rel}] Missing meta description`);
  if (!/<link\s+rel="canonical"\s+href="https:\/\/shadowrocketjc\.blog[^"]*"/i.test(html)) {
    errors.push(`[${rel}] Missing or invalid canonical link`);
  }
  if (!/<h1[\s>]/i.test(html)) errors.push(`[${rel}] Missing <h1>`);
  if (/localhost:\d+/i.test(html)) errors.push(`[${rel}] Found localhost leak in HTML`);
  if (rel !== '404.html' && /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
    errors.push(`[${rel}] Unexpected noindex meta tag on indexable page`);
  }

  // JSON-LD check
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    errors.push(`[${rel}] Missing JSON-LD`);
  } else {
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (parsed['@type'] === 'AggregateRating' || parsed['@type'] === 'Review') {
          errors.push(`[${rel}] Forbidden AggregateRating/Review schema`);
        }
      } catch (e) {
        errors.push(`[${rel}] Invalid JSON-LD: ${e.message}`);
      }
    }
  }

  // img alt check
  const imgTags = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgTags) {
    if (!/\balt="/i.test(m[1])) {
      errors.push(`[${rel}] <img> missing alt attribute: ${m[0].slice(0, 80)}`);
    }
  }

  // Internal link check
  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/gi)];
  for (const m of hrefMatches) {
    const target = m[1];
    if (target.startsWith('/_astro/') || target.startsWith('/pagefind/')) continue;
    internalLinksChecked++;
    const clean = target.replace(/^\//, '');
    const asFile = path.join(distDir, clean);
    const asDirIndex = path.join(distDir, clean, 'index.html');
    if (!fs.existsSync(asFile) && !fs.existsSync(asDirIndex)) {
      errors.push(`[${rel}] Broken internal link: ${target}`);
    }
  }

  // Affiliate external link rel check
  const extLinks = [...html.matchAll(/<a\b([^>]*href="https?:\/\/[^"]*aff\.[^"]*"[^>]*)>/gi)];
  for (const m of extLinks) {
    affiliateLinksChecked++;
    const attrs = m[1];
    if (!/target="_blank"/i.test(attrs)) {
      errors.push(`[${rel}] Affiliate link missing target="_blank": ${attrs.slice(0, 80)}`);
    }
    if (!/rel="[^"]*nofollow[^"]*"/i.test(attrs) || !/rel="[^"]*sponsored[^"]*"/i.test(attrs) || !/rel="[^"]*noopener[^"]*"/i.test(attrs)) {
      errors.push(`[${rel}] Affiliate link missing rel="nofollow sponsored noopener": ${attrs.slice(0, 80)}`);
    }
  }
}

const sitemapPath = path.join(distDir, 'sitemap-0.xml');
let sitemapCount = 0;
if (fs.existsSync(sitemapPath)) {
  const sm = fs.readFileSync(sitemapPath, 'utf-8');
  if (/localhost/i.test(sm)) errors.push('localhost found in sitemap-0.xml');
  sitemapCount = (sm.match(/<loc>/g) || []).length;
  console.log(`Sitemap URLs in sitemap-0.xml: ${sitemapCount}`);
}

console.log(`Internal links checked: ${internalLinksChecked}`);
console.log(`Affiliate links checked: ${affiliateLinksChecked}`);
console.log(`Errors: ${errors.length}, Warnings: ${warnings.length}`);
if (warnings.length) console.warn('Warnings:\n' + warnings.join('\n'));
if (errors.length) {
  console.error('Errors:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('AUDIT PASSED SUCCESSFULLY!');
