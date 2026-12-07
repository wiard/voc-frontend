import { themes, type Theme } from "../themes.ts";
import { normalizeSummary, toKnowledgeCard } from "./model.ts";

export const STEPHAN_NAME = "Stephan";
export const STEPHAN_ACCOUNT = "springfield1952";
export const STEPHAN_PROFILE_URL = `https://x.com/${STEPHAN_ACCOUNT}`;

type StephanContent = {
  id: string;
  auteur: string;
  tekst: string;
  thema: Theme;
  titel: string;
  samenvatting: string;
  inzichten: [string, string, string];
  samenvattingDoor?: "ai" | "mens";
  bronbeperking?: string;
};

export type StephanRecord = StephanContent & (
  | { bron?: "x"; url: string; publicatiedatum: string }
  | { bron: "screenshot"; afbeelding: string }
);

export type ApprovedStephanRecord = { bericht: StephanRecord; goedgekeurdOp: string };

function fields(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Verwacht een berichtobject met de verplichte velden.");
  }
  return input as Record<string, unknown>;
}

function requiredText(value: unknown, name: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new TypeError(`Het veld ${name} moet ingevulde tekst zijn.`);
  }
  return value;
}

function validateXUrl(value: unknown, id: string) {
  const rawUrl = requiredText(value, "url").trim();
  const invalidUrl = () => new TypeError(`De URL moet naar bericht ${id} van @${STEPHAN_ACCOUNT} verwijzen.`);
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    throw invalidUrl();
  }
  const xHosts = ["x.com", "www.x.com", "twitter.com", "www.twitter.com"];
  const expectedPath = `/${STEPHAN_ACCOUNT}/status/${id}`;
  if (url.protocol !== "https:" || !xHosts.includes(url.hostname) || url.username || url.password || url.port ||
      url.pathname.replace(/\/$/u, "").toLowerCase() !== expectedPath) {
    throw invalidUrl();
  }
  return `${STEPHAN_PROFILE_URL}/status/${id}`;
}

export function screenshotAssetPath(id: string) {
  return `/assets/stephan-screenshot-${id}.png`;
}

function parseStephanRecord(input: unknown, fromApprovedCatalog: boolean): StephanRecord {
  const record = fields(input);
  const id = requiredText(record.id, "id").trim();
  const themeName = requiredText(record.thema, "thema").trim();
  const thema = themes.find(([name]) => name === themeName)?.[0];
  if (!thema) throw new TypeError(`Onbekend VOC-thema: ${themeName}.`);

  if (!Array.isArray(record.inzichten) || record.inzichten.length !== 3) {
    throw new TypeError("Vul precies drie inzichten in.");
  }
  const [first, second, third] = record.inzichten;
  const origin = record.samenvattingDoor;
  if (origin != null && origin !== "" && origin !== "ai" && origin !== "mens") {
    throw new TypeError("Het optionele veld samenvattingDoor mag ai of mens zijn.");
  }
  const bronbeperking = record.bronbeperking == null || record.bronbeperking === ""
    ? undefined
    : requiredText(record.bronbeperking, "bronbeperking").trim();

  const content: StephanContent = {
    id,
    auteur: requiredText(record.auteur, "auteur").trim(),
    tekst: requiredText(record.tekst, "tekst"),
    thema,
    titel: requiredText(record.titel, "titel").trim(),
    samenvatting: normalizeSummary(requiredText(record.samenvatting, "samenvatting"), id),
    inzichten: [requiredText(first, "inzicht 1").trim(), requiredText(second, "inzicht 2").trim(), requiredText(third, "inzicht 3").trim()],
    ...(origin === "ai" || origin === "mens" ? { samenvattingDoor: origin } : {}),
    ...(bronbeperking ? { bronbeperking } : {}),
  };
  if (record.bron === "screenshot") {
    if (!/^[a-f0-9]{64}$/u.test(id)) throw new TypeError("Gebruik de SHA-256-vingerafdruk van de screenshot als intern ID.");
    if (record.url != null || record.publicatiedatum != null) {
      throw new TypeError("Een screenshotbron heeft geen X-berichtlink of publicatiedatum.");
    }
    const afbeelding = requiredText(record.afbeelding, "afbeelding");
    const isBuiltAsset = fromApprovedCatalog && afbeelding === screenshotAssetPath(id);
    if (!isBuiltAsset && !/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]*={0,2}$/u.test(afbeelding)) {
      throw new TypeError("Gebruik een PNG-screenshot als base64-gegevens.");
    }
    return { ...content, bron: "screenshot", afbeelding };
  }
  if (record.bron != null && record.bron !== "x") throw new TypeError("Onbekend brontype.");
  if (!/^[1-9]\d*$/u.test(id)) throw new TypeError("Het X-ID moet als tekst uit cijfers bestaan.");
  const publicatiedatum = requiredText(record.publicatiedatum, "publicatiedatum").trim();
  const date = new Date(`${publicatiedatum}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(publicatiedatum) || Number.isNaN(date.valueOf()) ||
      date.toISOString().slice(0, 10) !== publicatiedatum) {
    throw new TypeError("Gebruik een geldige publicatiedatum als JJJJ-MM-DD.");
  }
  return { ...content, url: validateXUrl(record.url, id), publicatiedatum };
}

export function validateStephanRecord(input: unknown): StephanRecord {
  return parseStephanRecord(input, false);
}

export function validateApprovedStephanRecord(input: unknown): ApprovedStephanRecord {
  const record = fields(input);
  const goedgekeurdOp = requiredText(record.goedgekeurdOp, "goedgekeurdOp");
  const date = new Date(goedgekeurdOp);
  if (Number.isNaN(date.valueOf()) || date.toISOString() !== goedgekeurdOp) {
    throw new TypeError("Een goedgekeurd bericht vereist een geldig goedkeuringsmoment.");
  }
  return { goedgekeurdOp, bericht: parseStephanRecord(record.bericht, true) };
}

export function approvedStephanCard(input: unknown) {
  return stephanRecordToCard(validateApprovedStephanRecord(input).bericht);
}

export function stephanRecordToCard(bericht: StephanRecord) {
  const source = {
    profile: "stephan" as const,
    id: bericht.id,
    author: bericht.auteur,
    account: STEPHAN_ACCOUNT,
    text: bericht.tekst,
    sourceNote: bericht.bronbeperking,
  };
  return toKnowledgeCard({
    theme: bericht.thema,
    title: bericht.titel,
    summary: bericht.samenvatting,
    summaryOrigin: bericht.samenvattingDoor,
    insights: bericht.inzichten,
    source: bericht.bron === "screenshot"
      ? { ...source, kind: "screenshot", image: bericht.afbeelding }
      : { ...source, kind: "x", publishedAt: bericht.publicatiedatum, url: bericht.url },
  });
}
