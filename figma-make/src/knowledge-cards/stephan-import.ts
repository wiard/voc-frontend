import { themes, type Theme } from "../themes.ts";
import { normalizeSummary, toKnowledgeCard } from "./model.ts";

export const STEPHAN_NAME = "Stephan";
export const STEPHAN_ACCOUNT = "springfield1952";
export const STEPHAN_PROFILE_URL = `https://x.com/${STEPHAN_ACCOUNT}`;

export type StephanRecord = {
  id: string;
  url: string;
  publicatiedatum: string;
  auteur: string;
  tekst: string;
  thema: Theme;
  titel: string;
  samenvatting: string;
  inzichten: [string, string, string];
  samenvattingDoor?: "ai" | "mens";
};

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

export function validateStephanRecord(input: unknown): StephanRecord {
  const record = fields(input);
  const id = requiredText(record.id, "id").trim();
  if (!/^[1-9]\d*$/u.test(id)) throw new TypeError("Het X-ID moet als tekst uit cijfers bestaan.");

  const publicatiedatum = requiredText(record.publicatiedatum, "publicatiedatum").trim();
  const date = new Date(`${publicatiedatum}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(publicatiedatum) || Number.isNaN(date.valueOf()) ||
      date.toISOString().slice(0, 10) !== publicatiedatum) {
    throw new TypeError("Gebruik een geldige publicatiedatum als JJJJ-MM-DD.");
  }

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

  return {
    id,
    url: validateXUrl(record.url, id),
    publicatiedatum,
    auteur: requiredText(record.auteur, "auteur").trim(),
    tekst: requiredText(record.tekst, "tekst"),
    thema,
    titel: requiredText(record.titel, "titel").trim(),
    samenvatting: normalizeSummary(requiredText(record.samenvatting, "samenvatting"), id),
    inzichten: [requiredText(first, "inzicht 1").trim(), requiredText(second, "inzicht 2").trim(), requiredText(third, "inzicht 3").trim()],
    ...(origin === "ai" || origin === "mens" ? { samenvattingDoor: origin } : {}),
  };
}

export function validateApprovedStephanRecord(input: unknown): ApprovedStephanRecord {
  const record = fields(input);
  const goedgekeurdOp = requiredText(record.goedgekeurdOp, "goedgekeurdOp");
  const date = new Date(goedgekeurdOp);
  if (Number.isNaN(date.valueOf()) || date.toISOString() !== goedgekeurdOp) {
    throw new TypeError("Een goedgekeurd bericht vereist een geldig goedkeuringsmoment.");
  }
  return { goedgekeurdOp, bericht: validateStephanRecord(record.bericht) };
}

export function approvedStephanCard(input: unknown) {
  const { bericht } = validateApprovedStephanRecord(input);
  return toKnowledgeCard({
    theme: bericht.thema,
    title: bericht.titel,
    summary: bericht.samenvatting,
    summaryOrigin: bericht.samenvattingDoor,
    insights: bericht.inzichten,
    source: {
      kind: "x",
      profile: "stephan",
      id: bericht.id,
      author: bericht.auteur,
      account: STEPHAN_ACCOUNT,
      text: bericht.tekst,
      publishedAt: bericht.publicatiedatum,
      url: bericht.url,
    },
  });
}
