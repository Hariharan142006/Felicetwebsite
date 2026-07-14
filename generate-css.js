/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');

const srcCssPath = 'c:/antigravity/Felicet/felicet-web/app/our-businesses/construction-management/page.module.css';
const cssContent = fs.readFileSync(srcCssPath, 'utf8');

// Port Construction CSS
const portCss = cssContent
  .replace(/rgba\(58,123,213,/g, 'rgba(30,58,138,')
  .replace(/#3A7BD5/g, '#1E3A8A')
  .replace(/#5A9BF5/g, '#3B82F6')
  .replace('CONSTRUCTION MANAGEMENT', 'PORT CONSTRUCTION');
fs.mkdirSync('c:/antigravity/Felicet/felicet-web/app/our-businesses/port', { recursive: true });
fs.writeFileSync('c:/antigravity/Felicet/felicet-web/app/our-businesses/port/page.module.css', portCss);

// Industrial Equipment CSS
const equipCss = cssContent
  .replace(/rgba\(58,123,213,/g, 'rgba(180,83,9,')
  .replace(/#3A7BD5/g, '#B45309')
  .replace(/#5A9BF5/g, '#D97706')
  .replace('CONSTRUCTION MANAGEMENT', 'INDUSTRIAL EQUIPMENT');
fs.mkdirSync('c:/antigravity/Felicet/felicet-web/app/our-businesses/industrial-equipment', { recursive: true });
fs.writeFileSync('c:/antigravity/Felicet/felicet-web/app/our-businesses/industrial-equipment/page.module.css', equipCss);

// Industrial Tools CSS
const toolsCss = cssContent
  .replace(/rgba\(58,123,213,/g, 'rgba(75,85,99,')
  .replace(/#3A7BD5/g, '#4B5563')
  .replace(/#5A9BF5/g, '#6B7280')
  .replace('CONSTRUCTION MANAGEMENT', 'INDUSTRIAL TOOLS');
fs.mkdirSync('c:/antigravity/Felicet/felicet-web/app/our-businesses/industrial-tools', { recursive: true });
fs.writeFileSync('c:/antigravity/Felicet/felicet-web/app/our-businesses/industrial-tools/page.module.css', toolsCss);

console.log('CSS files generated.');
