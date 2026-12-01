// stamp-titanium.mjs — site.config.mjs + templates/titanium.* -> dist/<slug>/ (self-contained, deploy as-is)
import config from './site.config.mjs';
import { page } from './templates/titanium.mjs';
import { mkdirSync, writeFileSync, copyFileSync, cpSync } from 'node:fs';
const out = `dist/${config.slug}`;
mkdirSync(`${out}/assets`, { recursive: true });
mkdirSync(`${out}/_shared`, { recursive: true });
writeFileSync(`${out}/index.html`, page(config));
copyFileSync('templates/titanium.css', `${out}/assets/site.css`);
copyFileSync('templates/titanium.js', `${out}/assets/site.js`);
copyFileSync('engine/premium2.css', `${out}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `${out}/_shared/premium2.js`);
cpSync(`work/${config.slug}`, `${out}/assets`, { recursive: true });
console.log(`stamped ${out}/index.html`);
