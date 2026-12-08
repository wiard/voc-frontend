import { CompanionCardPreview, useCompanionAvatar } from "./CompanionCardPreview";
import { companionStorageKey, readCompanionCard } from "./compagnon-storage";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import approvedPosts from "./knowledge-cards/data/stephan-approved.json";
import { permanentCardFor, permanentCardPath } from "./knowledge-cards/permanent-cards";
import { platoCardId, setPlatoBookmark, usePlatoBookmarks } from "./knowledge-cards/plato-bookmarks";
import { approvedStephanCard } from "./knowledge-cards/stephan-import";
import { avatarStorageKey, readAvatarSelection } from "./plato-avatar-storage";
import { avatarImage } from "./plato-avatars";
import { pixelSize } from "./plato-layers";
import { usePunkPortrait } from "./punk-portrait";
import "./index.css";
import "./plato-pixels.css";
import "./mijn-plato.css";

const base = import.meta.env.BASE_URL;
const cardsUrl = `${base}kenniskaarten.html?bron=stephan`;
const studioUrl = `${base}plato-avatar-studio.html`;
const publishedCards = approvedPosts.flatMap((record) => {
  const { id, title, theme } = approvedStephanCard(record);
  const permanent = permanentCardFor(id);
  return permanent ? [{
    id: platoCardId(permanent.nummer),
    path: permanentCardPath(permanent.nummer).slice(1),
    title,
    theme,
  }] : [];
});

function MyAvatar() {
  const [selection, setSelection] = useState(readAvatarSelection);
  const customized = Boolean(selection?.traits || selection?.edits);
  const customImage = usePunkPortrait(selection);

  useEffect(() => {
    const refresh = () => setSelection(readAvatarSelection());
    const onStorage = (event: StorageEvent) => {
      if (event.key === avatarStorageKey || event.key === null) refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  return (
    <section className="mijn-plato-panel" aria-labelledby="mijn-avatar">
      <h2 id="mijn-avatar">Mijn Punk</h2>
      {selection ? (
        <>
          <figure className="mijn-plato-avatar">
            <img className="plato-pixel-image" src={customImage ?? avatarImage(selection.avatar.id)} width={pixelSize} height={pixelSize} alt={`Pixelportret – ${selection.avatar.name}`} />
            <figcaption>{selection.avatar.name}{selection.avatar.archetypeName && ` · ${selection.avatar.archetypeName}`}</figcaption>
          </figure>
          <div className="mijn-plato-actions">
            <a className="mijn-plato-primary" href={`${studioUrl}#mijn-plato`}>Punk aanpassen</a>
            {(!customized || customImage) && (
              <a href={customImage ?? avatarImage(selection.avatar.id)} download={`plato-${selection.avatar.id}${customized ? "-bewerkt" : ""}.png`}>Download Punk</a>
            )}
          </div>
          {selection.traits && !customImage && <p role="status">Je browser kan de bewerkte PNG niet maken.</p>}
        </>
      ) : (
        <div className="mijn-plato-actions">
          <a className="mijn-plato-primary" href={studioUrl}>Ontwerp je eerste PLATO PUNK</a>
        </div>
      )}
    </section>
  );
}

function MyCards() {
  const { ids, available } = usePlatoBookmarks();
  const heading = useRef<HTMLHeadingElement>(null);
  const [message, setMessage] = useState("");
  const cards = publishedCards.filter((card) => ids.includes(card.id));

  async function remove(id: string) {
    try {
      await setPlatoBookmark(id, false);
      heading.current?.focus();
      setMessage("Kaart verwijderd uit Mijn PLATO.");
    } catch {
      setMessage("Verwijderen is niet gelukt. Controleer je browseropslag.");
    }
  }

  return (
    <section className="mijn-plato-panel" aria-labelledby="mijn-kaarten">
      <h2 id="mijn-kaarten" ref={heading} tabIndex={-1}>Mijn kaarten</h2>
      {!available && <p>Browseropslag is niet beschikbaar.</p>}
      {available && cards.length === 0 && <p>Je hebt nog geen PLATO Kaarten bewaard.</p>}
      {cards.length > 0 && (
        <ul className="mijn-plato-saved">
          {cards.map((card) => (
            <li key={card.id}>
              <p>{card.theme} · {card.id}</p>
              <h3>{card.title}</h3>
              <div className="mijn-plato-actions">
                <a href={`${base}${card.path}`}>Bekijk kaart</a>
                <button type="button" onClick={() => remove(card.id)}>Verwijder uit Mijn PLATO</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p role="status">{message}</p>
      <div className="mijn-plato-actions">
        <a className="mijn-plato-primary" href={cardsUrl}>Ontdek meer kaarten</a>
      </div>
    </section>
  );
}

function MyCompanionCard() {
  const [stored, setStored] = useState(readCompanionCard);
  const avatar = useCompanionAvatar();

  useEffect(() => {
    const refresh = () => setStored(readCompanionCard());
    const onStorage = ({ key }: StorageEvent) => {
      if (key === companionStorageKey || key === null) refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  return (
    <section className="mijn-plato-panel" aria-labelledby="mijn-opgeslagen-compagnonskaart">
      <h2 id="mijn-opgeslagen-compagnonskaart">Mijn Compagnonskaart</h2>
      {stored.status === "saved" ? (
        <CompanionCardPreview avatar={avatar} province={stored.card.province} contributions={stored.card.contributions} />
      ) : (
        <p>{stored.status === "empty" ? "Je hebt nog geen Compagnonskaart opgeslagen." : "De lokaal opgeslagen kaart is niet leesbaar."}</p>
      )}
      <div className="mijn-plato-actions">
        <a className="mijn-plato-primary" href={`${base}plan-b/#mijn-compagnonskaart`}>
          {stored.status === "saved" ? "Bewerk je Compagnonskaart" : "Naar de Compagnonskaart"}
        </a>
      </div>
    </section>
  );
}

function MyPlato() {
  return (
    <>
      <header className="plato-header">
        <div className="plato-container plato-header-inner">
          <a href={base} aria-label="VOC, naar de homepage" className="brand-badge grid size-14 shrink-0 place-items-center rounded-full text-xl font-black tracking-[-.08em] text-white">VOC</a>
          <a href={base} className="plato-back"><span aria-hidden="true">←</span> Terug naar VOC</a>
        </div>
      </header>
      <main className="plato-container mijn-plato">
        <header className="mijn-plato-intro">
          <h1>Mijn PLATO</h1>
          <p>Jouw Punk. Jouw ideeën. Jouw keuze.</p>
        </header>
        <p className="mijn-plato-privacy">
          Jouw Punk en opgeslagen kaarten worden alleen in deze browser bewaard. Ze verdwijnen als je je browsergegevens wist.
        </p>
        <div className="mijn-plato-grid">
          <MyAvatar />
          <MyCards />
        </div>
        <section className="mijn-plato-panel mijn-plato-coin" aria-labelledby="plato-coin">
          <h2 id="plato-coin">PLATO Coin</h2>
          <p>Een toekomstig concept. We onderzoeken welke digitale toepassingen een PLATO Coin zou kunnen ondersteunen.</p>
          <a className="plato-back" href={`${base}uit-de-matrix.html`}>Kom uit de Matrix <span aria-hidden="true">→</span></a>
        </section>
        <MyCompanionCard />
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<MyPlato />);
