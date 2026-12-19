// Genera /robots.txt
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://fransolux.com/sitemap.xml",
  };
}
