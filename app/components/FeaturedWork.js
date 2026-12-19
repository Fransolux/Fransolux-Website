import styles from "@/styles/modules/featuredwork.module.css";
import { getPreviewImages } from "@/utils/getPreviewImages";
import { WorkList } from "@/utils/Projects";
import ProjectCard from "@/utils/ProjectCard";

// Hoy se muestran todos los proyectos.
// Para mostrar solo los destacados: WorkList.filter((project) => project.featured)
function FeaturedWork() {
  return (
    <section className={styles.container} id="trabajo-destacado">
      <h2>Trabajo destacado</h2>
      <div className={styles.cards}>
        {WorkList.map((project, index) => (
          <ProjectCard
            key={project.slug}
            href={`/proyectos/${project.slug}`}
            cover={project.cover}
            title={project.header.content.title}
            preview={getPreviewImages(project.slug)}
            priority={index === 0}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedWork;
