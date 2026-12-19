"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/styles/modules/footer.module.css";
import ContactPopUp from "@/utils/ContactPopUp/ContactPopUp";
import { scrollToSection } from "@/utils/Helpers";
import Logo from "@/utils/Logo/Logo";

function Footer() {
  const pathname = usePathname();
  const [popupOpen, setPopupOpen] = useState(false);

  const isProjectsIndex = pathname === "/proyectos";
  const isProjectDetail = pathname.startsWith("/proyectos/");
  const isInProjects = isProjectsIndex || isProjectDetail;

  return (
    <>
      <footer className={styles.container} id="footer">
        <div className={styles.top}>
          <Logo accent="var(--white)" primary="var(--white)" />

          {/* Los links cambian según la página */}
          <nav aria-label="Pie de página">
            <ul className={styles.links}>
              {isInProjects && (
                <li>
                  <Link href="/">Inicio</Link>
                </li>
              )}

              {!isInProjects && (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("trabajo-destacado")}
                    >
                      Trabajos
                    </button>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("servicios")}
                    >
                      Servicios
                    </button>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("sobre-mi")}
                    >
                      Sobre mí
                    </button>
                  </li>
                </>
              )}

              <li className={styles.contactLink}>
                <button
                  type="button"
                  className="secondary-cta"
                  onClick={() => setPopupOpen(true)}
                >
                  Contactame
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <div className={styles.contact}>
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
            <a href="mailto:fransolux@gmail.com">fransolux@gmail.com</a>
          </div>

          <span suppressHydrationWarning>
            © {new Date().getFullYear()} Fransolux
          </span>
        </div>
      </footer>
      <ContactPopUp isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}

export default Footer;
