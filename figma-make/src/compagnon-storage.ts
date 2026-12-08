import { contributionTypes } from "./compagnons-content";

export const companionStorageKey = "voc.compagnon.v1";
export const maxCategories = 3;
export const maxDescriptionLength = 60;
export const provinces = [
  "Drenthe", "Flevoland", "Friesland", "Gelderland", "Groningen", "Limburg",
  "Noord-Brabant", "Noord-Holland", "Overijssel", "Utrecht", "Zeeland", "Zuid-Holland",
] as const;

export type Province = (typeof provinces)[number];
export type Category = (typeof contributionTypes)[number]["id"];
export type Contribution = { category: Category; description: string };
export type CompanionCard = { version: 1; province: Province; contributions: Contribution[] };

type LoadResult = { status: "saved"; card: CompanionCard } |
  { status: "empty" | "unavailable" | "invalid" | "outdated" };

export function isProvince(value: unknown): value is Province {
  return provinces.some(province => province === value);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isContribution(value: unknown): value is Contribution {
  return isObject(value) &&
    contributionTypes.some(({ id }) => id === value.category) &&
    typeof value.description === "string" && value.description.length <= maxDescriptionLength;
}

function isCompanionCard(value: unknown): value is CompanionCard {
  if (!isObject(value) || value.version !== 1 || !isProvince(value.province)) return false;
  const { contributions } = value;
  return Array.isArray(contributions) && contributions.length <= maxCategories &&
    contributions.every(isContribution) &&
    new Set(contributions.map(item => item.category)).size === contributions.length;
}

export function readCompanionCard(): LoadResult {
  try {
    const raw = localStorage.getItem(companionStorageKey);
    if (raw === null) return { status: "empty" };
    let value: unknown;
    try {
      value = JSON.parse(raw);
    } catch {
      return { status: "invalid" };
    }
    if (isObject(value) && typeof value.version === "number" && value.version !== 1) return { status: "outdated" };
    return isCompanionCard(value) ? { status: "saved", card: value } : { status: "invalid" };
  } catch {
    return { status: "unavailable" };
  }
}

export function saveCompanionCard(card: CompanionCard) {
  if (!isCompanionCard(card)) throw new TypeError("Ongeldige Compagnonskaart.");
  const { version, province, contributions } = card;
  localStorage.setItem(companionStorageKey, JSON.stringify({
    version,
    province,
    contributions: contributions.map(({ category, description }) => ({ category, description })),
  }));
}

export function clearCompanionCard() {
  localStorage.removeItem(companionStorageKey);
}
