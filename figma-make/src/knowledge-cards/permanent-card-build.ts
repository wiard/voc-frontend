import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { permanentCardPath, permanentCardRegistry, publicationStatuses } from "./permanent-cards";
import { renderPermanentCard } from "./permanent-card-page";
import { renderPermanentShareImage } from "./permanent-share-image";
import { stephanRecordToCard, validateApprovedStephanRecord } from "./stephan-import.ts";

export function permanentPlatoCards(root: string): Plugin {
  let base = "/";
  return {
    name: "voc-permanent-plato-cards",
    apply: "build",
    configResolved(config) { base = config.base; },
    generateBundle(_options, bundle) {
      const records: unknown[] = JSON.parse(readFileSync(join(root, "src/knowledge-cards/data/stephan-approved.json"), "utf8"));
      const approved = new Map(records.map((record) => {
        const approval = validateApprovedStephanRecord(record);
        const card = stephanRecordToCard(approval.bericht);
        return [card.id, { card, approval }];
      }));
      if (approved.size !== records.length) throw new Error("Dubbele bericht-ID’s in de goedgekeurde Stephan-catalogus.");

      const numbers = new Set<string>();
      for (const [id, entry] of Object.entries(permanentCardRegistry)) {
        const { nummer, publicatiestatus, goedgekeurdeVersieSha256 } = entry;
        if (!/^(?:x-[1-9]\d*|screenshot-[a-f0-9]{64})$/u.test(id) || !/^(?!0000)\d{4}$/u.test(nummer) || numbers.has(nummer) || !publicationStatuses.includes(publicatiestatus)) {
          throw new Error(`Ongeldige of dubbele permanente kaartregistratie voor ${id}.`);
        }
        numbers.add(nummer);
        if (publicatiestatus !== "goedgekeurd" && publicatiestatus !== "gepubliceerd") continue;

        const record = approved.get(id);
        const digest = record && createHash("sha256").update(JSON.stringify(record.approval)).digest("hex");
        if (!record || digest !== goedgekeurdeVersieSha256) {
          throw new Error(`PLATO-${nummer} wijkt af van de vastgelegde goedkeuring. Nieuwe redactionele goedkeuring is nodig.`);
        }
        if (publicatiestatus !== "gepubliceerd") continue;

        const directory = permanentCardPath(nummer).slice(1);
        const html = `${directory}index.html`;
        const image = `${directory}share.png`;
        if (bundle[html] || bundle[image]) throw new Error(`Dubbele productieroute ${directory}.`);
        const fontFile = join(root, "build-assets/plato/Inter-Bold.ttf");
        this.emitFile({ type: "asset", fileName: html, source: renderPermanentCard(record.card, nummer, base) });
        this.emitFile({ type: "asset", fileName: image, source: renderPermanentShareImage(record.card.title, nummer, fontFile) });
      }

      this.emitFile({ type: "asset", fileName: "plato/card.css", source: readFileSync(join(root, "src/knowledge-cards/permanent-card.css"), "utf8") });
      this.emitFile({ type: "asset", fileName: "plato/plan-b-card.css", source: readFileSync(join(root, "src/knowledge-cards/plan-b-card.css"), "utf8") });
      this.emitFile({ type: "asset", fileName: "plato/research-theme.css", source: readFileSync(join(root, "src/knowledge-cards/plato-research-theme.css"), "utf8") });
    },
  };
}
