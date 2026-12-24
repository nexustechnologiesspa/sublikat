import logo400avif from '../../../assets/marca/logo-sublikat-400.avif';
import logo400webp from '../../../assets/marca/logo-sublikat-400.webp';
import logo800avif from '../../../assets/marca/logo-sublikat-800.avif';
import logo800webp from '../../../assets/marca/logo-sublikat-800.webp';

const fotos = import.meta.glob('../../../assets/portada/quita-la-luz-*.{avif,webp,jpg}', {
  eager: true,
  import: 'default'
});
const foto = (medida, formato) =>
  fotos[`../../../assets/portada/quita-la-luz-${medida}.${formato}`];

/* Un encuadre por pantalla (el porqué está en components.css, «la foto, responsive»).
   Va en <picture> y no como fondo CSS para que el navegador la encuentre al leer el
   HTML y la pida primero. */
const encuadres = [
  { medida: 'movil', media: '(max-width: 767px) and (orientation: portrait)' },
  { medida: '1024', media: '(max-width: 767px)' },
  { medida: '1440', media: '(max-width: 1279px)' },
  { medida: '2150', media: undefined }
];

const logoSizes = '(min-width: 1440px) 408px, (min-width: 625px) 28vw, 172px';

export default function Portada() {
  return (
    <div className="od-portada" aria-hidden="true">
      <picture className="od-portada__marco">
        {encuadres.flatMap(({ medida, media }) =>
          ['avif', 'webp', 'jpg'].map((formato) => (
            <source
              key={`${medida}-${formato}`}
              media={media}
              type={formato === 'jpg' ? 'image/jpeg' : `image/${formato}`}
              srcSet={foto(medida, formato)}
            />
          ))
        )}
        <img
          className="od-portada__foto"
          src={foto('movil', 'jpg')}
          alt=""
          fetchPriority="high"
        />
      </picture>
      <div className="od-portada__velo" />
      <div className="od-portada__marca">
        <span className="od-portada__logo">
          <picture>
            <source type="image/avif" srcSet={`${logo400avif} 400w, ${logo800avif} 800w`} sizes={logoSizes} />
            <img
              src={logo400webp}
              srcSet={`${logo400webp} 400w, ${logo800webp} 800w`}
              sizes={logoSizes}
              alt=""
              width="1400"
              height="489"
            />
          </picture>
        </span>
        <span className="od-portada__lema">
          Taller de estampados y sublimación · Maipú, Santiago
        </span>
      </div>
    </div>
  );
}
