import { createHash, randomUUID } from "node:crypto";
import { mkdir, open, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateApprovedStephanRecord, validateStephanRecord } from "../src/knowledge-cards/stephan-import.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const inboxPath = join(root, "data/stephan/concepten.json");
const approvedPath = join(root, "src/knowledge-cards/data/stephan-approved.json");
const lockPath = join(dirname(inboxPath), "import.lock");

const help = `Lokaal beheer van X-berichten van Stephan

pnpm run stephan import <bestand.json|bestand.csv>
pnpm run stephan list
pnpm run stephan review <bericht-ID>
pnpm run stephan approve <bericht-ID> [bericht-ID ...]

Import maakt concepten. Gebruik approve pas na inhoudelijke controle.
De aparte goedkeuringsstap maakt kaarten beschikbaar voor een lokale build.
Voorbeeld en formaat staan in docs/stephan-import.md.`;

function parseCsv(text) {
  const firstLine = text.split(/\r\n|[\r\n]/u, 1)[0];
  const delimiter = firstLine.includes(";") ? ";" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  let closedQuote = false;

  function finishCell() {
    row.push(cell);
    cell = "";
    closedQuote = false;
  }

  function finishRow() {
    finishCell();
    if (row.some((value) => value.trim())) rows.push(row);
    row = [];
  }

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character !== '"') {
        cell += character;
      } else if (text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else {
        quoted = false;
        closedQuote = true;
      }
    } else if (character === delimiter) {
      finishCell();
    } else if (character === "\n" || character === "\r") {
      finishRow();
      if (character === "\r" && text[index + 1] === "\n") index += 1;
    } else if (character === '"' && !cell && !closedQuote) {
      quoted = true;
    } else if (character === '"' || closedQuote) {
      throw new TypeError("Gebruik dubbele aanhalingstekens om een CSV-veld te citeren en verdubbel aanhalingstekens in de inhoud.");
    } else {
      cell += character;
    }
  }
  if (quoted) throw new TypeError("Een geciteerd CSV-veld is niet afgesloten.");
  if (row.length || cell || closedQuote) finishRow();

  const [head, ...data] = rows;
  if (!head) throw new TypeError("Het CSV-bestand heeft geen kopregel.");
  const columns = head.map((name) => name.trim());
  const required = ["id", "url", "publicatiedatum", "auteur", "tekst", "thema", "titel", "samenvatting", "inzicht1", "inzicht2", "inzicht3"];
  if (new Set(columns).size !== columns.length) throw new TypeError("De CSV-kopregel bevat dubbele kolomnamen.");
  const missing = required.filter((name) => !columns.includes(name));
  if (missing.length) throw new TypeError(`Ontbrekende CSV-kolommen: ${missing.join(", ")}.`);

  return data.map((record, index) => {
    if (record.length !== columns.length) throw new TypeError(`CSV-bericht ${index + 1} heeft een verkeerd aantal velden.`);
    const { inzicht1, inzicht2, inzicht3, ...fields } = Object.fromEntries(columns.map((name, offset) => [name, record[offset]]));
    return { ...fields, inzichten: [inzicht1, inzicht2, inzicht3] };
  });
}

function records(input, validate) {
  if (!Array.isArray(input)) throw new TypeError("Verwacht een lijst van berichten in een JSON-array.");
  return input.map((record, index) => {
    try {
      return validate(record);
    } catch (error) {
      throw new Error(`Bericht ${index + 1}. ${error.message}`);
    }
  });
}

async function readJson(path, missingAllowed = false) {
  try {
    return JSON.parse((await readFile(path, "utf8")).replace(/^\uFEFF/u, ""));
  } catch (error) {
    if (missingAllowed && error.code === "ENOENT") return [];
    throw error;
  }
}

async function loadStore() {
  const drafts = records(await readJson(inboxPath, true), validateStephanRecord);
  const approved = records(await readJson(approvedPath), validateApprovedStephanRecord);
  return { drafts, approved };
}

