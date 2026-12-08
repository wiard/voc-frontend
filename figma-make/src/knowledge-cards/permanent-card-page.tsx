import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { KnowledgeCard } from "./model.ts";
import { permanentCardUrl } from "./permanent-cards";
import { PlanBCardSection } from "./PlanBCardSection";
import { screenshotAssetPath } from "./stephan-import.ts";

const publicationDate = new Intl.DateTimeFormat("nl-NL", { dateStyle: "long", timeZone: "UTC" });

function previewDescription(card: KnowledgeCard) {
  // Use only the first sentence so that the X excerpt keeps the original attribution to Stephan.
  const sentence = card.summary.match(/^.*?[.!?](?=\s|$)/u)?.[0] ?? card.summary;
  const description = card.summaryOrigin === "ai" ? `AI-samenvatting: ${sentence}` : sentence;
  if (description.length <= 200) return description;
  return `${description.slice(0, 199).replace(/\s+\S*$/u, "")}…`;
}

export function renderPermanentCard(card: KnowledgeCard, number: string, base: string) {
  const { source } = card;
  if (source.kind === "fictional") throw new Error("Fictieve kaarten hebben geen permanente pagina.");

  const label = `PLATO-${number}`;
  const canonical = permanentCardUrl(number);
  const image = `${canonical}share.png`;
  const imageAlt = `${label} · ${card.title} · Bron: Stephan`;
  const description = previewDescription(card);
  const overview = `${base}kenniskaarten.html?bron=stephan`;
  const share = `https://twitter.com/intent/tweet?${new URLSearchParams({ text: card.title, url: canonical })}`;

  const markup = renderToStaticMarkup(
    <html lang="nl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`${card.title} | ${label} | VOC`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <link rel="icon" href={`${base}favicon.png`} />
        <link rel="stylesheet" href={`${base}plato/card.css`} />
        <link rel="stylesheet" href={`${base}plato/plan-b-card.css`} />
        <link rel="stylesheet" href={`${base}plato/research-theme.css`} />
        <meta property="og:title" content={card.title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={imageAlt} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={card.title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={imageAlt} />
      </head>
      <body className="plato-card-page">
        <header className="plato-top">
          <div className="plato-shell plato-masthead">
            <a className="plato-voc" href={base} aria-label="VOC, naar de homepage">VOC</a>
            <a className="plato-index" href={overview}>PLATO Kaarten</a>
          </div>
        </header>
        <main className="plato-shell">
          <article aria-labelledby="kaarttitel">
            <header className="plato-intro">
              <div className="plato-tags"><span>{label}</span><span>{card.theme}</span></div>
              <h1 id="kaarttitel">{card.title}</h1>
              <p className="plato-author">Bron · {source.author} @{source.account}</p>
              <div className="plato-actions">
                <a className="plato-button plato-share" href={share} target="_blank" rel="noopener noreferrer">Deel op X <span aria-hidden="true">↗</span></a>
                <a className="plato-button" href={overview}>Terug naar PLATO Kaarten</a>
              </div>
            </header>
            <div className="plato-content">
              <section aria-labelledby="samenvatting">
                <h2 id="samenvatting">{card.summaryOrigin === "ai" ? "AI-samenvatting" : "Samenvatting"}</h2>
                <p>{card.summary}</p>
              </section>
              <section aria-labelledby="inzichten">
                <h2 id="inzichten">Drie inzichten</h2>
                <ol>{card.insights.map((insight, index) => <li key={index}>{insight}</li>)}</ol>
              </section>
              <section className="plato-source" aria-labelledby="bron">
                <h2 id="bron">Oorspronkelijke bron</h2>
                <p><strong>{source.author}</strong> @{source.account}</p>
                {source.kind === "x" ? (
                  <>
                    <p><time dateTime={source.publishedAt}>{publicationDate.format(new Date(`${source.publishedAt}T00:00:00Z`))}</time></p>
                    <a className="plato-button plato-original" href={source.url} target="_blank" rel="noopener noreferrer">Bekijk het originele X-bericht <span aria-hidden="true">↗</span></a>
                  </>
                ) : (
                  <>
                    <p>Bron: screenshot van X-bericht van Stephan.</p>
                    <p>Directe X-link en publicatiedatum ontbreken in de bron.</p>
                  </>
                )}
                {source.sourceNote && <p className="plato-source-note">{source.sourceNote}</p>}
                <details>
                  <summary>{source.kind === "screenshot" ? "Lees de transcriptie van de screenshot" : "Lees het oorspronkelijke X-bericht"}</summary>
                  <blockquote>{source.text}</blockquote>
                </details>
                {source.kind === "screenshot" && (
                  <details>
                    <summary>Bekijk de originele screenshot</summary>
                    <img loading="lazy" src={`${base}${screenshotAssetPath(source.id).slice(1)}`} alt={`Originele screenshot van het X-bericht bij ${card.title}`} />
                  </details>
                )}
              </section>
              <PlanBCardSection number={number} base={base} />
            </div>
          </article>
        </main>
      </body>
    </html>,
  );
  return markup.startsWith("<!DOCTYPE html>") ? markup : `<!DOCTYPE html>${markup}`;
}
