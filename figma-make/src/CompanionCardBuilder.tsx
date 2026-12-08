import { useState, type FormEvent } from "react";
import { CompanionCardPreview, useCompanionAvatar } from "./CompanionCardPreview";
import { contributionTypes } from "./compagnons-content";
import { downloadCompanionPng } from "./compagnon-png";
import {
  clearCompanionCard, isProvince, maxCategories, maxDescriptionLength, provinces, readCompanionCard,
  saveCompanionCard, type Category, type CompanionCard, type Contribution, type Province,
} from "./compagnon-storage";

const messages = {
  saved: "",
  empty: "",
  invalid: "De opgeslagen kaart kan niet worden gelezen. Je kunt haar wissen of een nieuwe kaart opslaan.",
  outdated: "De opgeslagen kaart gebruikt een andere versie. Je kunt haar wissen of een nieuwe kaart opslaan.",
  unavailable: "Je browser staat lokale opslag niet toe. Een PNG downloaden kan nog wel.",
};

export function CompanionCardBuilder() {
  const [initial] = useState(readCompanionCard);
  const [province, setProvince] = useState<Province | "">(initial.status === "saved" ? initial.card.province : "");
  const [contributions, setContributions] = useState<Contribution[]>(initial.status === "saved" ? initial.card.contributions : []);
  const [message, setMessage] = useState(messages[initial.status]);
  const [exporting, setExporting] = useState(false);
  const avatar = useCompanionAvatar();

  function toggle(category: Category) {
    setContributions(previous => {
      if (previous.some(item => item.category === category)) return previous.filter(item => item.category !== category);
      return previous.length < maxCategories ? [...previous, { category, description: "" }] : previous;
    });
  }

  function describe(category: Category, description: string) {
    setContributions(previous => previous.map(item => item.category === category
      ? { category, description: description.slice(0, maxDescriptionLength) }
      : item));
  }

  function createCard(): CompanionCard | undefined {
    if (!province) {
      setMessage("Kies eerst een provincie.");
      return;
    }
    return {
      version: 1,
      province,
      contributions: contributions.map(({ category, description }) => ({ category, description: description.trim() })),
    };
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const card = createCard();
    if (!card) return;
    try {
      saveCompanionCard(card);
      setMessage("Je kaart is in deze browser opgeslagen.");
    } catch {
      setMessage("Opslaan is niet gelukt. Controleer of je browser lokale opslag toestaat.");
    }
  }

  function clear() {
    try {
      clearCompanionCard();
      setProvince("");
      setContributions([]);
      setMessage("Je Compagnonskaart is gewist.");
    } catch {
      setMessage("Wissen is niet gelukt. Je browser gaf geen toegang tot de opslag.");
    }
  }

  async function download() {
    const card = createCard();
    if (!card) return;
    setExporting(true);
    try {
      await downloadCompanionPng(card, avatar);
      setMessage("De PNG is klaar om te downloaden.");
    } catch {
      setMessage("De PNG kon niet worden gemaakt. Je kaartgegevens zijn behouden.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <section id="mijn-compagnonskaart" className="compagnon-builder" aria-labelledby="compagnon-builder-title">
      <h3 id="compagnon-builder-title">Mijn Compagnonskaart</h3>

      <div className="compagnon-disclosure">
        <p><strong>DEMONSTRATIE</strong></p>
        <p>Je Compagnonskaart blijft uitsluitend in je eigen browser. Er wordt niets naar VOC verstuurd. Andere bezoekers kunnen je kaart niet zien.</p>
        <p>Let op: wie toegang heeft tot jouw browserprofiel kan mogelijk lokaal opgeslagen gegevens bekijken.</p>
      </div>

      <div className="compagnon-builder-grid">
        <form aria-label="Compagnonskaart samenstellen" onSubmit={save} autoComplete="off">
          <div className="compagnon-province">
            <label htmlFor="compagnon-province">Provincie</label>
            <select id="compagnon-province" value={province} required
              onChange={({ target }) => setProvince(isProvince(target.value) ? target.value : "")}>
              <option value="">Kies je provincie</option>
              {provinces.map(name => <option key={name}>{name}</option>)}
            </select>
          </div>
          <fieldset aria-describedby="compagnon-category-instructions">
            <legend>Wat kun je bieden?</legend>
            <p id="compagnon-category-instructions">Kies maximaal drie categorieën. Een toelichting is optioneel en mag maximaal 60 tekens bevatten.</p>
            <div className="compagnon-choices">
              {contributionTypes.map(({ id, label }) => {
                const contribution = contributions.find(item => item.category === id);
                return (
                  <div className="compagnon-choice" key={id}>
                    <label className="compagnon-check">
                      <input type="checkbox" checked={Boolean(contribution)}
                        disabled={!contribution && contributions.length === maxCategories}
                        onChange={() => toggle(id)} />
                      {label}
                    </label>
                    {contribution && (
                      <label className="compagnon-description">
                        Toelichting bij {label}
                        <input type="text" maxLength={maxDescriptionLength} value={contribution.description}
                          onChange={({ target }) => describe(id, target.value)} />
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
            <p role="status">{contributions.length} van {maxCategories} gekozen</p>
          </fieldset>
          <div className="compagnon-actions">
            <button type="submit">Opslaan</button>
            <button type="button" onClick={clear}>Wissen</button>
            <button type="button" onClick={download} disabled={exporting}>Download PNG</button>
          </div>
          <p className="compagnon-status" role="status">{message}</p>
        </form>

        <div>
          <CompanionCardPreview avatar={avatar} province={province} contributions={contributions} />
          <a className="compagnon-studio-link" href={`${import.meta.env.BASE_URL}plato-avatar-studio.html`}>Naar de PLATO Avatar Studio</a>
        </div>
      </div>
    </section>
  );
}
