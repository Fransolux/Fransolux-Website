/**
 * Muro curvo (WebGL2, sin librerías): 3 filas de imágenes en sentidos alternados,
 * proyectadas sobre una superficie curva.
 */

/* ---------- Ajustes ---------- */
// > 0: te "envuelve" (crece hacia los bordes). < 0: abombado (crece al centro).
// Usá valores entre -0.6 y 0.9.
const CURVE = 0.42;
const SPEED = 24; // px por segundo
// Cuánto se pasa el muro del alto de la pantalla (1 = justo, 1.2 = recorta arriba y abajo)
const OVERFLOW = 1.2;
// velocidad relativa de cada fila (la primera va a la derecha y se van alternando)
const ROWS = [{ speed: 1 }, { speed: 0.75 }, { speed: 1.2 }];
// Pantallas verticales: el alto de cada fila se mantiene parecido en todos los
// celulares (fracción del ancho), y lo que sobra de alto se llena con más filas.
const ROW_HEIGHT_RATIO = 0.44; // alto de fila / ancho de pantalla
const MIN_MOBILE_ROWS = 3;
const MAX_MOBILE_ROWS = 7;
// Alto de fila (px CSS) al que corresponde SPEED en pantallas verticales: con
// filas más altas el muro va más rápido, así se mueve igual de "vivo" que en un celu chico.
const REFERENCE_ROW_PX = 130;
// Cuántas tarjetas de margen debe tener cada fila más allá del ancho visible. Con 1 la
// misma imagen nunca aparece en los dos bordes a la vez; con 0 puede asomar un pedazo.
const SEAM_CARDS = 0.5;
const GAP = 0.025; // separación, relativa al alto de una fila
const RADIUS = 0.01; // esquinas redondeadas, relativas al alto de una fila
const PLACEHOLDER_RATIOS = [0.8, 1, 0.75, 1.5, 0.9]; // ancho / alto
// Proporción estimada según la letra del archivo (C-01, V-02, H-03), mientras la
// imagen real no cargó. Cuando carga, se usa su proporción verdadera.
const TYPE_RATIOS = { C: 1, V: 0.8, H: 1.6 };
const TEX_H = 720;
const SEGMENTS = 32;

const VERTEX = `#version 300 es
in vec2 p;
in vec2 t;
out vec2 uv;
void main() {
  uv = t;
  gl_Position = vec4(p, 0.0, 1.0);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D tex;
uniform vec2 size;    // tamaño de la tarjeta
uniform float radius;
in vec2 uv;
out vec4 color;
void main() {
  vec2 q = abs(uv - 0.5) * size - size * 0.5 + radius;
  float d = length(max(q, 0.0)) - radius;
  float mask = 1.0 - smoothstep(-fwidth(d), 0.0, d);
  color = vec4(texture(tex, uv).rgb, 1.0) * mask; // alfa premultiplicado
}`;

const mod = (v, n) => ((v % n) + n) % n;

const typeRatio = (item) => {
  const src = typeof item.src === "string" ? item.src : item.src?.src;
  return TYPE_RATIOS[src?.split("/").pop()?.charAt(0).toUpperCase()];
};

