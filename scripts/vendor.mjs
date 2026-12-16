import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('vendor', { recursive: true });
for (const file of ['pdf.min.mjs', 'pdf.worker.min.mjs']) {
  copyFileSync('node_modules/pdfjs-dist/legacy/build/' + file, 'vendor/' + file);
}
copyFileSync('node_modules/pdf-lib/dist/pdf-lib.min.js', 'vendor/pdf-lib.min.js');
for (const pkg of ['pdfjs-dist','pdf-lib']) {
  copyFileSync('node_modules/' + pkg + (pkg === 'pdf-lib' ? '/LICENSE.md' : '/LICENSE'), 'vendor/' + pkg + '.LICENSE');
}
