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
const publishedPunk = (number, style, metadata = {}) => ({ status: "published", number, style, ...metadata });

test("PLATO Studio behoudt de oorspronkelijke collectie en ondersteunt uitbreiding", async t => {
  const vite = await createServer({
    root,
    configFile: false,
    server: { middlewareMode: true, ws: false, watch: null },
    appType: "custom",
  });
  t.after(() => vite.close());
  const { createStudioCatalog, filterStudioPortraits, numberFromQuery, saveStudioSelection, studioCatalog, studioExamples,
    studioFacetOptions, studioImage, studioStyles } =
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
      assert.deepEqual(studioImage(id), { src: url, resolution: 64, rendering: "pixelated" });
      assert.equal(published.get(url), hash);
      assert.equal(checksum(await readFile(join(root, "public", url))), hash);
      assert.equal(checksum(await readFile(join(root, "dist", url))), hash);
    }
    assert.deepEqual(studioCatalog.archetypes.map(punk => punk.number), [49, 50, 51, 52, 53, 54, 55, 56]);
  });

  await t.test("genummerde stijlmetadata kan de catalogus uitbreiden tot 10.000", () => {
    const metadata = Array.from({ length: 8500 }, (_, index) =>
      publishedPunk(index + 1501, index === 8499 ? "3d-animation" : "modern-anime"),
    );
    const catalog = createStudioCatalog(metadata);
    assert.equal(catalog.all.length, 10000);
    assert.equal(catalog.byFilter.get("original").length, 1500);
    assert.equal(catalog.byFilter.get("modern-anime").length, 8499);
    const [highResolution] = filterStudioPortraits(catalog, "3d-animation", "Punk #10000", {});
    assert.equal(highResolution.asset, "assets/plato-studio/punk-10000.png");
    assert.equal(highResolution.resolution, 256);
    assert.equal(catalog.byNumber.get(numberFromQuery("Punk #00049")).id, "denker");
    assert.equal(catalog.byNumber.get(numberFromQuery("#04177")).name, "Punk #4177");
    assert.equal(numberFromQuery("Punk 49a"), 0);
    assert.throws(() => createStudioCatalog([publishedPunk(10001, "van-gogh")]), /Ongeldig of dubbel/u);
    assert.throws(() => createStudioCatalog([publishedPunk(1500, "modern-anime")]), /Ongeldig of dubbel/u);
    assert.throws(() => createStudioCatalog([publishedPunk(1501, "onbekend")]), /Ongeldig of dubbel/u);
    assert.throws(() => createStudioCatalog(Array(2).fill(publishedPunk(1501, "modern-anime"))), /Ongeldig of dubbel/u);
    assert.throws(() => createStudioCatalog([publishedPunk(1501, "original", { edition: "sixties-film" })]), /Ongeldige subcollectie/u);
    assert.throws(() => createStudioCatalog([publishedPunk(1501, "original", { facets: { colour: "" } })]), /Ongeldige filtermetadata/u);
    assert.throws(() => createStudioCatalog([publishedPunk(1501, "van-gogh", { resolution: 128 })]), /Ongeldige resolutie/u);
  });

  await t.test("elf collecties, Sixties-edities en optionele kenmerken combineren met zoeken op nummer", () => {
    assert.deepEqual(studioStyles.map(({ id }) => id), [
      "original", "modern-anime", "silent-cinema", "hollywood-1930s-pixel", "swinging-sixties",
      "hollywood-classics", "3d-animation", "emerald-fantasy", "cubist-dora-maar", "van-gogh", "fabelwereld-punks",
    ]);
    assert.equal(studioCatalog.byFilter.get("swinging-sixties").length, 6);
    assert.equal(studioCatalog.byFilter.get("sixties-film").length, 3);
    assert.equal(studioCatalog.byFilter.get("sixties-music").length, 3);
    assert.deepEqual(studioFacetOptions(studioCatalog.byFilter.get("original")), []);
    assert.deepEqual(studioFacetOptions(studioCatalog.byFilter.get("modern-anime")), [
      { id: "expression", label: "Gezichtsuitdrukking", values: ["ontspannen blik"] },
    ]);
    assert.deepEqual(filterStudioPortraits(studioCatalog, "swinging-sixties", "", { expression: "lichte glimlach" }).map(p => p.number), [4302]);
    assert.equal(filterStudioPortraits(studioCatalog, "sixties-film", "#04302", {}).length, 0);
    assert.equal(filterStudioPortraits(studioCatalog, "all", "#04302", { expression: "rustige mond" }).length, 0);
    assert.equal(filterStudioPortraits(studioCatalog, "archetypes", "00049", {})[0].id, "denker");
    assert.deepEqual(studioCatalog.byFilter.get("fabelwereld-punks"), []);
    assert.equal(studioExamples.has("fabelwereld-punks"), false);
    const future = createStudioCatalog([
      publishedPunk(1501, "3d-animation", { facets: { ageAppearance: "Volwassen", clothingStyle: "Formeel", colour: "Blauw" } }),
      publishedPunk(1502, "3d-animation", { facets: { colour: "Blauw" } }),
    ]);
    assert.deepEqual(studioFacetOptions(future.byFilter.get("3d-animation")).map(facet => facet.id),
      ["ageAppearance", "clothingStyle", "colour"]);
    assert.deepEqual(filterStudioPortraits(future, "3d-animation", "", { clothingStyle: "Formeel", colour: "Blauw" }).map(p => p.number), [1501]);
  });

  await t.test("alleen gepubliceerde, genummerde Punks tellen mee en Van Gogh reserveert geen nummers", () => {
    const future = createStudioCatalog([
      { status: "approved-trial", style: "emerald-fantasy", number: 9997 },
      { status: "draft", style: "cubist-dora-maar", number: 9998 },
      { status: "approved-trial", style: "fabelwereld-punks", number: 9999 },
      publishedPunk(9997, "van-gogh", { resolution: 64 }),
      publishedPunk(10000, "emerald-fantasy"),
    ]);
    assert.equal(future.all.length, 1502);
    assert.deepEqual(future.byFilter.get("emerald-fantasy").map(p => p.number), [10000]);
    assert.deepEqual(future.byFilter.get("cubist-dora-maar"), []);
    assert.equal(future.byNumber.has(9998), false);
    assert.equal(future.byNumber.has(9999), false);
    assert.deepEqual([future.byNumber.get(9997).resolution, future.byNumber.get(9997).rendering], [64, "smooth"]);
    assert.throws(() => saveStudioSelection({ avatar: studioExamples.get("hollywood-classics") }), /nog niet kiesbaar/u);
    assert.throws(() => createStudioCatalog([publishedPunk(null, "van-gogh")]), /Ongeldig of dubbel/u);
    const vanGogh = Array.from({ length: 810 }, (_, index) => publishedPunk(1501 + index, "van-gogh"));
    assert.equal(createStudioCatalog(vanGogh.slice(0, 809)).byFilter.get("van-gogh").length, 809);
    assert.throws(() => createStudioCatalog(vanGogh), /maximaal 809/u);
  });

  await t.test("64px-Punks en goedgekeurde 256px-voorbeelden worden op hun eigen formaat geladen", async () => {
    const artwork = [...studioCatalog.all.filter(punk => punk.asset), ...studioExamples.values()];
    const approvedExamples = new Map([
      ["HC-0001", "e39fcc395a492ae9acb89d6c1aba3dd7f900a1dcfc4b4f45c6f7e245ece3724c"],
      ["3DA-0001", "d822230d13da933565324fdce8a873ab4e809a10e5c3e99200203efd0cb32458"],
    ]);
    for (const picture of artwork) {
      const { src, resolution, rendering } = studioImage(picture.id);
      const png = await readFile(join(root, "public", src));
      assert.equal(png.subarray(0, 16).toString("hex"), "89504e470d0a1a0a0000000d49484452");
      assert.equal(png.readUInt32BE(16), resolution);
      assert.equal(png.readUInt32BE(20), resolution);
      assert.deepEqual(await readFile(join(root, "dist", src)), png);
      if (approvedExamples.has(picture.id)) {
        assert.equal(resolution, 256);
        assert.equal(rendering, "smooth");
        assert.equal(checksum(png), approvedExamples.get(picture.id));
        assert.equal(studioCatalog.byId.has(picture.id), false);
      }
    }
  });
});
