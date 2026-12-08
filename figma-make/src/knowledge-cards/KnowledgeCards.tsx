import { useEffect, useRef, useState } from "react";
import { VocBrandName } from "../VocBrandName";
import { themes, type Theme } from "../themes";
import CardShareButton from "./CardShareButton";
import PlatoBookmarkButton from "./PlatoBookmarkButton";
import { PlanBCardSection } from "./PlanBCardSection";
import "./plan-b-card.css";
import { filterKnowledgeCards, matchesSource, type KnowledgeCard, type SourceFilter } from "./model";
import { permanentCardFor, permanentCardPath, permanentCardUrl } from "./permanent-cards";
import { platoCardId } from "./plato-bookmarks";
import { stephanProfile } from "./stephan-profile";

const themeNames = themes.map(([name]) => name);
const home = `${import.meta.env.BASE_URL}#kennis`;
const publicationDate = new Intl.DateTimeFormat("nl-NL", { dateStyle: "long", timeZone: "UTC" });

function parseSource(value: string | null): SourceFilter {
  return value === "stephan" || value === "fictief" ? value : "";
}

function sourceFromUrl() {
  return parseSource(new URLSearchParams(window.location.search).get("bron"));
}

function Card({ card }: { card: KnowledgeCard }) {
  const { source } = card;
  const permanent = permanentCardFor(card.id);
  const titleId = `${card.id}-title`;

  return (
    <article id={card.id} aria-labelledby={titleId} className="min-w-0 scroll-mt-4 overflow-hidden rounded-[1.4rem] border border-[#dedede] bg-white shadow-sm">
      <div className="p-5 sm:p-6">
        <div className="grayscale">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="rounded-full bg-[#B8E6CB] px-3 py-1 text-xs font-extrabold text-[#172B50]">{card.theme}</p>
            {source.kind === "fictional" && <p className="rounded-full border border-[#d4d1ca] bg-[#f5f2e9] px-3 py-1 text-xs font-bold">Fictief</p>}
            {permanent && <p className="text-xs font-bold">PLATO-{permanent.nummer}</p>}
          </div>
          <h2 id={titleId} className="mt-4 text-2xl font-black leading-tight tracking-[-.035em] [overflow-wrap:anywhere]">{card.title}</h2>
          <p className="mt-2 text-base leading-relaxed text-[#40516B] [overflow-wrap:anywhere]">
            {source.kind !== "fictional" && (
              <span className="mb-1 block text-sm font-bold">{card.summaryOrigin === "ai" ? "AI-samenvatting" : "Samenvatting"}</span>
            )}
            {card.summary}
          </p>
        </div>
        {source.kind === "fictional" ? (
          <p className="mt-4 text-sm text-[#40516B] grayscale">
            <span className="font-bold">Bron</span>{" "}<span aria-hidden="true">· </span>VOC-voorbeeldbericht {source.id}
          </p>
        ) : (
          <div className="mt-4 flex items-start gap-3 text-sm text-[#4f4f4f]">
            {stephanProfile.logo && (
              <img src={stephanProfile.logo} alt={stephanProfile.logoDescription} width={1179} height={1158} className="size-12 shrink-0 rounded-lg object-cover" />
            )}
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <p><span className="font-extrabold text-[#171717]">{stephanProfile.name}</span> @{source.account}</p>
              {source.kind === "x" ? (
                <>
                  <time className="block" dateTime={source.publishedAt}>{publicationDate.format(new Date(`${source.publishedAt}T00:00:00Z`))}</time>
                  <a className="mt-1 inline-block font-semibold underline underline-offset-4" href={source.url} target="_blank" rel="noreferrer">
                    Bekijk het originele X-bericht
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-1 font-semibold">Bron: screenshot van X-bericht van Stephan.</p>
                  <p className="mt-1">Directe X-link en publicatiedatum ontbreken in de bron.</p>
                </>
              )}
              {source.sourceNote && <p className="mt-1">{source.sourceNote}</p>}
              <a className="mt-1 block font-semibold underline underline-offset-4" href={permanent ? `${import.meta.env.BASE_URL}${permanentCardPath(permanent.nummer).slice(1)}` : `#${card.id}`}>Directe kaartlink</a>
            </div>
          </div>
        )}
      </div>
      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <CardShareButton cardId={card.id} title={card.title} permanentUrl={permanent && permanentCardUrl(permanent.nummer)} />
        {permanent && <PlatoBookmarkButton id={platoCardId(permanent.nummer)} />}
      </div>
      <details className="group border-t border-[#dedede] grayscale">
        <summary
          className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 bg-[#f5f2e9]/45 px-5 py-3.5 text-sm font-extrabold hover:bg-[#f5f2e9] focus-visible:outline-offset-[-4px] sm:px-6 [&::-webkit-details-marker]:hidden"
        >
          <span className="group-open:hidden">Lees de 3 inzichten</span>
          <span className="hidden group-open:inline">Verberg de 3 inzichten</span>
          <span className="sr-only">bij {card.title}</span>
          <span aria-hidden="true" className="size-2 shrink-0 rotate-45 border-r-2 border-b-2 transition-transform group-open:rotate-225" />
        </summary>
        <div className="space-y-5 px-5 pt-4 pb-6 sm:px-6">
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[#40516B] marker:font-bold [overflow-wrap:anywhere]" aria-label="Drie inzichten">
            {card.insights.map((insight) => <li key={insight} className="pl-1">{insight}</li>)}
          </ol>
          <div className="rounded-2xl bg-[#f5f2e9] p-4 text-sm leading-relaxed text-[#40516B]">
            <p className="font-extrabold text-[#172B50]">
              {source.kind === "fictional" ? "Fictief bericht" : source.kind === "screenshot" ? "Transcriptie van de screenshot" : "Oorspronkelijk X-bericht"}
            </p>
            <blockquote className="mt-1 [overflow-wrap:anywhere] whitespace-pre-wrap">{source.text}</blockquote>
          </div>
        </div>
      </details>
      {source.kind === "screenshot" && (
        <details className="border-t border-[#dedede] px-5 py-3.5 text-sm sm:px-6">
          <summary className="cursor-pointer font-extrabold">Bekijk de originele screenshot</summary>
          <img
            className="mt-3 h-auto w-full rounded-lg"
            loading="lazy"
            src={source.image.startsWith("/") ? `${import.meta.env.BASE_URL}${source.image.slice(1)}` : source.image}
            alt={`Originele screenshot van het X-bericht bij ${card.title}`}
          />
        </details>
      )}
      {permanent && <PlanBCardSection number={permanent.nummer} base={import.meta.env.BASE_URL} collapsible />}
    </article>
  );
}

export default function KnowledgeCards({ cards }: { cards: readonly KnowledgeCard[] }) {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<Theme | "">("");
  const [source, setSource] = useState(sourceFromUrl);
  const search = useRef<HTMLInputElement>(null);
  const pendingScroll = useRef<string | null>(null);
  const results = filterKnowledgeCards(cards, theme, query, source);
  const hasFilters = theme !== "" || query !== "" || source !== "";
  const awaitingFirstStephanCard = source === "stephan" && !cards.some((card) => matchesSource(card, "stephan"));

  function changeSource(next: SourceFilter) {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("bron", next);
    else url.searchParams.delete("bron");
    window.history.replaceState(window.history.state, "", url);
    setSource(next);
  }

  useEffect(() => {
    function scrollToLinkedCard() {
      const fragment = window.location.hash.slice(1);
      const linkedCard = cards.find(({ id }) => encodeURIComponent(id) === fragment);
      if (!linkedCard || !matchesSource(linkedCard, sourceFromUrl())) return;

      const element = document.getElementById(linkedCard.id);
      if (element) {
        element.scrollIntoView();
      } else {
        pendingScroll.current = linkedCard.id;
        setQuery("");
        setTheme("");
      }
    }

    scrollToLinkedCard();
    window.addEventListener("hashchange", scrollToLinkedCard);
    return () => window.removeEventListener("hashchange", scrollToLinkedCard);
  }, [cards]);

  useEffect(() => {
    if (pendingScroll.current) {
      document.getElementById(pendingScroll.current)?.scrollIntoView();
      pendingScroll.current = null;
    }
  }, [query, theme]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#171717]">
      <header className="border-b border-[#dedede] bg-white">
        <div className="mx-auto flex min-h-16 max-w-[1200px] items-center justify-between gap-2 px-4 sm:min-h-20 sm:gap-4 sm:px-8">
          <a href={home} aria-label="VOC, naar de homepage" className="flex items-center gap-2 sm:gap-3">
            <span className="brand-badge grid size-12 shrink-0 place-items-center rounded-full text-lg font-black tracking-[-.08em] text-white">VOC</span>
            <VocBrandName />
          </a>
          <a href={home} className="nav-link inline-flex min-h-11 items-center gap-1 text-right text-sm font-bold sm:gap-2">
            <span aria-hidden="true">←</span>
            <span>Terug <span className="whitespace-nowrap">naar VOC</span></span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero-wash border-b border-[#dedede] bg-[#f5f2e9] grayscale">
          <div className="mx-auto max-w-[1200px] px-5 py-7 sm:px-8 sm:py-14">
            <h1 className="text-[clamp(2rem,7.5vw,4.75rem)] font-black leading-[1.04] tracking-[-.065em]">PLATO Kaarten</h1>
            <p className="mt-3 max-w-[55ch] text-base leading-relaxed text-[#40516B] sm:mt-4 sm:text-lg">
              {source === "stephan"
                ? `PLATO Kaarten bij X-berichten van Stephan (${stephanProfile.handle}). Beweringen uit de berichten kunnen onbevestigd zijn.`
                : "Deel ideeën en kennis. Kaarten met het label Fictief zijn verzonnen voorbeelden."}
            </p>
            <a href={`${import.meta.env.BASE_URL}mijn-plato/`} className="plato-bookmark-link">Mijn PLATO</a>
          </div>
        </section>

        <section aria-label="PLATO Kaarten zoeken en filteren" className="mx-auto max-w-[1200px] px-5 pt-5 pb-16 sm:px-8 sm:pt-9">
          <div className="grid min-w-0 gap-4 rounded-[1.4rem] border border-[#dedede] bg-white p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-5 sm:p-5">
            <div className="min-w-0 text-sm font-extrabold">
              <label htmlFor="knowledge-search">Zoeken</label>
              <input ref={search} id="knowledge-search" name="q" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Bijvoorbeeld bronkritiek" className="mt-2 block h-12 w-full min-w-0 rounded-xl border border-[#b8b8b8] bg-[#fafafa] px-3 text-base font-medium" />
            </div>
            <div className="min-w-0 text-sm font-extrabold">
              <label htmlFor="knowledge-theme">Thema</label>
              <select id="knowledge-theme" name="theme" value={theme} onChange={(event) => setTheme(themeNames.find((name) => name === event.target.value) ?? "")} className="mt-2 block h-12 w-full min-w-0 rounded-xl border border-[#b8b8b8] bg-[#fafafa] px-3 text-base font-medium">
                <option value="">Alle thema’s</option>
                {themeNames.map((name) => <option key={name}>{name}</option>)}
              </select>
            </div>
            <div className="min-w-0 text-sm font-extrabold">
              <label htmlFor="knowledge-source">Bron</label>
              <select id="knowledge-source" name="bron" value={source} onChange={(event) => changeSource(parseSource(event.target.value))} className="mt-2 block h-12 w-full min-w-0 rounded-xl border border-[#b8b8b8] bg-[#fafafa] px-3 text-base font-medium">
                <option value="">Alle bronnen</option>
                <option value="stephan">Stephan</option>
                <option value="fictief">Fictieve kaarten</option>
              </select>
            </div>
          </div>

          <p id="knowledge-share-policy" className="mt-4 text-sm leading-relaxed text-[#4f4f4f]">
            Deel via het deelmenu of kopieer de kaartlink. De lokale teller toont per kaart alleen bevestigde acties in deze browser, tot drie.
          </p>

          <div className="mt-2 mb-2 flex min-h-11 flex-wrap items-center justify-between gap-2 sm:mt-4">
            <p role="status" className="text-sm font-bold text-[#4f4f4f]">{results.length === 1 ? "1 kaart" : `${results.length} kaarten`}</p>
            {hasFilters && (
              <button
                type="button"
                className="min-h-11 rounded-xl px-2 text-sm font-bold underline underline-offset-4 grayscale hover:bg-[#f5f2e9]"
                onClick={() => {
                  setQuery("");
                  setTheme("");
                  changeSource("");
                  search.current?.focus();
                }}
              >
                Wis filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {results.map((card) => <Card key={card.id} card={card} />)}
            </div>
          ) : (
            <p className="rounded-[1.4rem] border border-[#dedede] bg-white p-6 text-[#4f4f4f]">
              {awaitingFirstStephanCard
                ? "De eerste PLATO Kaarten van Stephan worden voorbereid."
                : "Geen kaarten gevonden. Pas je zoekopdracht of filters aan."}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
