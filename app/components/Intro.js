"use client";

import { useState } from "react";
import styles from "@/styles/modules/intro.module.css";
import ContactPopUp from "@/utils/ContactPopUp/ContactPopUp";
import { openContact } from "@/utils/Helpers";

function Intro() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <>
      <section className={styles.container}>
        {/* Palabra de fondo, solo decorativa */}
        <span className={styles.watermark} aria-hidden="true">
          <span data-text="CREA" />
          <span data-text="TIVO" />
        </span>

        <div className={styles.content}>
          <h2>Soluciones digitales hechas a medida</h2>
          <p>
            Identidad visual, contenido para redes y sitios web pensados para
            comunicar lo que te hace único.
          </p>
          {/* Popup desde 768px; en celular baja al footer */}
          <button
            type="button"
            className={styles.cta}
            onClick={() => openContact(768, () => setPopupOpen(true))}
          >
            Trabajemos juntos
          </button>
        </div>
      </section>

      <ContactPopUp isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}

export default Intro;