export function createWall(stage, canvas, items) {
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) return () => {};

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------- WebGL ---------- */
  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, code]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  });
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const uSize = uniform("size");
  const uRadius = uniform("radius");

  const mesh = new Float32Array((SEGMENTS + 1) * 8); // x, y, u, v
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.byteLength, gl.DYNAMIC_DRAW);
  ["p", "t"].forEach((name, k) => {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 16, k * 8);
  });

  /* ---------- Texturas ---------- */
  const css = getComputedStyle(stage);
  const primary = css.getPropertyValue("--primary").trim() || "#054ddf";
  const black = css.getPropertyValue("--black").trim() || "#12141a";
  const TONES = [
    [primary, "#0a2a7a"],
    ["#2b2f3a", black],
    ["#7a9bff", primary],
  ];
  let destroyed = false;

  const upload = (card, source) => {
    gl.bindTexture(gl.TEXTURE_2D, card.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  const cards = items.map((item, i) => {
    const card = {
      texture: gl.createTexture(),
      ratio:
        typeRatio(item) ?? PLACEHOLDER_RATIOS[i % PLACEHOLDER_RATIOS.length],
    };
    const tex = document.createElement("canvas");
    tex.width = Math.round(TEX_H * card.ratio);
    tex.height = TEX_H;
    const t = tex.getContext("2d");
    const grad = t.createLinearGradient(0, 0, tex.width * 0.5, TEX_H);
    grad.addColorStop(0, TONES[(i + Math.floor(i / 3)) % 3][0]);
    grad.addColorStop(1, TONES[(i + Math.floor(i / 3)) % 3][1]);
    t.fillStyle = grad;
    t.fillRect(0, 0, tex.width, TEX_H);

    const src = typeof item.src === "string" ? item.src : item.src?.src;
    if (!src) {
      t.fillStyle = "#fff";
      t.font = `700 48px ${css.fontFamily}`;
      t.fillText(`PROYECTO ${String(i + 1).padStart(2, "0")}`, 40, TEX_H - 56);
    }
    upload(card, tex);

    if (src) {
      const img = new window.Image();
      img.onload = () => {
        if (destroyed) return;
        // el ancho de la tarjeta sigue la proporción de la imagen (casi sin recorte)
        card.ratio = Math.max(0.65, Math.min(1.6, img.width / img.height));
        tex.width = Math.round(TEX_H * card.ratio);
        const k = Math.max(tex.width / img.width, TEX_H / img.height);
        t.imageSmoothingQuality = "high";
        t.drawImage(
          img,
          (tex.width - img.width * k) / 2,
          (TEX_H - img.height * k) / 2,
          img.width * k,
          img.height * k,
        );
        upload(card, tex);
      };
      img.src = src;
    }
    return card;
  });

  // Si hay imágenes suficientes cada fila tiene las suyas; si no, se repiten desfasadas.
  // `distinct` obliga a repartirlas sin repetir entre filas (pantallas verticales).
  let rows = [];
  // Reparte las tarjetas entre `count` filas, sin repetir (la fila r toma cada count-ésima)
  const partition = (count) =>
    Array.from({ length: count }, (_, r) =>
      cards.filter((_, i) => i % count === r),
    );
  // Igual, pero equilibrando el largo de cada fila: las tarjetas más anchas se
  // reparten primero, cada una a la fila que lleva menos. Así ninguna fila queda corta.
  const balancedPartition = (count) => {
    const lists = Array.from({ length: count }, () => []);
    const totals = Array(count).fill(0);
    cards
      .map((card, i) => ({ card, i }))
      .sort((a, b) => b.card.ratio - a.card.ratio || a.i - b.i)
      .forEach(({ card, i }) => {
        const r = totals.indexOf(Math.min(...totals));
        lists[r].push({ card, i });
        totals[r] += card.ratio;
      });
    // dentro de cada fila se conserva el orden mezclado original
    return lists.map((list) =>
      list.sort((a, b) => a.i - b.i).map((x) => x.card),
    );
  };
  const buildRows = (count, distinct = false) => {
    rows = Array.from({ length: count }, (_, r) => {
      let list;
      if (distinct) {
        list = balancedPartition(count)[r];
      } else if (cards.length >= count * 4) {
        list = partition(count)[r];
      } else {
        const cut = Math.round((r * cards.length) / count);
        list = [...cards.slice(cut), ...cards.slice(0, cut)];
      }
      // sentidos siempre alternados; "offset" está en altos de fila
      const speed = ROWS[r % ROWS.length].speed;
      return { dir: r % 2 ? -1 : 1, speed, list, offset: r * 0.4 };
    });
  };

  /* ---------- Curva ---------- */
  // El muro se define plano (w, y) y se proyecta a la pantalla.
  let W = 0;
  let H = 0;
  let half = 1;
  let rowH = 0;
  let dpr = 1;
  let speedScale = 1; // en pantallas verticales sigue al alto de fila
  let curve = CURVE;
  let centerScale = 1;
  let k = 1;
  const scaleAt = (x) => centerScale * (1 + curve * (x / half) ** 2);
  // x en pantalla <-> w en el muro plano (así ancho y alto escalan parejo)
  const toX = (w) => {
    const a = (k * centerScale * w) / half;
    if (curve < 0) return (half / k) * Math.tanh(a);
    return (half / k) * Math.tan(Math.max(-1.45, Math.min(1.45, a)));
  };
  const toW = (x) => {
    const a = (k * x) / half;
    const f = curve < 0 ? Math.atanh : Math.atan;
    return (half / (k * centerScale)) * f(a);
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(stage.clientWidth * dpr);
    H = canvas.height = Math.round(stage.clientHeight * dpr);
    half = W / 2 || 1;
    // en pantallas angostas la curva se suaviza para no deformar las imágenes
    curve = CURVE * Math.max(0.3, Math.min(1, W / H / 1.6));
    k = Math.sqrt(Math.abs(curve)) || 0.001;
    // en el punto más chico del muro, las filas igual se pasan del alto de la pantalla
    centerScale = OVERFLOW / (1 + Math.min(0, curve));

    // Pantalla vertical: las imágenes se reparten sin repetirse entre filas.
    // La cantidad de filas sale del ancho (así las tarjetas tienen el mismo tamaño
    // en un celu bajo o en uno alto). Si las imágenes no alcanzan para que cada fila
    // dé una vuelta más larga que lo visible, se baja de a una fila.
    const portrait = W < H;
    const visibleSpan = 2 * toW(half);
    const fits = (n) => {
      const h = H / n;
      const gap = GAP * h;
      return balancedPartition(n).every((list) => {
        const widths = list.map((c) => c.ratio * (h - gap));
        const length = widths.reduce((sum, w) => sum + w + gap, 0);
        return length >= visibleSpan * 1.05 + SEAM_CARDS * Math.max(...widths);
      });
    };
    let count = ROWS.length;
    if (portrait) {
      count = Math.round(H / (ROW_HEIGHT_RATIO * W));
      count = Math.max(MIN_MOBILE_ROWS, Math.min(MAX_MOBILE_ROWS, count));
      while (count > MIN_MOBILE_ROWS && !fits(count)) count--;
    }
    if (rows.length !== count) buildRows(count, portrait);
    rowH = H / count;
    speedScale = portrait ? rowH / dpr / REFERENCE_ROW_PX : 1;
    gl.viewport(0, 0, W, H);
    draw();
  };

  /* ---------- Estado ---------- */
  let raf = 0;
  let last = 0;

  const layout = () => {
    const out = [];
    const gap = GAP * rowH;
    const reach = toW(half);
    rows.forEach((row, r) => {
      const widths = row.list.map((c) => c.ratio * (rowH - gap));
      const period = widths.reduce((sum, w) => sum + w + gap, 0);
      let w = -reach - mod(-reach - row.offset * rowH, period);
      for (let i = 0; w < reach; i = (i + 1) % row.list.length) {
        const end = w + widths[i];
        if (end > -reach) {
          const top = (r - rows.length / 2) * rowH + gap / 2;
          out.push({
            card: row.list[i],
            w0: w,
            w1: end,
            top,
            bottom: top + rowH - gap,
          });
        }
        w = end + gap;
      }
    });
    return out;
  };

  function draw() {
    if (!rowH) return;
    gl.clear(gl.COLOR_BUFFER_BIT);

    layout().forEach(({ card, w0, w1, top, bottom }) => {
      for (let s = 0; s <= SEGMENTS; s++) {
        const u = s / SEGMENTS;
        const x = toX(w0 + (w1 - w0) * u);
        const scale = scaleAt(x);
        const cx = x / half;
        mesh.set(
          [
            cx,
            (-top * scale) / (H / 2),
            u,
            0,
            cx,
            (-bottom * scale) / (H / 2),
            u,
            1,
          ],
          s * 8,
        );
      }
      gl.uniform2f(uSize, w1 - w0, bottom - top);
      gl.uniform1f(uRadius, RADIUS * rowH);
      gl.bindTexture(gl.TEXTURE_2D, card.texture);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, mesh);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2);
    });
  }

  const tick = (now) => {
    const dt = Math.min(now - (last || now), 50) / 1000;
    last = now;
    if (!reduceMotion) {
      rows.forEach((row) => {
        row.offset +=
          (row.dir * row.speed * SPEED * speedScale * dpr * dt) / rowH;
      });
    }
    draw();
    raf = requestAnimationFrame(tick);
  };

  // Solo animamos mientras el hero está en pantalla.
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (entry.isIntersecting) raf = requestAnimationFrame(tick);
  });
  const ro = new ResizeObserver(resize);
  resize();
  io.observe(stage);
  ro.observe(stage);

  // función de limpieza
  return () => {
    destroyed = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    cards.forEach((c) => gl.deleteTexture(c.texture));
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
