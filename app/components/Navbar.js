"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/styles/modules/navbar.module.css";
import ContactPopUp from "@/utils/ContactPopUp/ContactPopUp";
import { scrollToSection } from "@/utils/Helpers";
import Logo from "@/utils/Logo/Logo";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const menuId = useId();

  // El menú mobile se cierra con Escape (y el foco vuelve al botón)
  // o al tocar fuera del encabezado.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const isProjectsIndex = pathname === "/proyectos";
  const isProjectDetail = pathname.startsWith("/proyectos/");
  const isInProjects = isProjectsIndex || isProjectDetail;

  const closeMenu = () => setMenuOpen(false);

  const goToSection = (id) => {
    closeMenu();
    scrollToSection(id);
  };

  // Links compartidos por el menú de escritorio y el mobile
  const links = (
    <>
      {isInProjects && (
        <li>
          <Link href="/" onClick={closeMenu}>
            Inicio
          </Link>
        </li>
      )}

      {!isInProjects && (
        <>
          <li>
            <button
              type="button"
              onClick={() => goToSection("trabajo-destacado")}
            >
              Trabajos
            </button>
          </li>
          <li>
            <button type="button" onClick={() => goToSection("servicios")}>
              Servicios
            </button>
          </li>
          <li>
            <button type="button" onClick={() => goToSection("sobre-mi")}>
              Sobre mí
            </button>
          </li>
        </>
      )}
    </>
  );

  return (
    <>
      <header ref={headerRef} className={styles.header}>
        <nav className={styles.container} aria-label="Principal">
          <Logo accent="var(--primary)" primary="var(--black)" />

          <button
            type="button"
            ref={menuBtnRef}
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
          >
            <Image
              src={menuOpen ? "/menu-cerrar.svg" : "/menu-hamburguesa.svg"}
              alt=""
              width={24}
              height={24}
            />
          </button>

          {/* Escritorio: el contacto abre el popup */}
          <ul className={styles.navList}>
            {links}
            <li className={styles.contactItem}>
              <button
                type="button"
                className="primary-cta"
                onClick={() => setPopupOpen(true)}
              >
                Contactame
              </button>
            </li>
          </ul>
        </nav>

        {/* Mobile: el contacto baja al footer */}
        {menuOpen && (
          <ul id={menuId} className={styles.dropdown}>
            {links}
            <li>
              <button type="button" onClick={() => goToSection("footer")}>
                Contactame
              </button>
            </li>
          </ul>
        )}
      </header>
      <ContactPopUp isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}

export default Navbar;
