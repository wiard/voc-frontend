import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const inventory = new URL("../../docs/plato-studio-inventaris.tsv", import.meta.url);
const originalManifest = new URL("../../releases/figma-make-20261207/plato-punks-overlay/PORTRAITS-SHA256SUMS", import.meta.url);
const checksum = data => createHash("sha256").update(data).digest("hex");

test("PLATO Studio behoudt de oorspronkelijke collectie en ondersteunt uitbreiding", async t => {
  const vite = await createServer({
    root,
    configFile: false,
    server: { middlewareMode: true, ws: false, watch: null },
    appType: "custom",
  });
  t.after(() => vite.close());
  const { createStudioCatalog, numberFromQuery, studioCatalog, studioPortraitImage } =
    await vite.ssrLoadModule("/src/plato-studio-catalog.ts");

  await t.test("1.500 PNG's, nummers, paden en metadata blijven gelijk aan de inventaris", async () => {
    const rows = (await readFile(inventory, "utf8")).trimEnd().split("\n").slice(1);
    const published = new Map((await readFile(originalManifest, "utf8")).trimEnd().split("\n").map(line => {
      const [hash, name] = line.split(/\s+/u);
      return [`/assets/${name}`, hash];
    }));
    assert.equal(published.size, 1500);
    assert.equal(rows.length, 1500);
    for (const [index, row] of rows.entries()) {
      const [number, id, label, archetype, english, color, url, hash] = row.split("\t");
      const punk = studioCatalog.all[index];
      assert.equal(Number(number), index + 1);
      assert.deepEqual([punk.number, punk.id, punk.name, punk.archetypeName ?? "", punk.originalName ?? "", punk.color ?? ""],
        [Number(number), id, label, archetype, english, color]);
      assert.equal(studioPortraitImage(id), url);
      assert.equal(published.get(url), hash);
      assert.equal(checksum(await readFile(join(root, "public", url))), hash);
      assert.equal(checksum(await readFile(join(root, "dist", url))), hash);
    }
    assert.deepEqual(studioCatalog.archetypes.map(punk => punk.number), [49, 50, 51, 52, 53, 54, 55, 56]);
  });

  await t.test("genummerde stijlmetadata kan de catalogus uitbreiden tot 10.000", () => {
    const metadata = Array.from({ length: 8500 }, (_, index) => ({ number: index + 1501, style: "anime" }));
    const catalog = createStudioCatalog(metadata);
    assert.equal(catalog.all.length, 10000);
    assert.equal(catalog.byStyle.get("original").length, 1500);
    assert.equal(catalog.byStyle.get("anime").length, 8500);
    assert.equal(catalog.byNumber.get(numberFromQuery("Punk #10000")).asset, "assets/plato-studio/punk-10000.png");
    assert.equal(catalog.byNumber.get(numberFromQuery("Punk #00049")).id, "denker");
    assert.equal(catalog.byNumber.get(numberFromQuery("#04177")).name, "Punk #4177");
    assert.equal(numberFromQuery("Punk 49a"), 0);
    assert.throws(() => createStudioCatalog([{ number: 1500, style: "anime" }]), /Ongeldig of dubbel/u);
    assert.throws(() => createStudioCatalog([{ number: 1501, style: "onbekend" }]), /Ongeldig of dubbel/u);
    assert.throws(() => createStudioCatalog(Array(2).fill({ number: 1501, style: "anime" })), /Ongeldig of dubbel/u);
  });

  await t.test("alle toegevoegde stijlportretten hebben eigen PNG-paden in de build", async () => {
    const sample = studioCatalog.all.filter(punk => punk.asset);
    assert.ok(sample.length);
    for (const punk of sample) {
      const png = await readFile(join(root, "public", punk.asset));
      assert.equal(png.subarray(0, 24).toString("hex"), "89504e470d0a1a0a0000000d494844520000004000000040");
      assert.deepEqual(await readFile(join(root, "dist", punk.asset)), png);
    }
  });
});
