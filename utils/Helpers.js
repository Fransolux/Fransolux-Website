const SCROLL_OFFSET = 64; // margen que queda arriba de la sección

// "smooth" salvo que la persona pida menos movimiento
const scrollBehavior = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

/** Vuelve al inicio de la página. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

/** Desplaza la página hasta el elemento con ese id. */
export function scrollToSection(id) {
  const section = document.getElementById(id);

  if (!section) return;

  const sectionPosition = section.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: sectionPosition - SCROLL_OFFSET,
    behavior: scrollBehavior(),
  });
}

/**
 * Botones de contacto: desde `minWidth` abren el popup,
 * en pantallas más chicas bajan al footer.
 */
export function openContact(minWidth, openPopup) {
  if (window.matchMedia(`(min-width: ${minWidth}px)`).matches) {
    openPopup();
  } else {
    scrollToSection("footer");
  }
}
