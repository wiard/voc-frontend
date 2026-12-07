import { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./plato-pixels.css";

const base = import.meta.env.BASE_URL;

type Avatar = {
  id: string;
  name: string;
  originalName?: string;
  color?: "turquoise" | "purple" | "coral" | "blue";
};

// Names and ordering are from ARCHETYPES in the original concept.py.
const archetypes: Avatar[] = [
  { id: "denker", name: "De Denker", originalName: "The Thinker", color: "purple" },
  { id: "rebel", name: "De Rebel", originalName: "The Rebel", color: "coral" },
  { id: "bouwer", name: "De Bouwer", originalName: "The Builder", color: "turquoise" },
  { id: "ontdekker", name: "De Ontdekker", originalName: "The Explorer", color: "blue" },
  { id: "beschermer", name: "De Beschermer", originalName: "The Guardian", color: "coral" },
  { id: "schepper", name: "De Schepper", originalName: "The Creator", color: "blue" },
  { id: "verbinder", name: "De Verbinder", originalName: "The Connector", color: "purple" },
  { id: "vrijdenker", name: "De Vrijdenker", originalName: "The Free Mind", color: "turquoise" },
];

const collection: Avatar[] = Array.from({ length: 48 }, (_, index) => {
  const number = String(index + 1).padStart(4, "0");
  return { id: `avatar-${number}`, name: `Avatar ${number}` };
});

function pixelImage(id: string) {
  return `${base}assets/plato-pixels-${id}.png`;
}

function AvatarCard({ avatar, onOpen }: { avatar: Avatar; onOpen: (avatar: Avatar) => void }) {
  return (
    <li>
      <button
        type="button"
        className="plato-avatar"
        data-color={avatar.color}
        aria-label={`Vergroot ${avatar.name}`}
        aria-haspopup="dialog"
        onClick={() => onOpen(avatar)}
      >
        <img className="plato-pixel-image" src={pixelImage(avatar.id)} width={24} height={24} loading="lazy" alt="" />
        <span className="plato-avatar-caption">
          <strong>{avatar.name}</strong>
          <span aria-hidden="true">↗</span>
        </span>
      </button>
    </li>
  );
}

function PlatoPixelsPage() {
  const [selected, setSelected] = useState<Avatar | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  return (
    <>
      <header className="plato-header">
        <div className="plato-container plato-header-inner">
          <a href={base} aria-label="VOC, naar de homepage" className="brand-badge grid size-14 shrink-0 place-items-center rounded-full text-xl font-black tracking-[-.08em] text-white">VOC</a>
          <a href={`${base}uit-de-matrix.html`} className="plato-back"><span aria-hidden="true">←</span> Uit de Matrix</a>
        </div>
      </header>
      <main className="plato-container plato-main">
        <section className="plato-hero" aria-labelledby="plato-title">
          <div className="plato-hero-copy">
            <h1 id="plato-title">PLATO <span>PIXELS</span></h1>
            <p className="plato-subtitle">Denk vrij. Kies zelf.</p>
            <p className="plato-explainer">PLATO Avatars zijn digitale personages. Ontdek 48 originele pixelportretten en acht benoemde archetypen, allemaal opgebouwd uit 24 bij 24 pixels.</p>
            <div className="plato-jumps">
              <a href="#archetypen">Acht archetypen <span aria-hidden="true">↓</span></a>
              <a href="#collectie">Volledige collectie <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="plato-mosaic" aria-hidden="true">
            {[archetypes[0], archetypes[5], archetypes[2], archetypes[7]].map((avatar) => (
              <div key={avatar.id} data-color={avatar.color}>
                <img className="plato-pixel-image" src={pixelImage(avatar.id)} width={24} height={24} alt="" />
              </div>
            ))}
          </div>
        </section>

        <p className="plato-notice">PLATO PIXELS is een conceptcollectie. Toekomstige toepassingen op Solana zijn nog in ontwikkeling.</p>

        <section id="archetypen" className="plato-section" aria-labelledby="archetypes-title">
          <h2 id="archetypes-title">Acht archetypen</h2>
          <p>Open een portret om de naam en het pixelwerk van dichtbij te zien.</p>
          <ul className="plato-grid plato-archetypes">
            {archetypes.map((avatar) => <AvatarCard key={avatar.id} avatar={avatar} onOpen={setSelected} />)}
          </ul>
        </section>

        <section id="collectie" className="plato-section" aria-labelledby="collection-title">
          <h2 id="collection-title">Volledige collectie</h2>
          <p>Alle 48 genummerde portretten, met variaties in onder meer huid, haar, baard, hoofddeksel en bril.</p>
          <ul className="plato-grid plato-collection">
            {collection.map((avatar) => <AvatarCard key={avatar.id} avatar={avatar} onOpen={setSelected} />)}
          </ul>
        </section>
      </main>
      <dialog
        ref={dialog}
        className="plato-dialog"
        aria-labelledby="plato-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <div className="plato-dialog-panel" data-color={selected.color}>
            <div className="plato-dialog-header">
              <div>
                <h2 id="plato-dialog-title">{selected.name}</h2>
                {selected.originalName && <p lang="en">{selected.originalName}</p>}
              </div>
              <button type="button" className="plato-dialog-close" aria-label="Sluit vergroting" onClick={() => dialog.current?.close()}>×</button>
            </div>
            <img className="plato-pixel-image" src={pixelImage(selected.id)} width={24} height={24} alt={`Pixelportret – ${selected.name}`} />
          </div>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<PlatoPixelsPage />);
