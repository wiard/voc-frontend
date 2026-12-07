import { Resvg, type ResvgRenderOptions } from "@resvg/resvg-js";

const width = 1200;
const height = 630;
const navy = "#172b4d";
const turquoise = "#42c6b5";
const coral = "#e85d55";
const titleWidth = 974;

function svg(body: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
}

function label(value: string) {
  return value.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");
}

function titleLines(title: string, options: ResvgRenderOptions) {
  const words = title.split(/\s+/u);
  for (const size of [80, 72, 64, 56, 48]) {
    function measure(text: string) {
      const bounds = new Resvg(svg(`<text x="0" y="100" font-family="Inter" font-weight="700" font-size="${size}">${label(text)}</text>`), options).innerBBox();
      if (!bounds) throw new Error("Het Inter-lettertype voor de PLATO-deelafbeelding is niet beschikbaar.");
      return bounds.x + bounds.width;
    }

    if (measure(title) <= titleWidth) return { lines: [title], size };
    const splits = words.slice(1).map((_, index) => {
      const lines = [words.slice(0, index + 1).join(" "), words.slice(index + 1).join(" ")];
      const [first, second] = lines.map(measure);
      return { lines, maximum: Math.max(first, second), difference: Math.abs(first - second) };
    });
    const best = splits.filter(({ maximum }) => maximum <= titleWidth).sort((a, b) => a.difference - b.difference)[0];
    if (best) return { lines: best.lines, size };
  }
  throw new Error(`De titel past niet op de PLATO-deelafbeelding: ${title}`);
}

export function renderPermanentShareImage(title: string, number: string, fontFile: string) {
  const options = { font: { fontFiles: [fontFile], loadSystemFonts: false, defaultFontFamily: "Inter" } };
  const { lines, size } = titleLines(title, options);
  const titleY = 350 - ((lines.length - 1) * size * 1.03) / 2;
  const titleText = lines.map((line, index) => `<text x="104" y="${titleY + index * size * 1.03}" font-size="${size}">${label(line)}</text>`).join("");
  const art = svg(`
    <rect width="1200" height="630" fill="#faf9f6"/>
    <rect x="44" y="42" width="1112" height="546" rx="33" fill="#fffdfa" stroke="#d8e2de" stroke-width="2"/>
    <path d="M 79 82 V 547" stroke="${turquoise}" stroke-width="8" stroke-linecap="round"/>
    <path d="M 105 170 H 1093 M 105 455 H 1093" stroke="#d7e6e2" stroke-width="2"/>
    <path d="M 105 170 H 208" stroke="${coral}" stroke-width="5" stroke-linecap="round"/>
    <rect x="893" y="97" width="202" height="49" rx="24" fill="${navy}"/>
    <g font-family="Inter" font-weight="700" fill="${navy}">
      <text x="104" y="133" font-size="31">PLATO Kaarten</text>
      <text x="994" y="129" text-anchor="middle" font-size="23" fill="#ffffff">PLATO-${number}</text>
      ${titleText}
      <text x="104" y="530" font-size="29">Bron · Stephan</text>
      <circle cx="1057" cy="520" r="37" fill="${navy}" stroke="${turquoise}" stroke-width="3"/>
      <text x="1057" y="529" text-anchor="middle" font-size="25" fill="#ffffff">VOC</text>
    </g>
  `);
  return new Resvg(art, options).render().asPng();
}
