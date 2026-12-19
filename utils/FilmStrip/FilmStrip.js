"use client";

import { useEffect, useRef } from "react";
import { createFilm } from "./filmEngine";
import styles from "./filmstrip.module.css";

/**
 * Cinta de película decorativa.
 * images: rutas de /public. Pasá un array estable (definido fuera del componente).
 */
function FilmStrip({ images, className = "" }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!images?.length) return;
    return createFilm(stageRef.current, canvasRef.current, images);
  }, [images]);

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${className}`}
      role="img"
      aria-label="Cinta con fotos de proyectos"
    >
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}

export default FilmStrip;
