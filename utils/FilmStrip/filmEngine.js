/**
 * Cinta de película (WebGL2, sin librerías): fotogramas que avanzan
 * sobre una curva. En desktop la cinta además hace un giro.
 */

/* ---------- Ajustes ---------- */
const SPEED = 80; // px por segundo

// Recorridos, de abajo a la izquierda hacia arriba a la derecha.
// Cada punto es [x, y] en proporción al área (0 = inicio, 1 = fin).
// `width` calcula el ancho de la cinta; `twist` es el punto donde gira.
const LAYOUTS = {
  desktop: {
    points: [
      [0.14, 1.25],
      [0.14, 1.02],
      [0.16, 0.87],
      [0.25, 0.73],
      [0.41, 0.61],
      [0.56, 0.5],
      [0.68, 0.36],
      [0.75, 0.18],
      [0.78, 0],
      [0.79, -0.25],
    ],
    width: (W, H) => Math.min(H * 0.35, W * 0.4),
    twist: 4, // índice del punto
  },
  // Mobile: entra por abajo a la izquierda y sube suave hacia la derecha,
  // siempre dentro del área (el ancho se limita por la altura para que
  // el borde superior nunca se corte).
  mobile: {
    points: [
      [-0.25, 0.95],
      [0.0, 0.84],
      [0.3, 0.68],
      [0.62, 0.48],
      [0.88, 0.35],
      [1.12, 0.29],
      [1.3, 0.27],
    ],
    width: (W, H) => Math.min(W * 0.26, H * 0.32),
    twist: null,
  },
};

// Medidas base de la textura de cada fotograma (se escalan según el tamaño real)
const TEX_W = 560;
const TEX_H = 480;
const PHOTO = { x: 10, y: 72, w: 540, h: 336 };
const SEGMENTS = 24;
const MAX_TEX_SIDE = 1400; // tope de ancho de textura, en px

const VERTEX = `#version 300 es
in vec2 p;
in vec2 t;
in float s;
out vec2 uv;
out float shade;
void main() {
  uv = t;
  shade = s;
  gl_Position = vec4(p, 0.0, 1.0);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D tex;
in vec2 uv;
in float shade;
out vec4 color;
void main() {
  color = vec4(texture(tex, uv).rgb * shade, 1.0);
}`;

const mod = (v, n) => ((v % n) + n) % n;

/** Curva suave (Catmull-Rom) convertida en puntos con su distancia recorrida. */
function buildPath(points) {
  const path = [];
  const marks = []; // distancia en cada punto de control
  let length = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [i - 1, i, i + 1, i + 2].map(
      (k) => points[Math.max(0, Math.min(points.length - 1, k))],
    );
    for (let j = i ? 1 : 0; j <= 30; j++) {
      const t = j / 30;
      const [x, y] = [0, 1].map(
        (k) =>
          0.5 *
          (2 * b[k] +
            (c[k] - a[k]) * t +
            (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
            (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t),
      );
      const last = path[path.length - 1];
      if (last) length += Math.hypot(x - last.x, y - last.y);
      path.push({ x, y, s: length });
      if (j === 0) marks[i] = length;
    }
    marks[i + 1] = length;
  }
  return { path, marks, length };
}

/** Posición y dirección de la curva a una distancia `s`. */
function sample({ path }, s) {
  let lo = 0;
  let hi = path.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (path[mid].s < s) lo = mid;
    else hi = mid;
  }
  const a = path[lo];
  const b = path[hi];
  const k = (s - a.s) / (b.s - a.s || 1);
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return {
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
    dx: (b.x - a.x) / len,
    dy: (b.y - a.y) / len,
  };
}

/** Dibuja la película (fondo, perforaciones y marco de la foto). */
function drawFrame(ctx, film, hole, img) {
  ctx.fillStyle = film;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  ctx.fillStyle = hole;
  for (let x = 17; x < TEX_W; x += 70) {
    for (const y of [20, TEX_H - 52]) {
      ctx.beginPath();
      ctx.roundRect(x, y, 36, 32, 7);
      ctx.fill();
    }
  }

  const { x, y, w, h } = PHOTO;
  ctx.fillStyle = "#363d49"; // mientras carga la foto
  ctx.fillRect(x, y, w, h);
  if (!img) return;

  // recorte centrado, como object-fit: cover
  const k = Math.max(w / img.width, h / img.height);
  ctx.drawImage(
    img,
    (img.width - w / k) / 2,
    (img.height - h / k) / 2,
    w / k,
    h / k,
    x,
    y,
    w,
    h,
  );
}

