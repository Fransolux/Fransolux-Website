/**
 * Orden aleatorio para las imágenes del muro, sin dos del mismo tipo seguidas.
 *
 * - El tipo (C / V / H) se toma de `item.type` o, si no existe, de la primera letra
 *   del nombre del archivo (C-01.webp -> "C").
 * - Evita repetir tipo también entre la última y la primera imagen (el muro es un anillo).
 * - Si las cantidades están muy desparejas (ej. 8 C y 2 H) es imposible evitar que algunas
 *   del mismo tipo queden juntas: en ese caso las minimiza.
 */

const typeOf = (item) =>
  item.type ?? item.src?.split("/").pop()?.charAt(0).toUpperCase() ?? "?";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Un intento: elige al azar (ponderado por cuántas quedan de cada tipo)
// entre los tipos distintos al anterior.
function buildOnce(items) {
  const groups = {};
  shuffle(items).forEach((it) => (groups[typeOf(it)] ??= []).push(it));

  const out = [];
  while (out.length < items.length) {
    const last = out.length ? typeOf(out[out.length - 1]) : null;
    let options = Object.keys(groups).filter(
      (k) => groups[k].length && k !== last,
    );
    if (!options.length) {
      options = Object.keys(groups).filter((k) => groups[k].length);
    }
    const total = options.reduce((sum, k) => sum + groups[k].length, 0);
    let r = Math.random() * total;
    let pick = options[0];
    for (const k of options) {
      r -= groups[k].length;
      if (r < 0) {
        pick = k;
        break;
      }
    }
    out.push(groups[pick].pop());
  }
  return out;
}

const isMixed = (list) =>
  list.every(
    (it, i) => typeOf(it) !== typeOf(list[(i + 1) % list.length]), // incluye el cierre del anillo
  );

export function shuffleMixed(items) {
  if (items.length < 3) return shuffle(items);
  let best = buildOnce(items);
  for (let tries = 0; tries < 30 && !isMixed(best); tries++) {
    best = buildOnce(items);
  }
  return best;
}
