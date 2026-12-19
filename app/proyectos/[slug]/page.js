import { notFound } from "next/navigation";

import { WorkList } from "@/utils/Projects";

import ProjectRenderer from "@/utils/ProjectRender/ProjectRender";
import Navbar from "@/app/components/Navbar";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";
import NextProjects from "@/app/components/NextProject";

const findProject = (slug) => WorkList.find((item) => item.slug === slug);

// Solo existen los proyectos de la lista: cualquier otro slug da 404
export const dynamicParams = false;

// Genera una página estática por proyecto
export function generateStaticParams() {
  return WorkList.map((project) => ({
    slug: project.slug,
  }));
}

// Título y descripción propios de cada proyecto (SEO)
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const project = findProject(slug);

  if (!project) {
    return {};
  }

  const { title, text } = project.header.content;
  const url = `/proyectos/${project.slug}`;

  return {
    title,
    description: text,
    // Cada proyecto es su propia URL canónica (no la home)
    alternates: { canonical: url },
    // openGraph y twitter reemplazan a los del layout, así que se repiten los datos fijos
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: "Fransolux",
      url,
      title: `${title} | Fransolux`,
      description: text,
      images: [
        {
          url: project.thumbnail,
          width: 950,
          height: 712,
          alt: project.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Fransolux`,
      description: text,
      images: [project.thumbnail],
    },
  };
}

async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  // Header y footer van fuera de <main> para que sean landmarks propios
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <ProjectRenderer project={project} />
        <NextProjects currentSlug={slug} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default ProjectPage;
