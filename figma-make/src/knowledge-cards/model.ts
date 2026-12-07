import type { Theme } from "../themes";

export type FictionalPost = { kind: "fictional"; id: string; text: string };
export type XPost = {
  kind: "x";
  profile: "stephan";
  id: string;
  author: string;
  account: string;
  url: string;
  publishedAt: string;
  text: string;
  sourceNote?: string;
};
export type ScreenshotPost = {
  kind: "screenshot";
  profile: "stephan";
  id: string;
  author: string;
  account: string;
  text: string;
  image: string;
  sourceNote?: string;
};

export type SourceFilter = "" | "stephan" | "fictief";

export type KnowledgeContent = {
  title: string;
  summary: string;
  summaryOrigin?: "ai" | "mens";
  insights: readonly [string, string, string];
  theme: Theme;
};

type KnowledgeDraft = KnowledgeContent & { source: FictionalPost | XPost | ScreenshotPost };
export type KnowledgeCard = KnowledgeDraft & { id: string };

export function normalizeSummary(text: string, id: string) {
  const summary = text.trim();
  if (!summary || summary.split(/\s+/u).length > 50) {
    throw new RangeError(`De samenvatting voor ${id} moet 1 tot 50 woorden bevatten.`);
  }
  return summary;
}

export function toKnowledgeCard(draft: KnowledgeDraft): KnowledgeCard {
  const summary = normalizeSummary(draft.summary, draft.source.id);
  return { ...draft, summary, id: `${draft.source.kind}-${draft.source.id}` };
}

function normalizeSearch(text: string) {
  return text.toLocaleLowerCase("nl").normalize("NFD").replace(/\p{M}/gu, "");
}

export function matchesSource(card: KnowledgeCard, source: SourceFilter) {
  return !source || source === (card.source.kind === "fictional" ? "fictief" : card.source.profile);
}

export function filterKnowledgeCards(
  cards: readonly KnowledgeCard[],
  theme: Theme | "",
  query: string,
  source: SourceFilter = "",
) {
  const terms = normalizeSearch(query.trim()).split(/\s+/u).filter(Boolean);
  return cards.filter((card) => {
    if (!matchesSource(card, source) || (theme && card.theme !== theme)) return false;
    if (terms.length === 0) return true;

    const fields = [card.title, card.theme, card.summary, ...card.insights, card.source.text];
    if (card.source.kind !== "fictional") fields.push(card.source.author, `@${card.source.account}`);
    const searchable = normalizeSearch(fields.join(" "));
    return terms.every((term) => searchable.includes(term));
  });
}
