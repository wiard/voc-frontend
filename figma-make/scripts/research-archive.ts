import { researchArchives } from "./research-dossiers.ts";

export const archiveStylesheet = "assets/voc-onderzoeksarchief.css";
const archiveStyleSource = new URL(`../public/${archiveStylesheet}`, import.meta.url);

export { archiveStyleSource };

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/gu, (character) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]!
  ));
}

function sourceLink([label, href]: readonly [string, string]) {
  return `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

export function withResearchArchive(html: string, fileName: string) {
  const page = researchArchives[fileName];
  if (!page) return html;

  const archiveHeader = /(<header class="kop"><div class="blad kop-binnen">\s*<a class="beeldmerk" href=")index\.html(">[\s\S]*?<\/a>)\s*<button class="menu-knop"[^>]*>[^<]*<\/button>\s*<nav class="hoofdmenu"[^>]*>[\s\S]*?<\/nav>(\s*<\/div><\/header>)/u;
  html = html.replace(archiveHeader, "$1https://vocpartij.nl/$2$3");
  if (html.includes("data-voc-onderzoeksarchief")) return html;

  const introduction = /<div class="blad paginakop">\s*(?:<p class="opschrift">[^<]*<\/p>\s*)?<h1>([^<]+)<\/h1>/u;
  if (!introduction.test(html) || !/<body>/u.test(html)) {
    throw new Error(`Het bestaande artikel kan niet veilig worden gekoppeld aan het onderzoeksarchief: ${fileName}.`);
  }

  const dossiers = page.dossiers.map(({ title, summary, fact, conclusion, question, sources, related }, index) => {
    const number = `${page.code}-${String(index + 1).padStart(2, "0")}`;
    return `
    <li class="archive-card">
      <article aria-labelledby="archive-${number}">
        <p class="archive-number"><span aria-hidden="true"></span>Dossier ${number}</p>
        <h3 id="archive-${number}">${escapeHtml(title)}</h3>
        <p class="archive-card-summary">${escapeHtml(summary)}</p>
        <details class="archive-disclosure">
          <summary aria-labelledby="archive-action-${number} archive-${number}">
            <span id="archive-action-${number}">Open dossier</span>
            <span aria-hidden="true" class="archive-plus"></span>
          </summary>
          <div class="archive-record">
            <dl>
              <dt>Vastgestelde feiten</dt>
              <dd>${escapeHtml(fact)}</dd>
              <dt>Officiële conclusies</dt>
              <dd>${escapeHtml(conclusion)}</dd>
              <dt>Openstaande vragen</dt>
              <dd>${escapeHtml(question)}</dd>
            </dl>
            <h4>Openbare bronnen</h4>
            <ul>${sources.map((source) => `<li>${sourceLink(source)}</li>`).join("")}</ul>
            ${related ? `<p class="archive-related">${sourceLink(related)}</p>` : ""}
          </div>
        </details>
      </article>
    </li>`;
  }).join("");

  const archive = `<div class="archive-hero">
    <div class="archive-scan" aria-hidden="true"></div>
    <div class="blad archive-hero-copy">
      <p class="archive-kicker">${escapeHtml(page.theme)} <span aria-hidden="true">/</span> Openbaar onderzoeksarchief</p>
      <h1>${escapeHtml(page.title)}</h1>
      <p class="archive-subtitle">${escapeHtml(page.subtitle)}</p>
      <a class="archive-jump" href="#archief-referentie">${escapeHtml(page.referenceLabel)} <span aria-hidden="true">↓</span></a>
    </div>
  </div>
  <section class="blad archive-files" aria-labelledby="archive-files-title">
    <h2 id="archive-files-title">Dossiers</h2>
    <ol class="archive-grid">${dossiers}
    </ol>
  </section>`;

  return html
    .replace("<body>", `<body class="voc-archive voc-archive--${page.code.toLowerCase()}">`)
    .replace('<meta name="color-scheme" content="only light">', '<meta name="color-scheme" content="dark">')
    .replace(/<title>[^<]+<\/title>/u, `<title>${escapeHtml(page.title)} — VOC</title>`)
    .replace("</head>", `  <link rel="stylesheet" href="${archiveStylesheet}" data-voc-onderzoeksarchief>\n</head>`)
    .replace(introduction, (_match, heading: string) => `${archive}\n<div class="blad paginakop archive-reference" id="archief-referentie">\n  <h2>${heading}</h2>`);
}
