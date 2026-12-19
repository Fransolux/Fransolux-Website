import { WorkList } from "@/utils/Projects";

// Genera /sitemap.xml
export default function sitemap() {
  const baseUrl = "https://fransolux.com";

  // Sin lastModified: una fecha que cambia en cada build (new Date()) hace que
  // Google la ignore. Si querés, sumá un campo `updated` por proyecto con la
  // fecha real de su última edición y usalo acá.
  // /proyectos no se lista porque redirige a la home.
  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },

    ...WorkList.map((project) => ({
      url: `${baseUrl}/proyectos/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
