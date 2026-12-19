/**
 * Layout tipo bento para imágenes de cualquier orden.
 *
 * Idea: las imágenes se reparten en filas, en el mismo orden en que llegan.
 * En cada fila todas tienen el MISMO alto y su ancho es proporcional a su
 * ratio, así la fila siempre llena el ancho completo y no quedan huecos.
 *
 * Qué imágenes van en cada fila se decide con programación dinámica: se busca
 * que la suma de ratios de cada fila quede lo más cerca posible de un objetivo
 * (que define qué tan alta es la fila). Se calcula una vez por breakpoint.
 */

// Proporciones permitidas (ancho / alto). Cada imagen se ajusta a la más cercana.
const RATIOS = [1, 16 / 9, 4 / 5];

// `target`: suma de ratios ideal por fila. Más alto = filas más bajas y más
//           imágenes por fila. `max`: tope de imágenes por fila.
// `key` es el prefijo de las variables CSS (--s-share, --m-n, --l-share...).
const BREAKPOINTS = [
  { key: "s", target: 1.7, max: 2 }, // mobile
  { key: "m", target: 2.4, max: 3 }, // desde 768px
  { key: "l", target: 3, max: 4 }, // desde 1024px
];

export const snapRatio = (width, height) => {
  const ratio = width / height;
  return RATIOS.reduce((best, r) =>
    Math.abs(r - ratio) < Math.abs(best - ratio) ? r : best,
  );
};

/** Devuelve las filas como pares [inicio, fin) sobre la lista de ratios. */
function splitRows(ratios, target, max) {
  const n = ratios.length;
  const cost = Array(n + 1).fill(Infinity);
  const from = Array(n + 1).fill(0);
  cost[0] = 0;

  for (let end = 1; end <= n; end++) {
    let sum = 0;
    for (let start = end - 1; start >= Math.max(0, end - max); start--) {
      sum += ratios[start];
      const total = cost[start] + (sum - target) ** 2;
      if (total < cost[end]) {
        cost[end] = total;
        from[end] = start;
      }
    }
  }

  const rows = [];
  for (let end = n; end > 0; end = from[end]) rows.unshift([from[end], end]);
  return rows;
}

/**
 * Recibe imágenes ({ src, alt, width, height }) y devuelve, por cada una, su
 * ratio y las variables CSS con las que el CSS calcula su ancho en cada
 * breakpoint (`share` = parte de la fila que ocupa, `n` = imágenes en la fila).
 */
export function buildBento(images) {
  const ratios = images.map((img) => snapRatio(img.width, img.height));

  const tiles = images.map((image, i) => ({
    image,
    ratio: ratios[i],
    vars: { "--ratio": ratios[i] },
  }));

  BREAKPOINTS.forEach(({ key, target, max }) => {
    splitRows(ratios, target, max).forEach(([start, end]) => {
      const total = ratios.slice(start, end).reduce((a, b) => a + b, 0);
      for (let i = start; i < end; i++) {
        tiles[i].vars[`--${key}-share`] = +(ratios[i] / total).toFixed(5);
        tiles[i].vars[`--${key}-n`] = end - start;
      }
    });
  });

  return tiles;
}
