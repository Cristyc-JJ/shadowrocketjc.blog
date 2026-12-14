import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const srcSitemap = path.join(distDir, 'sitemap-0.xml');
const destSitemap = path.join(distDir, 'sitemap.xml');

if (fs.existsSync(srcSitemap)) {
  fs.copyFileSync(srcSitemap, destSitemap);
  console.log('Generated dist/sitemap.xml from dist/sitemap-0.xml');
} else {
  console.error('WARNING: dist/sitemap-0.xml not found');
  process.exit(1);
}
