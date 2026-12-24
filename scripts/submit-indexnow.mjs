import fs from 'node:fs';
import path from 'node:path';

const HOST = 'shadowrocketjc.blog';
const KEY = '7d473ddc95464c2786871b53f96a41b3';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist', 'sitemap-0.xml');
const ENDPOINT = 'https://api.indexnow.org/indexnow';

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error(`ERROR: ${SITEMAP_PATH} not found. Run "npm run build" first.`);
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urlList = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))];

if (urlList.length === 0) {
  console.error('ERROR: No URLs found in sitemap.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow (${ENDPOINT})...`);
const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`HTTP ${res.status} ${res.statusText}`);
if (text) console.log(text);

if (!res.ok) {
  process.exit(1);
}
console.log('IndexNow submission succeeded.');
