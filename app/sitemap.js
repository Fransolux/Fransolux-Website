import { WorkList } from "@/utils/Projects";

const SITE_URL = "https://fransolux.com/"; // poné tu dominio real, sin barra al final

export default function sitemap() {
  return [
    { url: SITE_URL, lastModified: new Date() },
    ...WorkList.map((project) => ({
      url: `${SITE_URL}/proyectos/${project.slug}`,
      lastModified: new Date(),
    })),
  ];
}
