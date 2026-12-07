import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const inbox = "data/stephan/concepten.json";
const catalog = "src/knowledge-cards/data/stephan-approved.json";

function post(overrides = {}) {
  const id = overrides.id ?? "9999999999999999911";
  return {
    id,
    url: `https://x.com/springfield1952/status/${id}?s=20`,
    publicatiedatum: "2026-02-28",
    auteur: "Stephan",
    tekst: '  Testtekst met "aanhalingstekens".\nTweede regel.  ',
    thema: "Bestuur",
    titel: "Synthetische importtest",
    samenvatting: "De samenvatting staat apart van de originele testtekst.",
    samenvattingDoor: "ai",
    inzichten: ["Inzicht één", "Inzicht twee", "Inzicht drie"],
    ...overrides,
  };
}

async function fixture(t) {
  const sandbox = await mkdtemp(join(tmpdir(), "voc-stephan-test-"));
  t.after(() => rm(sandbox, { force: true, recursive: true }));
  for (const file of ["scripts/stephan.mjs", "src/themes.ts", "src/knowledge-cards/model.ts", "src/knowledge-cards/stephan-import.ts", catalog]) {
    await mkdir(dirname(join(sandbox, file)), { recursive: true });
    if (file === catalog) await writeFile(join(sandbox, file), "[]\n");
    else await copyFile(join(root, file), join(sandbox, file));
  }
  return {
    run: (...args) => spawnSync(process.execPath, ["--experimental-strip-types", "scripts/stephan.mjs", ...args], { cwd: sandbox, encoding: "utf8" }),
    json: async (name, value) => writeFile(join(sandbox, name), JSON.stringify(value)),
    text: async (name, value) => writeFile(join(sandbox, name), value),
    read: async (name) => JSON.parse(await readFile(join(sandbox, name), "utf8")),
  };
}

function successful(result) {
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

function rejected(result, message) {
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, message);
}

test("JSON blijft concept tot akkoord en bewaart de oorspronkelijke tekst letterlijk", async (t) => {
  const files = await fixture(t);
  const input = post({ bronbeperking: "Koppeling met de oude VOC-kaart nog te bevestigen." });
  await files.json("post.json", [input]);
  assert.match(successful(files.run("import", "post.json")), /1 conceptbericht/);
  assert.deepEqual(await files.read(catalog), []);
  assert.equal((await files.read(inbox))[0].tekst, input.tekst);
  assert.match(successful(files.run("review", input.id)), /Oorspronkelijk X-bericht[\s\S]*AI-samenvatting/u);

  successful(files.run("approve", input.id));
  const [approved] = await files.read(catalog);
  assert.equal(approved.bericht.tekst, input.tekst);
  assert.equal(approved.bericht.bronbeperking, input.bronbeperking);
  assert.equal(approved.bericht.url, `https://x.com/springfield1952/status/${input.id}`);
  assert.equal(new Date(approved.goedgekeurdOp).toISOString(), approved.goedgekeurdOp);
  assert.match(successful(files.run("list")), /goedgekeurd/);
  rejected(files.run("import", "post.json"), /Dubbel X-ID/);
  rejected(files.run("approve", input.id), /al goedgekeurd/);
});

test("CSV accepteert komma en puntkomma, BOM en een meerregelig geciteerd veld", async (t) => {
  const files = await fixture(t);
  for (const [index, delimiter] of [",", ";"].entries()) {
    const input = post({ id: `999999999999999992${index}`, tekst: 'Regel, één; met "tekst".\r\nRegel twee.' });
    const { inzichten, ...fields } = input;
    const data = { ...fields, inzicht1: inzichten[0], inzicht2: inzichten[1], inzicht3: inzichten[2] };
    const cell = (value) => `"${value.replaceAll('"', '""')}"`;
    await files.text("posts.csv", `\uFEFF${Object.keys(data).join(delimiter)}\r\n${Object.values(data).map(cell).join(delimiter)}\r\n`);
    successful(files.run("import", "posts.csv"));
    assert.equal((await files.read(inbox))[index].tekst, input.tekst);
  }
  assert.deepEqual(await files.read(catalog), []);
  await files.text("posts.csv", "id,url\n1,2\n");
  rejected(files.run("import", "posts.csv"), /Ontbrekende CSV-kolommen/);
  assert.equal((await files.read(inbox)).length, 2);
});

test("ongeldige velden en dubbele IDs breken de hele import af", async (t) => {
  const files = await fixture(t);
  const initial = post();
  const other = post({ id: "9999999999999999932" });
  await files.json("first.json", [initial]);
  successful(files.run("import", "first.json"));
  const cases = [
    [[other, initial], /Dubbel X-ID/],
    [[other, other], /Dubbel X-ID/],
    [[other, post({ id: other.id, auteur: " " })], /veld auteur/],
    [[post({ id: other.id, samenvatting: "woord ".repeat(51) })], /1 tot 50 woorden/],
    [[post({ id: other.id, url: `https://x.com/verkeerd/status/${other.id}` })], /van @springfield1952/],
    [[post({ id: other.id, url: `https://x.com/springfield1952/status/${initial.id}` })], /van @springfield1952/],
    [[post({ id: other.id, url: `https://x.com.example.com/springfield1952/status/${other.id}` })], /van @springfield1952/],
    [[post({ id: other.id, publicatiedatum: "2026-02-30" })], /geldige publicatiedatum/],
    [[post({ id: other.id, thema: "Anders" })], /Onbekend VOC-thema/],
    [[post({ id: other.id, inzichten: ["Eén", "Twee"] })], /precies drie/],
  ];
  for (const [data, reason] of cases) {
    await files.json("invalid.json", data);
    rejected(files.run("import", "invalid.json"), reason);
  }
  rejected(files.run("approve", initial.id, other.id), /Geen concept gevonden/);
  assert.deepEqual((await files.read(inbox)).map(({ id }) => id), [initial.id]);
  assert.deepEqual(await files.read(catalog), []);
});

test("een screenshot bewaart het origineel onder een stabiel ID zonder X-metadata", async (t) => {
  const files = await fixture(t);
  const image = await readFile(join(root, "public/favicon.png"));
  const id = createHash("sha256").update(image).digest("hex");
  const { url, publicatiedatum, ...content } = post({ id });
  const input = {
    ...content,
    bron: "screenshot",
    afbeelding: `data:image/png;base64,${image.toString("base64")}`,
    bronbeperking: "Een deel van de regel is afgesneden.",
  };
  await files.json("wrong-id.json", [{ ...input, id: "a".repeat(64) }]);
  rejected(files.run("import", "wrong-id.json"), /komen niet overeen/);
  await files.json("wrong-date.json", [{ ...input, url, publicatiedatum }]);
  rejected(files.run("import", "wrong-date.json"), /heeft geen X-berichtlink of publicatiedatum/);
  await files.json("shot.json", [input]);
  assert.match(successful(files.run("import", "shot.json")), /1 conceptbericht/);
  assert.deepEqual(await files.read(inbox), [input]);
  assert.deepEqual(await files.read(catalog), []);
  const review = successful(files.run("review", id));
  assert.match(review, /Bron: screenshot van X-bericht van Stephan\./u);
  assert.match(review, /Transcriptie van de screenshot/u);
  rejected(files.run("import", "shot.json"), /Dubbel screenshot-ID/u);
  successful(files.run("approve", id));
  assert.deepEqual((await files.read(catalog))[0].bericht, input);
});
