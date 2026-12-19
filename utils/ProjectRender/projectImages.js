import fs from "node:fs";
import path from "node:path";
import * as sizeLib from "image-size";

import { snapRatio } from "@/utils/ProjectRender/bentoLayout";

// Solo se usa en el servidor (lee el disco). Corre al generar cada página.

// Funciona con image-size v1 y v2
const imageSize =
  sizeLib.imageSize ?? sizeLib.default?.imageSize ?? sizeLib.default;

const EXTENSIONS = /\.(jpe?g|png|webp|gif|avif)$/i;
// Orden "natural": 2.jpg va antes que 10.jpg, sin importar mayúsculas
const collator = new Intl.Collator("es", {
  numeric: true,
  sensitivity: "base",
});

/** Lee, en orden, todas las imágenes de una carpeta (y sus subcarpetas). */
function walk(dir, urlBase) {
  return (
    fs
      .readdirSync(dir, { withFileTypes: true })
      // lo que empieza con "_" o "." se ignora (por ejemplo "_borrador.jpg")
      .filter((entry) => !/^[_.]/.test(entry.name))
      .sort((a, b) => collator.compare(a.name, b.name))
      .flatMap((entry) => {
        const absolute = path.join(dir, entry.name);
        const url = `${urlBase}/${encodeURIComponent(entry.name)}`;

        if (entry.isDirectory()) return walk(absolute, url);
        if (!EXTENSIONS.test(entry.name)) return [];

        try {
          let { width, height, orientation } = imageSize(
            fs.readFileSync(absolute),
          );
          // fotos con EXIF rotado (5 a 8): el navegador las muestra giradas
          if (orientation >= 5) [width, height] = [height, width];

          const ratio = width / height;
          const snapped = snapRatio(width, height);
          if (Math.abs(ratio - snapped) / snapped > 0.03) {
            console.warn(
              `[proyectos] ${url} mide ${width}x${height}, que no es 16:9, 4:5 ni 1:1. Se va a recortar.`,
            );
          }

          return [{ src: url, width, height }];
        } catch {
          console.warn(`[proyectos] No se pudo leer el tamaño de ${url}`);
          return [];
        }
      })
  );
}

/**
 * Imágenes de public/projects/<slug>, en orden alfabético natural.
 * Devuelve [{ src, width, height, alt }].
 */
export function getProjectImages(slug, title = "Proyecto") {
  const dir = path.join(process.cwd(), "public", "projects", slug);

  if (!fs.existsSync(dir)) {
    console.warn(`[proyectos] No existe la carpeta public/projects/${slug}`);
    return [];
  }

  return walk(dir, `/projects/${slug}`).map((image, i) => ({
    ...image,
    alt: `${title} - imagen ${i + 1}`,
  }));
}