export function createFilm(stage, canvas, images) {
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
  });
  gl.linkProgram(program);
  gl.useProgram(program);

  const mesh = new Float32Array((SEGMENTS + 1) * 10); // x, y, u, v, sombra
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.byteLength, gl.DYNAMIC_DRAW);
  [
    ["p", 2, 0],
    ["t", 2, 8],
    ["s", 1, 16],
  ].forEach(([name, size, offset]) => {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 20, offset);
  });

  /* ---------- Fotogramas ---------- */
  const css = getComputedStyle(stage);
  const film = css.getPropertyValue("--black").trim() || "#101319";
  const hole = css.getPropertyValue("--white").trim() || "#f2f2f2";
  let destroyed = false;

  // Filtrado anisotrópico: mantiene nítida la textura en tramos inclinados
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const maxAniso = aniso
    ? Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
    : 1;
  const maxScale =
    Math.min(MAX_TEX_SIDE, gl.getParameter(gl.MAX_TEXTURE_SIZE)) / TEX_W;

  // La textura se dibuja a la resolución que realmente se necesita en
  // pantalla (texScale), en vez de un tamaño fijo que luego se achica mucho.
  let texScale = 1;
  const tex = document.createElement("canvas");
  const ctx = tex.getContext("2d");

  const frames = images.map(() => ({
    texture: gl.createTexture(),
    img: null,
  }));

  const upload = (frame) => {
    tex.width = Math.round(TEX_W * texScale);
    tex.height = Math.round(TEX_H * texScale);
    ctx.setTransform(texScale, 0, 0, texScale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    drawFrame(ctx, film, hole, frame.img);

    gl.bindTexture(gl.TEXTURE_2D, frame.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso) {
      gl.texParameterf(
        gl.TEXTURE_2D,
        aniso.TEXTURE_MAX_ANISOTROPY_EXT,
        maxAniso,
      );
    }
  };

  frames.forEach((frame, i) => {
    upload(frame);
    const img = new window.Image();
    img.onload = () => {
      if (destroyed) return;
      frame.img = img;
      upload(frame);
      draw();
    };
    img.src = images[i];
  });

  /* ---------- Dibujo ---------- */
  let layout = LAYOUTS.mobile;
  let path = null;
  let ribbon = 0; // ancho de la cinta
  let twistAt = null;
  let offset = 0;

  function draw() {
    if (!path) return;
    const W = canvas.width;
    const H = canvas.height;
    const frame = ribbon * (TEX_W / TEX_H);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const first = Math.floor(-offset / frame) - 1;
    const final = Math.ceil((path.length - offset) / frame);

    for (let n = first; n < final; n++) {
      const start = n * frame + offset;
      const from = Math.max(0, start);
      const to = Math.min(path.length, start + frame);
      if (to <= from) continue;

      for (let i = 0; i <= SEGMENTS; i++) {
        const s = from + ((to - from) * i) / SEGMENTS;
        const { x, y, dx, dy } = sample(path, s);

        // 1 = de frente, casi 0 = de canto (en el giro)
        let turn = 1;
        if (twistAt !== null) {
          const d = (s - twistAt) / (ribbon * 1.1);
          turn = Math.max(0.05, Math.abs(d) / Math.sqrt(1 + d * d));
        }
        // un poco más ancha arriba, para dar profundidad
        const depth = 0.8 + 0.4 * (s / path.length);
        const half = (ribbon / 2) * depth * turn;
        const shade = 0.5 + 0.5 * Math.min(1, turn * 1.3);
        const u = (s - start) / frame;

        const nx = dy * half;
        const ny = -dx * half;
        mesh.set(
          [
            ((x + nx) / W) * 2 - 1,
            1 - ((y + ny) / H) * 2,
            u,
            0,
            shade,
            ((x - nx) / W) * 2 - 1,
            1 - ((y - ny) / H) * 2,
            u,
            1,
            shade,
          ],
          i * 10,
        );
      }
      gl.bindTexture(gl.TEXTURE_2D, frames[mod(-n, frames.length)].texture);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, mesh);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2);
    }
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = (canvas.width = Math.round(stage.clientWidth * dpr));
    const H = (canvas.height = Math.round(stage.clientHeight * dpr));
    if (!W || !H) return;
    layout = window.matchMedia("(min-width: 1024px)").matches
      ? LAYOUTS.desktop
      : LAYOUTS.mobile;
    path = buildPath(layout.points.map(([x, y]) => [x * W, y * H]));
    ribbon = layout.width(W, H);
    twistAt = layout.twist === null ? null : path.marks[layout.twist];
    gl.viewport(0, 0, W, H);

    // Resolución de textura según el tamaño real de la cinta (su parte más
    // ancha es ribbon * 1.2). Se redondea hacia arriba en pasos de 0.25
    // para no regenerar texturas con cada píxel que cambia el tamaño.
    const wanted = Math.min(maxScale, (ribbon * 1.2) / TEX_H);
    const scale = Math.max(0.5, Math.ceil(wanted * 4) / 4);
    if (scale !== texScale) {
      texScale = scale;
      frames.forEach(upload);
    }
    draw();
  };

  /* ---------- Animación ---------- */
  let raf = 0;
  let last = 0;

  const tick = (now) => {
    const dt = Math.min(now - (last || now), 50) / 1000;
    last = now;
    offset += SPEED * Math.min(window.devicePixelRatio || 1, 2) * dt;
    draw();
    raf = requestAnimationFrame(tick);
  };

  // Solo se anima mientras está en pantalla
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (entry.isIntersecting && !reduceMotion)
      raf = requestAnimationFrame(tick);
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
    frames.forEach((f) => gl.deleteTexture(f.texture));
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
