import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const marker = 'data-voc-plan-b';

export function withPlanB(html: string, base: string) {
  if (html.includes(marker)) return html;
  const head = /<head(?:\s[^>]*)?>/iu;
  if (!head.test(html)) throw new Error("PLAN B vereist een HTML-pagina met een head-element.");

  const root = base.replace(/[&"<>]/gu, (character) => (
    { "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" }[character]!
  ));
  return html.replace(head, (tag) => `${tag}
    <link rel="stylesheet" href="${root}assets/voc-plan-b.css" ${marker}>
    <script defer src="${root}assets/voc-plan-b.js"></script>`);
}

export async function installPlanB(directory: string, base = "/") {
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  const pages = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".html"));
  await Promise.all(pages.map(async (entry) => {
    const file = join(entry.parentPath, entry.name);
    const original = await readFile(file, "utf8");
    const updated = withPlanB(original, base);
    if (original !== updated) await writeFile(file, updated);
  }));
  return pages.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2]) throw new Error("Geef de map met het gebouwde publieke artifact op.");
  console.log(`PLAN B toegevoegd aan ${await installPlanB(process.argv[2])} HTML-pagina’s.`);
}
