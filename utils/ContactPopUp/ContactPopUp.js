"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import styles from "./contactpopup.module.css";

/** Ventana modal con los datos de contacto. */
function ContactPopUp({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Bloquea el scroll de la página mientras está abierto
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Teclado: el foco entra al popup, no se escapa con Tab, Escape lo cierra
  // y al cerrar el foco vuelve al botón que lo abrió.
  useEffect(() => {
    if (!isOpen) return;

    const opener = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        "a[href], button:not([disabled])",
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={dialogRef}
        className={styles.popup}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div
          className={styles.content}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            ref={closeRef}
            className={styles.close}
            onClick={onClose}
            aria-label="Cerrar"
          >
            <Image src="/menu-cerrar.svg" alt="" width={24} height={24} />
          </button>
          <span id={titleId}>¡Ponete en contacto!</span>
          <ul className={styles.contact}>
            <li>
              Podés contactarte conmigo por mail o cualquiera de los métodos a
              continuación.
            </li>
            <li>
              <span>Email: </span>
              <a href="mailto:fransolux@gmail.com">fransolux@gmail.com</a>
            </li>
          </ul>
          <div className={styles.buttons}>
            <a
              href="https://www.linkedin.com/in/espinosa-franco/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://www.tiktok.com/@fransolux"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
            <a
              href="https://www.instagram.com/fransolux/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPopUp;
