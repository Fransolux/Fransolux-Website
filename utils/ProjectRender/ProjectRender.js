import styles from "@/utils/ProjectRender/projectrender.module.css";
import ImageWithLoader from "@/utils/CustomImage/CustomImage";
import { buildBento } from "@/utils/ProjectRender/bentoLayout";
import { getProjectImages } from "@/utils/ProjectRender/projectImages";
import ReadMore from "../ReadMore/ReadMore";

/** Título, descripción y ficha del proyecto. */
function ProjectHeader({ project }) {
  const { client, year, services } = project.header.info;

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1>{project.header.content.title}</h1>
        <p>{project.header.content.text}</p>
      </div>
      <hr />
      <div className={styles.info}>
        {client && (
          <p>
            {client === "Facultad" ? (
              "Trabajo académico"
            ) : (
              <>
                <strong>Cliente / </strong>
                {client}
              </>
            )}
          </p>
        )}

        {year && (
          <p>
            <strong>Año / </strong>
            {year}
          </p>
        )}

        {services?.length > 0 && (
          <p>
            {client === "Facultad" ? (
              services.join(" - ")
            ) : (
              <>
                <strong>Servicios / </strong>
                {services.join(" - ")}
              </>
            )}
          </p>
        )}
      </div>
      <ReadMore paragraphs={project.header.content.details} />
    </header>
  );
}

/** Todas las imágenes del proyecto, en orden, formando un bento. */
function Bento({ images }) {
  const tiles = buildBento(images);

  return (
    <section className={styles.bento}>
      {tiles.map(({ image, vars }) => (
        <div key={image.src} className={styles.tile} style={vars}>
          <ImageWithLoader
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        </div>
      ))}
    </section>
  );
}

function ProjectRenderer({ project }) {
  // Las imágenes se leen solas de public/projects/<slug>.
  // (Si un proyecto define `images` a mano, se usa eso en su lugar.)
  const images =
    project.images ??
    getProjectImages(project.slug, project.header.content.title);

  return (
    <div className={styles.container}>
      <ProjectHeader project={project} />
      {images.length > 0 && <Bento images={images} />}
    </div>
  );
}

export default ProjectRenderer;
