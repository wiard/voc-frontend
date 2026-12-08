import React from "react";
import { planBGuidance } from "./plan-b-guidance";

const heading = "Wat kun je zelf doen?";

export function PlanBCardSection({ number, base, collapsible = false }: { number: string; base: string; collapsible?: boolean }) {
  const guidance = planBGuidance[number];
  if (!guidance) return null;

  const content = (
    <div className="plan-b-card-content">
      <dl className="plan-b-card-evidence">
        <dt>Stephan signaleert</dt>
        <dd>{guidance.signal}</dd>
        <dt>Wat de bron laat zien</dt>
        <dd>{guidance.evidence}</dd>
        <dt>Open vraag</dt>
        <dd>{guidance.question}</dd>
      </dl>
      <dl className="plan-b-card-actions">
        <div>
          <dt><a href={`${base}plan-b/#bereid-je-voor`}>Bereid je voor</a></dt>
          <dd>{guidance.preparation}</dd>
        </div>
        <div>
          <dt><a href={`${base}plan-b/#vind-elkaar`}>Help elkaar vrijwillig</a></dt>
          <dd>{guidance.support}</dd>
        </div>
      </dl>
    </div>
  );

  if (collapsible) {
    return (
      <details className="plan-b-card">
        <summary>{heading}</summary>
        {content}
      </details>
    );
  }

  return (
    <section className="plan-b-card" aria-labelledby={`plan-b-${number}`}>
      <h2 id={`plan-b-${number}`}>{heading}</h2>
      {content}
    </section>
  );
}
