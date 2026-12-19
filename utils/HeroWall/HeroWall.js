"use client";

import { useEffect, useRef } from "react";
import { createWall } from "./wallEngine";
import { shuffleMixed } from "./shuffleWork";
import styles from "./herowall.module.css";

/**
 * Showcase de imágenes (sin interacción).
 * items: [{ src }]
 * Pasá un array estable (definido fuera del componente) para que no se reinicie.
 * El orden se mezcla en cada visita (ver shuffleWork.js).
 */
function HeroWall({ items }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!items?.length) return;
    // Se mezcla acá (solo en el navegador) y no durante el render:
    // el canvas no se renderiza en el servidor, así que no hay nada que "coincidir".
    return createWall(stageRef.current, canvasRef.current, shuffleMixed(items));
  }, [items]);

  if (!items?.length) return null;

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      role="img"
      aria-label="Muestra de proyectos"
    >
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}

export default HeroWall;
