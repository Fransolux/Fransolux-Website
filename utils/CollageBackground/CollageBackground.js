import styles from "./collagebackground.module.css";

// Cantidad mínima de piezas. Se redondea a múltiplo de 6 para que la grilla
// (3 columnas en mobile, 6 en desktop) siempre quede completa, sin huecos.
const MIN_TILES = 12;

/**
 * Collage decorativo para usar de fondo: llena el 100% del contenedor
 * (que debe tener `position: relative`), recorta las imágenes que no entran,
 * y se ve con poca opacidad y desenfocado.
 *
 * images: rutas de /public. Si son pocas, se repiten para completar la grilla.
 *
 * Se ajusta desde CSS (en el contenedor o en `.collage`):
 *   --collage-opacity (por defecto 0.2)
 *   --collage-blur    (por defecto 16px)
 */
function CollageBackground({ images, className = "" }) {
  if (!images?.length) return null;

  const total = Math.ceil(Math.max(images.length, MIN_TILES) / 6) * 6;
  const tiles = Array.from(
    { length: total },
    (_, i) => images[i % images.length],
  );

  return (
    <div className={`${styles.collage} ${className}`} aria-hidden="true">
      <div className={styles.grid}>
        {tiles.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={src} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  );
}

export default CollageBackground;
