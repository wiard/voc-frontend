import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.argv[2];
assert.ok(root, "Geef de map met het gebouwde publieke artifact op.");

const formerName = "Verenigd Onafhankelijk Collectief";
const meaning = "Vrijheid, Onafhankelijkheid en Creativiteit";
const words = ["VRIJHEID", "ONAFHANKELIJKHEID", "CREATIVITEIT"];
const style = '<link rel="stylesheet" href="assets/voc-legacy-logo.css">';
const oldHeader = '<span class="beeldmerk-naam">' + formerName + '</span>';
const newHeader = '<span class="beeldmerk-naam">' + words.join("<br>") + '</span>';

function replaceExact(source, original, replacement, expectedCount = 1) {
  assert.equal(source.split(original).length - 1, expectedCount, original);
  return source.replaceAll(original, replacement);
}

async function read(relative) {
  return readFile(join(root, relative), "utf8");
}

await read("assets/voc-legacy-logo.css");
const files = await readdir(root);
const updated = new Map();

for (const name of files.filter(name => name.endsWith(".html"))) {
  const page = await read(name);
  if (!page.includes(oldHeader)) continue;
  let html = replaceExact(page, oldHeader, newHeader);
  html = replaceExact(html, "VOC · " + formerName, "VOC · " + meaning);
  if (name === "geschiedenis.html") html = replaceExact(html, "als afkorting van " + formerName, "als afkorting van " + meaning);
  updated.set(name, replaceExact(html, "</head>", "  " + style + "\n</head>"));
}
assert.equal(updated.size, 11, "Het aantal oude dossierpagina’s met een VOC-beeldmerk is veranderd.");

const previous = await read("vorige-homepage.html");
const originalEntry = previous.match(/<script type="module" crossorigin src="\/assets\/(index-[\w-]+\.js)"><\/script>/)?.[1];
assert.ok(originalEntry, "Geen React-entry gevonden voor de vorige homepage.");
let entry = await read("assets/" + originalEntry);
const originalHub = entry.match(/import\(\x60\.\/(KnowledgeHub-[\w-]+\.js)\x60\)/)?.[1];
assert.ok(originalHub, "Geen kennisbankmodule gevonden voor de vorige homepage.");

const labels = /className:\x60(?:hidden )?(text-\[\.68rem\] font-extrabold uppercase leading-\[1\.25\] tracking-\[\.12em\])(?: sm:block)?\x60,children:\[\x60Verenigd\x60,(\(0,[\w$]+\.jsx\)\(\x60br\x60,\{\}\)),\x60Onafhankelijk Collectief\x60\]/g;
assert.equal(Array.from(entry.matchAll(labels)).length, 2, "De twee React-woordmerken op de vorige homepage zijn veranderd.");
entry = entry.replace(labels, (_, classes, br) =>
  "className:" + JSON.stringify("voc-legacy-name " + classes) + ",children:[" + words.map(word => JSON.stringify(word)).join("," + br + ",") + "]"
);
const badges = /className:\x60(grid h-12 w-12 place-items-center rounded-full bg-\[#c8ff62\] font-black tracking-\[-\.08em\] text-\[#10264b\])\x60,children:\x60VOC\x60/g;
assert.equal(Array.from(entry.matchAll(badges)).length, 2, "De twee logo’s op de vorige homepage zijn veranderd.");
entry = entry.replace(badges, (_, classes) => "className:" + JSON.stringify("voc-legacy-badge " + classes) + ',children:"VOC"');
entry = replaceExact(entry, formerName, meaning);

let hub = replaceExact(await read("assets/" + originalHub), "als afkorting van " + formerName, "als afkorting van " + meaning);
const version = createHash("sha256").update(entry).update(hub).digest("hex").slice(0, 12);
const brandedEntry = "index-voc-logo-" + version + ".js";
const brandedHub = "KnowledgeHub-voc-logo-" + version + ".js";
entry = replaceExact(entry, "./" + originalHub, "./" + brandedHub);
hub = replaceExact(hub, "./" + originalEntry, "./" + brandedEntry);
updated.set("assets/" + brandedEntry, entry);
updated.set("assets/" + brandedHub, hub);

const previousWithName = replaceExact(previous, formerName, meaning);
const previousWithEntry = replaceExact(previousWithName, "/assets/" + originalEntry, "/assets/" + brandedEntry);
updated.set("vorige-homepage.html", replaceExact(previousWithEntry, "</head>", "  " + style + "\n  </head>"));
updated.set("data/knowledge-catalog.json", replaceExact(await read("data/knowledge-catalog.json"), "als afkorting van " + formerName, "als afkorting van " + meaning));

for (const [file, contents] of updated) {
  await writeFile(join(root, file), contents);
}
console.log("VOC-beeldmerk bijgewerkt op 11 dossierpagina’s en de vorige homepage.");
