import fs from "node:fs";
import path from "node:path";

export function getPreviewImages(slug) {
  const dir = path.join(process.cwd(), "public", "projects", slug);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir, { recursive: true })
    .map((file) => file.split(path.sep).join("/"))
    .filter((file) =>
      /^_pre-.*\.(jpe?g|png|webp|avif|gif)$/i.test(path.posix.basename(file)),
    )
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/projects/${slug}/${file}`);
}
