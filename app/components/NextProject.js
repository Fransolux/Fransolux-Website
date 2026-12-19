import Link from "next/link";
import styles from "@/styles/modules/nextProjects.module.css";
import ImageWithLoader from "@/utils/CustomImage/CustomImage";
import { WorkList } from "@/utils/Projects";

/** Links al proyecto anterior y al siguiente (la lista da la vuelta). */
export default function NextProjects({ currentSlug }) {
  const currentIndex = WorkList.findIndex(
    (project) => project.slug === currentSlug,
  );

  if (currentIndex === -1) return null;

  const total = WorkList.length;
  const neighbors = [
    {
      label: "Proyecto anterior",
      project: WorkList[(currentIndex - 1 + total) % total],
    },
    {
      label: "Proyecto siguiente",
      project: WorkList[(currentIndex + 1) % total],
    },
  ];

  return (
    <div className={styles.wrapper}>
      <section className={styles.container}>
        <h2 className={styles.label}>También podés ver</h2>

        <div className={styles.projects}>
          {neighbors.map(({ label, project }) => (
            <Link
              key={label}
              href={`/proyectos/${project.slug}`}
              className={styles.project}
            >
              <ImageWithLoader
                src={project.thumbnail}
                alt=""
                width={950}
                height={712}
              />

              <div className={styles.info}>
                <span className={styles.direction}>{label}</span>
                <h3>{project.header.content.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
