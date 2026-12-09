import { useState, type ReactNode } from "react";

const skills = {
  aid: "EHBO en eerste hulp",
  supplies: "Drinkwater en voedselvoorziening",
  shelter: "Tijdelijk onderdak",
  power: "Noodstroom en verlichting",
  communication: "Communicatie bij uitval van internet",
  transport: "Vervoer en praktische ondersteuning",
  care: "Zorg voor kinderen en kwetsbare mensen",
  coordination: "Organisatie en samenwerking",
};

type Skill = keyof typeof skills;
const skillIds = Object.keys(skills) as Skill[];

const exampleMembers = [
  { title: "Eerste hulp en zorg", skills: ["aid", "care"] },
  { title: "Basisvoorzieningen", skills: ["supplies", "shelter"] },
  { title: "Stroom en contact", skills: ["power", "communication"] },
  { title: "Vervoer en organisatie", skills: ["transport", "coordination"] },
] as const satisfies readonly { title: string; skills: readonly Skill[] }[];

function Principle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="plan-b-disclosure">
      <summary>{title}</summary>
      <div className="plan-b-disclosure-body">{children}</div>
    </details>
  );
}

export function CompagnonsPrinciples() {
  return (
    <section aria-labelledby="compagnons-principles-title">
      <h3 id="compagnons-principles-title">Zeven uitgangspunten</h3>
      <div className="compagnons-principles">
        <Principle title="Medemenselijkheid">
          <p>De bereidheid om anderen te helpen staat voorop.</p>
          <p>Deelname is vrijwillig. Gedrag, betrouwbaarheid en bereidheid tot samenwerking tellen. Religieuze en politieke overtuigingen spelen daarbij geen rol.</p>
        </Principle>
        <Principle title="Eigen verantwoordelijkheid">
          <p>Iedere Compagnon probeert naar vermogen bij te dragen aan de veiligheid en het welzijn van zichzelf, het eigen gezin en anderen.</p>
          <p>Iedereen kan iets bijdragen, bijvoorbeeld kennis, ervaring, praktische hulp of aandacht voor kwetsbare mensen.</p>
        </Principle>
        <Principle title="Bescherming van persoonsgegevens">
          <p>Persoonlijke adressen, gezinsgegevens en andere gevoelige informatie worden niet openbaar gedeeld.</p>
          <p>VOC verzamelt in deze conceptfase geen adressen, noodcontacten of gegevens over gezinsleden.</p>
        </Principle>
        <Principle title="Kleine zelfstandige groepen">
          <p>PLAN B onderzoekt lokale groepen van ongeveer vier tot tien volwassenen, eventueel met hun gezinnen.</p>
          <p>Iedere groep organiseert zich vrijwillig en zelfstandig. Deelnemers kunnen altijd vertrekken. Er bestaat geen geheime bevelstructuur.</p>
        </Principle>
        <Principle title="Contact via PLATO">
          <p>PLATO kan bezoekers informeren over Compagnons en mogelijke vormen van onderlinge hulp. Veilig en vrijwillig contact leggen is een onderwerp voor verder onderzoek.</p>
          <p>Deze conceptfase biedt informatie en een demonstratie. Er is geen besloten communicatieplatform, ledenregister, adressendatabase of automatische koppeling met PLATO PUNKS.</p>
        </Principle>
        <Principle title="Kennis en vaardigheden">
          <ul>
            {skillIds.map(id => <li key={id}>{skills[id]}</li>)}
          </ul>
          <p>PLAN B richt zich op civiele hulpverlening en wettige veiligheidsmaatregelen. Wapenorganisatie, gevechtstraining en gewelddadige activiteiten vallen buiten het voorstel.</p>
        </Principle>
        <Principle title="Onafhankelijke communicatie">
          <p>PLAN B onderzoekt hoe groepen bereikbaar kunnen blijven als de gewone communicatie uitvalt.</p>
          <ul>
            <li>Batterijen en powerbanks</li>
            <li>Noodradio’s</li>
            <li>Vooraf afgesproken contactmomenten</li>
            <li>Satellietinternet, bijvoorbeeld Starlink</li>
            <li>Alternatieve communicatiemiddelen</li>
          </ul>
          <p>Voor deelname is dure apparatuur geen voorwaarde.</p>
          <p>WhatsApp biedt end-to-end-versleuteling voor persoonlijke berichten. Dat garandeert geen volledige anonimiteit. WhatsApp weet bijvoorbeeld welke telefoonnummers bij een groepschat horen.</p>
          <p><a href="https://www.whatsapp.com/privacyquestions" rel="noreferrer">Privacyinformatie van WhatsApp</a></p>
        </Principle>
      </div>
    </section>
  );
}

export function CompagnonsGroupDemo() {
  const [selected, setSelected] = useState<Skill[]>([]);
  const [showExample, setShowExample] = useState(false);
  const remaining = skillIds.length - selected.length;

  function toggleSkill(id: Skill, checked: boolean) {
    setSelected(previous => checked ? [...previous, id] : previous.filter(skill => skill !== id));
  }

  return (
    <section id="compagnons-groepsdemo" className="compagnons-group-demo" aria-labelledby="compagnons-group-demo-title">
      <p className="compagnons-demo-label">Demonstratie</p>
      <h3 id="compagnons-group-demo-title">Stel je eigen Compagnons-groep samen</h3>
      <p id="compagnons-group-demo-description">
        Kies vrijblijvend wat je zelf kunt bijdragen. Alle groepsleden zijn fictief.
        Je keuzes worden niet opgeslagen of verstuurd. De demo koppelt geen bezoekers.
      </p>
      <fieldset aria-describedby="compagnons-group-demo-description">
        <legend>Welke vaardigheden kun jij bijdragen?</legend>
        <div className="compagnons-skill-choices">
          {skillIds.map(id => (
            <label key={id}>
              <input type="checkbox" checked={selected.includes(id)}
                onChange={({ currentTarget }) => toggleSkill(id, currentTarget.checked)} />
              {skills[id]}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="button" className="compagnons-demo-button" onClick={() => setShowExample(true)}>
        Toon voorbeeldgroep
      </button>
      <p className="compagnons-example-status" role="status">
        {showExample && (remaining > 0
          ? `De fictieve groep vult ${remaining === 1 ? "1 vaardigheid" : `${remaining} vaardigheden`} aan.`
          : "Je koos alle vaardigheden. De voorbeeldgroep laat zien hoe je die taken kunt verdelen.")}
      </p>
      {showExample && (
        <div className="compagnons-group-example">
          <h4>Fictieve voorbeeldgroep</h4>
          <ul className="compagnons-example-members">
            {exampleMembers.map(member => (
              <li key={member.title}>
                <strong>{member.title}</strong>
                <ul>
                  {member.skills.map(id => (
                    <li key={id}>
                      {skills[id]}{" "}
                      <span className={selected.includes(id) ? undefined : "compagnons-skill-extra"}>
                        {selected.includes(id) ? "Ook door jou gekozen" : "Aanvullend"}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