async function writeJson(path, data) {
  const temporary = `${path}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, `${JSON.stringify(data, null, 2)}\n`, { flag: "wx" });
    await rename(temporary, path);
  } finally {
    await rm(temporary, { force: true });
  }
}

async function withStoreLock(action) {
  await mkdir(dirname(inboxPath), { recursive: true });
  let lock;
  try {
    lock = await open(lockPath, "wx");
  } catch (error) {
    if (error.code === "EEXIST") throw new Error(`Een andere import of goedkeuring houdt ${lockPath} bezet.`);
    throw error;
  }
  try {
    return await action();
  } finally {
    await lock.close();
    await rm(lockPath, { force: true });
  }
}

async function importPosts(filename) {
  const extension = extname(filename).toLowerCase();
  if (extension !== ".json" && extension !== ".csv") throw new TypeError("Kies een .json- of .csv-bestand.");
  const text = (await readFile(filename, "utf8")).replace(/^\uFEFF/u, "");
  const incoming = records(extension === ".csv" ? parseCsv(text) : JSON.parse(text), validateStephanRecord);
  for (const post of incoming.filter(({ bron }) => bron === "screenshot")) {
    const encoded = post.afbeelding.slice("data:image/png;base64,".length);
    const png = Buffer.from(encoded, "base64");
    const signature = Buffer.from("89504e470d0a1a0a", "hex");
    if (png.toString("base64") !== encoded || !png.subarray(0, 8).equals(signature) ||
        createHash("sha256").update(png).digest("hex") !== post.id) {
      throw new Error(`Het interne ID of de PNG-gegevens komen niet overeen voor screenshot ${post.id}.`);
    }
  }

  await withStoreLock(async () => {
    const { drafts, approved } = await loadStore();
    const known = new Set([...drafts.map(({ id }) => id), ...approved.map(({ bericht }) => bericht.id)]);
    for (const post of incoming) {
      if (known.has(post.id)) throw new Error(`Dubbel ${post.bron === "screenshot" ? "screenshot-ID" : "X-ID"} ${post.id}. De import is afgebroken.`);
      known.add(post.id);
    }
    if (incoming.length) await writeJson(inboxPath, [...drafts, ...incoming]);
    console.log(`${incoming.length} conceptbericht(en) opgeslagen voor controle.`);
  });
}

async function approvePosts(ids) {
  if (new Set(ids).size !== ids.length) throw new Error("Gebruik elk goed te keuren X-ID één keer.");
  await withStoreLock(async () => {
    const { drafts, approved } = await loadStore();
    const approvedIds = new Set(approved.map(({ bericht }) => bericht.id));
    const goedgekeurdOp = new Date().toISOString();
    const additions = ids.map((id) => {
      if (approvedIds.has(id)) throw new Error(`X-ID ${id} is al goedgekeurd.`);
      const bericht = drafts.find((post) => post.id === id);
      if (!bericht) throw new Error(`Geen concept gevonden voor X-ID ${id}.`);
      return { bericht, goedgekeurdOp };
    });
    await writeJson(approvedPath, [...approved, ...additions]);
    console.log(`${additions.length} bericht(en) goedgekeurd voor de lokale kenniskaarten.`);
  });
}

async function inspectStore(id) {
  const { drafts, approved } = await loadStore();
  const approvedById = new Map(approved.map(({ bericht, goedgekeurdOp }) => [bericht.id, { bericht, goedgekeurdOp }]));
  const posts = new Map([...drafts, ...approved.map(({ bericht }) => bericht)].map((post) => [post.id, post]));
  if (!id) {
    for (const post of posts.values()) {
      console.log(`${post.id}  ${approvedById.has(post.id) ? "goedgekeurd" : "concept"}  ${post.thema}  ${post.titel}`);
    }
    if (!posts.size) console.log("Er zijn nog geen geïmporteerde berichten.");
    return;
  }
  const post = posts.get(id);
  if (!post) throw new Error(`Geen bericht gevonden voor X-ID ${id}.`);
  console.log(`${post.id}  ${post.auteur}  ${post.thema}\n${post.titel}`);
  if (post.bronbeperking) console.log(post.bronbeperking);
  if (post.bron === "screenshot") {
    console.log("Bron: screenshot van X-bericht van Stephan.");
    console.log(`\nTranscriptie van de screenshot\n${post.tekst}\n`);
  } else {
    console.log(`${post.publicatiedatum}\n${post.url}\n\nOorspronkelijk X-bericht\n${post.tekst}\n`);
  }
  console.log(`${post.samenvattingDoor === "ai" ? "AI-samenvatting" : "Samenvatting"}\n${post.samenvatting}\n`);
  post.inzichten.forEach((insight, index) => console.log(`${index + 1}. ${insight}`));
}

const args = process.argv.slice(2);
if (args[0] === "--") args.shift();
const [action, ...parameters] = args;
try {
  if (!action || action === "--help" || action === "help") console.log(help);
  else if (action === "import" && parameters.length === 1) await importPosts(parameters[0]);
  else if (action === "approve" && parameters.length) await approvePosts(parameters);
  else if (action === "list" && parameters.length === 0) await inspectStore();
  else if (action === "review" && parameters.length === 1) await inspectStore(parameters[0]);
  else throw new Error(`Onbekende opdracht.\n\n${help}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
