import styles from "@/styles/modules/hero.module.css";
import HeroWall from "@/utils/HeroWall/HeroWall";

/**
 * Imágenes del muro, en /public/hero-wall/ (.webp).
 * La primera letra del nombre indica el formato (C, V o H) y se usa
 * para que no queden dos del mismo tipo seguidas.
 */
const WORKS = [
  "C-01",
  "V-01",
  "H-01",
  "V-02",
  "H-02",
  "C-02",
  "H-03",
  "C-03",
  "V-03",
  "C-04",
  "H-04",
  "V-04",
  "H-05",
  "C-05",
  "V-05",
].map((name) => ({ src: `/hero-wall/${name}.webp` }));

function Hero() {
  return (
    <section className={styles.container} id="inicio">
      <h1 className={styles.srOnly}>
        Fransolux: diseño gráfico y desarrollo web para tu negocio
      </h1>

      <div className={styles.gallery}>
        <HeroWall items={WORKS} />
      </div>
    </section>
  );
}

export default Hero;
