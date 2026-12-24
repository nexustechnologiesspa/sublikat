// Último paso de `npm run build`: deja escrita la página completa en dist/index.html.
//
//   1. Mete el HTML ya dibujado dentro de #root: se ve sin esperar al JavaScript.
//   2. Mete el CSS dentro del HTML: un viaje menos a la red antes de pintar.
//   3. Pide las dos fuentes de la portada por adelantado.
//   4. Baja la prioridad del JavaScript para que la foto de portada llegue antes.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(RAIZ, 'dist');
const { render } = await import(
  pathToFileURL(join(RAIZ, 'node_modules/.prerender/entry-server.js')).href
);

// `() => texto` en los reemplazos: evita que un `$&` del contenido se interprete.
function reemplazar(html, buscado, texto) {
  if (html.search(buscado) === -1) throw new Error(`prerender: no se encontró ${buscado}`);
  return html.replace(buscado, () => texto);
}

let html = await readFile(join(DIST, 'index.html'), 'utf8');
const archivos = await readdir(join(DIST, 'assets'));

const enlaceCss = html.match(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/);
if (!enlaceCss) throw new Error('prerender: no se encontró la hoja de estilos');
const css = (await readFile(join(DIST, enlaceCss[1]), 'utf8')).trim();
html = reemplazar(html, enlaceCss[0], `<style>${css}</style>`);

const fuentes = ['nunito', 'fraunces'].map((nombre) => {
  const archivo = archivos.find((a) => new RegExp(`^${nombre}-[\\w-]{8}\\.woff2$`).test(a));
  if (!archivo) throw new Error(`prerender: falta la fuente ${nombre}`);
  return `<link rel="preload" href="/assets/${archivo}" as="font" type="font/woff2" crossorigin />`;
});
html = reemplazar(html, /<title>/, `${fuentes.join('\n    ')}\n    <title>`);
html = reemplazar(html, /<script type="module"/, '<script type="module" fetchpriority="low"');

const app = render();
for (const [, url] of app.matchAll(/(?:src|srcSet)="([^"]+)"/g)) {
  for (const parte of url.startsWith('data:') ? [] : url.split(', ')) {
    const archivo = parte.split(' ')[0].replace('/assets/', '');
    if (!archivos.includes(archivo)) throw new Error(`prerender: ${parte} no está en dist`);
  }
}
html = reemplazar(html, '<div id="root"></div>', `<div id="root">${app}</div>`);

await writeFile(join(DIST, 'index.html'), html);
console.log(`prerender: dist/index.html listo (${(html.length / 1024).toFixed(0)} KB)`);
