/**
 * Imagen del gato de Sublikat presentando cada producto (mockup).
 *
 * Los maestros viven en `assets/gato/catalogo/<producto>.jpg` y se publican las
 * variantes `-480`, `-720` y `-960` en AVIF y WebP (`npm run fotos`). La tarjeta muestra al gato con el producto
 * y, al pasar el mouse o enfocar la tarjeta, deja ver la foto real del producto.
 * Si un producto aún no tiene imagen del gato, la tarjeta muestra solo la foto.
 */
const variantes = import.meta.glob('../../../assets/gato/catalogo/*-{480,720,960}.{avif,webp}', {
  eager: true,
  import: 'default'
});
const ANCHOS = [480, 720, 960];

const url = (nombre, ancho, formato) =>
  variantes[`../../../assets/gato/catalogo/${nombre}-${ancho}.${formato}`];
const srcSet = (nombre, formato) =>
  ANCHOS.map((ancho) => `${url(nombre, ancho, formato)} ${ancho}w`).join(', ');

export function getCatImage(product) {
  const nombre = product.dataOdId.replace(/^producto-/, '');
  const completa = ANCHOS.every(
    (ancho) => url(nombre, ancho, 'avif') && url(nombre, ancho, 'webp')
  );
  if (!completa) return null;
  return {
    alt: `El gato de Sublikat presentando ${product.name.toLowerCase()}`,
    avif: srcSet(nombre, 'avif'),
    webp: srcSet(nombre, 'webp'),
    fallback: url(nombre, 960, 'webp')
  };
}
