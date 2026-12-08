import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { archiveStyleSource, archiveStylesheet, withResearchArchive } from "./research-archive.ts";

const planBMarker = "data-voc-plan-b";
const backgroundMarker = "data-voc-page-background";

export function withSiteAssets(html: string, base: string) {
  const root = base.replace(/[&"<>]/gu, (character) => (
    { "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" }[character]!
  ));
  const tags: string[] = [];
  if (!html.includes(backgroundMarker)) {
    tags.push(`<link rel="stylesheet" href="${root}assets/voc-page-background.css" ${backgroundMarker}>`);
  }
  if (!html.includes(planBMarker)) {
    tags.push(
      `<link rel="stylesheet" href="${root}assets/voc-plan-b.css" ${planBMarker}>`,
      `<script defer src="${root}assets/voc-plan-b.js"></script>`,
    );
  }
  if (!tags.length) return html;
  const head = /<head(?:\s[^>]*)?>/iu;
  if (!head.test(html)) throw new Error("De gedeelde site-assets vereisen een HTML-pagina met een head-element.");
  return html.replace(head, (tag) => `${tag}\n    ${tags.join("\n    ")}`);
}

export async function installSiteAssets(directory: string, base = "/") {
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  const pages = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".html"));
  if (pages.some(entry => relative(directory, entry.parentPath) === "" && ["financien.html", "bestuur.html"].includes(entry.name))) {
    await mkdir(join(directory, "assets"), { recursive: true });
    await copyFile(archiveStyleSource, join(directory, archiveStylesheet));
  }
  await Promise.all(pages.map(async (entry) => {
    const file = join(entry.parentPath, entry.name);
    const original = await readFile(file, "utf8");
    const updated = withResearchArchive(withSiteAssets(original, base), relative(directory, file));
    if (original !== updated) await writeFile(file, updated);
  }));
  return pages.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2]) throw new Error("Geef de map met het gebouwde publieke artifact op.");
  console.log(`Gedeelde site-assets verwerkt voor ${await installSiteAssets(process.argv[2])} HTML-pagina’s.`);
}
