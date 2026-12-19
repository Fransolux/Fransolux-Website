"use client";

import { useState } from "react";
import styles from "@/styles/modules/cta.module.css";
import ContactPopUp from "@/utils/ContactPopUp/ContactPopUp";
import FilmStrip from "@/utils/FilmStrip/FilmStrip";
import CollageBackground from "@/utils/CollageBackground/CollageBackground";
import { openContact } from "@/utils/Helpers";

// Fotos de la cinta, en /public. Cambiá o sumá rutas para elegir otros proyectos.
const PHOTOS = [
  "H-01",
  "C-01",
  "H-02",
  "C-02",
  "H-03",
  "C-03",
  "H-04",
  "C-04",
  "H-05",
  "C-05",
].map((name) => `/hero-wall/${name}.webp`);

// Fotos del collage de fondo. Con pocas se repiten; con 12 o más no hay repetidas.
const COLLAGE = [
  "H-01",
  "C-01",
  "H-02",
  "C-02",
  "H-03",
  "C-03",
  "H-04",
  "C-04",
  "H-05",
  "C-05",
].map((name) => `/hero-wall/${name}.webp`);

function CTA() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <>
      <section className={styles.container}>
        <CollageBackground images={COLLAGE} />
        {/* Capa negra entre el collage y el contenido, para oscurecer el fondo */}
        <div className={styles.shade} aria-hidden="true" />

        <div className={styles.copy}>
          <div className={styles.contentText}>
            <h2>Contame tu proyecto</h2>
            <p>
              Hablemos sobre tu idea y trabajemos juntos en una solución que
              represente lo que querés construir, comunicar y alcanzar.
            </p>
          </div>
          {/* Popup desde 1024px; en pantallas más chicas baja al footer */}
          <button
            type="button"
            onClick={() => openContact(1024, () => setPopupOpen(true))}
          >
            PONETE EN CONTACTO
          </button>
        </div>

        <FilmStrip images={PHOTOS} className={styles.film} />
      </section>

      <ContactPopUp isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}

export default CTA;
