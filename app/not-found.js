import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="contenido" tabIndex={-1} className={styles.container}>
      <h1>Página no encontrada</h1>
      <p>La página que buscás no existe o cambió de lugar.</p>
      <Link href="/" className="primary-cta">
        Volver al inicio
      </Link>
    </main>
  );
}
