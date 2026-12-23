import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

// Las etiquetas og:image / og:url necesitan una URL absoluta. En Vercel se toma la del
// propio despliegue (producción o prueba), para que la vista previa funcione también
// mientras el dominio definitivo no esté activo. Fuera de Vercel se usa sublikat.cl.
function siteUrlEnHtml() {
  const host =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      : process.env.VERCEL_URL;
  const siteUrl = host ? `https://${host}` : 'https://sublikat.cl';

  return {
    name: 'site-url-en-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%SITE_URL%', siteUrl)
    }
  };
}

export default defineConfig({
  plugins: [react(), siteUrlEnHtml()],
  publicDir: 'public',
  css: {
    postcss: {
      plugins: [tailwindcss({ content: ['./index.html', './src/**/*.{js,jsx}'] })]
    }
  },
  build: {
    // Que funcione también en teléfonos con el navegador sin actualizar.
    target: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'],
    // Ninguna imagen se incrusta como data URI: las variantes AVIF/WebP de 480 px pesan ~4 KB
    // y, incrustadas, engordarían el JS que se descarga siempre y perderían el lazy loading.
    assetsInlineLimit: 0
    // Los archivos salen con hash en el nombre: así vercel.json puede dejarlos
    // guardados un año en el teléfono sin riesgo de mostrar una versión vieja.
  }
});
