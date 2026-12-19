"use client";

import { useId, useState } from "react";
import styles from "./readmore.module.css";

export default function ReadMore({ paragraphs }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  // Si el proyecto no tiene texto largo, no muestra nada
  if (!paragraphs?.length) return null;

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.button}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={id}
      >
        {open ? "Ver menos" : "Ver más"}
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      <div
        id={id}
        className={`${styles.panel} ${open ? styles.open : ""}`}
        inert={!open}
      >
        <div className={styles.inner}>
          <div className={styles.text}>
            {paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
