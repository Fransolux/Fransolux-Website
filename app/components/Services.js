import styles from "@/styles/modules/services.module.css";
import Image from "next/image";

const SERVICES = [
  {
    icon: "/sitiosweb-icono.svg",
    title: "Sitios web",
    text: "Diseño y desarrollo de sitios web para marcas, empresas y particulares.",
    tags: ["Diseño", "UX/UI", "Desarrollo", "Responsive"],
  },
  {
    icon: "/identidadvisual-icono.svg",
    title: "Identidad visual",
    text: "Sistemas visuales para proyectos que necesitan construir o reforzar su identidad.",
    tags: ["Identidad", "Dirección visual", "Logotipos"],
  },
  {
    icon: "/diseñografico-icono.svg",
    title: "Diseño gráfico",
    text: "Piezas gráficas para comunicar una marca de manera consistente.",
    tags: ["Papelería", "Redes sociales", "Material impreso"],
  },
];

function Services() {
  return (
    <section className={styles.container} id="servicios">
      <h2>Mis servicios</h2>
      <div className={styles.cards}>
        {SERVICES.map((item) => (
          <div key={item.title} className={styles.card}>
            <div className={styles.cardIcon}>
              <Image src={item.icon} alt="" width={48} height={48} />
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardText}>
                <span>{item.title}</span>
                <p>{item.text}</p>
              </div>
              <div className={styles.cardTags}>
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
