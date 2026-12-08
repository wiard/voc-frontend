import { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { allAvatars, archetypes, avatarImage, collectionAvatars, type Avatar } from "./plato-avatars";
import { PunkNumberSearch, PunkPagination, usePunkPages } from "./PlatoCollectionControls";
import "./index.css";
import "./plato-pixels.css";

const base = import.meta.env.BASE_URL;

function AvatarCard({ avatar, onOpen }: { avatar: Avatar; onOpen: (avatar: Avatar) => void }) {
  return (
    <li>
      <button
        type="button"
        className="plato-avatar"
        data-color={avatar.color}
        aria-label={`Vergroot ${avatar.name}${avatar.archetypeName ? `, ${avatar.archetypeName}` : ""}`}
        aria-haspopup="dialog"
        onClick={() => onOpen(avatar)}
      >
        <span className="plato-portrait">
          <img className="plato-pixel-image" src={avatarImage(avatar.id)} width={24} height={24} loading="lazy" alt="" />
        </span>
        <span className="plato-avatar-caption">
          <strong className="plato-portrait-number">
            {avatar.name}{avatar.archetypeName && <small>{avatar.archetypeName}</small>}
          </strong>
          <span aria-hidden="true">↗</span>
        </span>
      </button>
    </li>
  );
}

function PlatoPixelsPage() {
  const [selected, setSelected] = useState<Avatar | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = usePunkPages(collectionAvatars, allAvatars);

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
      <main className="plato-container plato-main plato-gallery">
        <section className="plato-hero" aria-labelledby="plato-title">
          <div className="plato-hero-copy">
            <h1 id="plato-title">PLATO <span>PUNKS</span></h1>
            <p className="plato-subtitle">Niemand hetzelfde. Iedereen zichzelf.</p>
            <p className="plato-explainer">Een collectie onafhankelijke digitale karakters binnen het PLATO-platform.</p>
            <div className="plato-jumps">
              <a className="plato-studio-link" href={`${base}plato-avatar-studio.html`}>Ontwerp je eigen PLATO PUNK <span aria-hidden="true">↗</span></a>
              <a href="#collectie">{allAvatars.length.toLocaleString("nl-NL")} Punks <span aria-hidden="true">↓</span></a>
              <a href="#archetypen" onClick={() => results.changeQuery("")}>Acht archetypen <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="plato-mosaic" aria-hidden="true">
            {[collectionAvatars[0], collectionAvatars[4], collectionAvatars[8], archetypes[7]].map((avatar) => (
              <div key={avatar.id} data-color={avatar.color}>
                <img className="plato-pixel-image" src={avatarImage(avatar.id)} width={24} height={24} alt="" />
              </div>
            ))}
          </div>
        </section>

        <p className="plato-notice">De PLATO PUNKS-conceptcollectie is gemaakt met de PLATO PIXELS-techniek. Toekomstige toepassingen op Solana zijn nog in ontwikkeling.</p>

        <section id="collectie" className="plato-section" aria-labelledby="collection-title">
          <h2 id="collection-title" tabIndex={-1}>Volledige collectie</h2>
          <p>Ontdek {allAvatars.length.toLocaleString("nl-NL")} Punks, inclusief de acht archetypen.</p>
          <PunkNumberSearch results={results} id="collectie-nummer" />
          <ul className="plato-grid plato-collection">
            {results.visible.map((avatar) => <AvatarCard key={avatar.id} avatar={avatar} onOpen={setSelected} />)}
          </ul>
          <PunkPagination results={results} target="collection-title" />
        </section>
        <div id="archetypen">
          {!results.query.trim() && (
            <section className="plato-section" aria-labelledby="archetypes-title">
              <h2 id="archetypes-title">Acht archetypen</h2>
              <ul className="plato-grid plato-collection">
                {archetypes.map((avatar) => <AvatarCard key={avatar.id} avatar={avatar} onOpen={setSelected} />)}
              </ul>
            </section>
          )}
        </div>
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
                {selected.archetypeName && <p>{selected.archetypeName}</p>}
                {selected.originalName && <p lang="en">{selected.originalName}</p>}
              </div>
              <button type="button" className="plato-dialog-close" aria-label="Sluit vergroting" onClick={() => dialog.current?.close()}>×</button>
            </div>
            <img className="plato-pixel-image" src={avatarImage(selected.id)} width={24} height={24} alt={`Pixelportret – ${selected.name}`} />
          </div>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<PlatoPixelsPage />);
