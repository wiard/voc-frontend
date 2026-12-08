import "./plato-discovery.css";

const tiles = [
  {
    title: "PLATO KAARTEN",
    description: "Ontdek ideeën van Stephan. Lees, bewaar en deel.",
    label: "Bekijk PLATO Kaarten",
    path: "kenniskaarten.html?bron=stephan",
  },
  {
    title: "PLATO PUNKS",
    description: "Ontwerp je eigen digitale Punk.",
    label: "Ontwerp je eigen PLATO PUNK",
    path: "plato-avatar-studio.html",
  },
  {
    title: "MIJN PLATO",
    description: "Je Punk en favoriete kaarten op één plek.",
    label: "Open Mijn PLATO",
    path: "mijn-plato/",
  },
];

export function PlatoDiscovery() {
  return (
    <section className="plato-discovery" aria-labelledby="ontdek-plato">
      <h2 id="ontdek-plato">ONTDEK PLATO</h2>
      <p>Denk vrij en bepaal zelf.</p>
      <div className="plato-discovery-grid">
        {tiles.map(({ title, description, label, path }) => (
          <article key={path}>
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={`${import.meta.env.BASE_URL}${path}`}>{label}<span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
