import { CompanionCardBuilder } from "./CompanionCardBuilder";
import { CompagnonsGroupDemo, CompagnonsPrinciples } from "./CompagnonsPlanB";
import { contributionTypes } from "./compagnons-content";
import "./compagnons.css";

const networkQuestions = [
  ["Hoe ontstaan zulke netwerken?", "Samenwerking kan klein beginnen rond een gedeelde vraag. Buren spreken bijvoorbeeld af elkaar te bellen als de stroom langere tijd uitvalt. Herhaald contact en duidelijke afspraken kunnen zo een informeel netwerk vormen."],
  ["Hoe kunnen mensen elkaar helpen?", "Vraag eerst wat iemand nodig heeft. Vrijwilligers kunnen bijvoorbeeld boodschappen meenemen, een betrouwbaar informatiepunt aanwijzen of helpen contact te leggen met een vertrouwde persoon."],
  ["Welke rol spelen vertrouwen en loyaliteit?", "Vertrouwen groeit wanneer mensen afspraken nakomen, helder vertellen waarom ze iets vragen en aanspreekbaar blijven. Ook tussen mensen die elkaar goed kennen, blijft ruimte nodig voor twijfel en tegenspraak."],
  ["Hoe behouden deelnemers hun zelfstandigheid?", "Iedereen beslist zelf of die meedoet, welke taak die aanneemt en wanneer die stopt. Duidelijke afspraken en inzicht in besluiten helpen deelnemers om zelf keuzes te maken."],
  ["Waar liggen ethische en juridische grenzen?", "Respecteer ieders privacy en veiligheid. Vraag toestemming voordat je contactgegevens of beelden van anderen deelt. Maak vooraf duidelijk welke hulp vrijwilligers veilig en binnen de wet kunnen bieden."],
] as const;

const networkExamples = [
  {
    title: "Buurtpreventie",
    description: "Bewoners kunnen samenwerken om hun leefomgeving veiliger te maken. Buurt-WhatsApp-groepen bieden een eenvoudige manier om informatie uit te wisselen.",
    sources: [["Gemeente Den Haag", "https://www.denhaag.nl/nl/veiligheid/whatsapp-voor-veiligheid/"]],
  },
  {
    title: "Coöperaties",
    description: "Nederland kent een geschiedenis van samenwerking via coöperaties, waaronder boerenleenbanken en energiecoöperaties. Deelnemers bundelen middelen om gezamenlijke doelen te realiseren.",
    sources: [
      ["Geschiedenis van Rabobank", "https://www.rabobank.nl/over-ons/in-het-kort/geschiedenis"],
      ["Energie-initiatieven bij HIER", "https://www.hier.nu/energie-initiatieven"],
    ],
  },
  {
    title: "Burgerhulpverlening",
    description: "Bij een vermoedelijke hartstilstand kunnen vrijwilligers via HartslagNu worden opgeroepen. Zij ondersteunen de professionele hulpverlening.",
    sources: [["HartslagNu", "https://hartslagnu.nl/veelgestelde_vragen/hartslagnu/"]],
  },
  {
    title: "Voedselbanken",
    description: "Vrijwilligers helpen bij het verzamelen en verspreiden van voedsel. Samenwerking tussen burgers, organisaties en bedrijven maakt deze ondersteuning mogelijk.",
    sources: [["Voedselbanken Nederland", "https://voedselbankennederland.nl/help-mee/word-vrijwilliger/"]],
  },
];

const agreements = [
  ["Open", "Iedereen mag weten wat Compagnons inhoudt. Samenwerking en afspraken zijn transparant."],
  ["Vrijwillig", "Je helpt wanneer je dat zelf wilt. Deelname schept geen verplichting om opdrachten uit te voeren."],
  ["Gelijkwaardig", "Iedere deelnemer wordt gelijkwaardig behandeld. Er zijn geen rangen."],
  ["Zelfstandig", "Je blijft verantwoordelijk voor je eigen handelen en respecteert de wet."],
  ["Voor iedereen", "Hulp is niet afhankelijk van afkomst, geloof of politieke voorkeur."],
];

function InformalNetworks() {
  return (
    <section id="informele-netwerken" aria-labelledby="plan-b-network-title">
      <h3 id="plan-b-network-title">Informele netwerken die werken</h3>
      <p className="compagnons-lead">Hoe organiseren mensen zich buiten formele organisaties om?</p>
      <dl className="plan-b-network-evidence">
        {networkExamples.map(({ title, description, sources }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{description}</dd>
            <dd><ul>{sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul></dd>
          </div>
        ))}
      </dl>
      <h4>Onderzoeksvragen</h4>
      <div className="plan-b-network-questions">
        {networkQuestions.map(([question, answer]) => (
          <details key={question} className="plan-b-disclosure" name="plan-b-netwerk-vragen">
            <summary>{question}</summary>
            <div className="plan-b-disclosure-body"><p>{answer}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CompagnonsSection() {
  return (
    <section id="compagnons-netwerken" className="plan-b-network compagnons" aria-labelledby="compagnons-title">
      <header className="plan-b-network-header">
        <h2 id="compagnons-title">COMPAGNONS <span>— SAMEN VOORBEREID</span></h2>
        <p>Zelfstandig waar het kan. Samen waar het nodig is.</p>
      </header>

      <div className="plan-b-network-body">
        <p className="compagnons-concept">
          <strong>PLAN B bevindt zich in de conceptfase.</strong>{" "}
          Er bestaat nog geen operationeel hulpnetwerk of gegarandeerde noodvoorziening.
        </p>
        <div className="compagnons-overview">
          <div className="compagnons-intro">
            <p>Wat gebeurt er wanneer elektriciteit, communicatie, vervoer of voedselvoorziening langdurig uitvallen?</p>
            <p>Wie helpt jou en je gezin wanneer de gebruikelijke voorzieningen tijdelijk niet beschikbaar zijn?</p>
            <p>PLAN B onderzoekt hoe zelfstandige mensen elkaar kunnen ondersteunen wanneer de omstandigheden daarom vragen.</p>
            <p>Niet vanuit angst, maar vanuit verantwoordelijkheid.</p>
            <p>Niet vanuit afhankelijkheid, maar vanuit samenwerking.</p>
            <p>Een Compagnon staat op eigen benen, maar laat anderen niet alleen.</p>
          </div>
          <figure className="compagnons-network-figure">
            <div className="compagnons-network-diagram" aria-hidden="true">
              <span className="compagnons-network-group" />
              <span className="compagnons-network-link" />
              <span className="compagnons-network-group" />
              <span className="compagnons-network-link" />
              <span className="compagnons-network-group" />
            </div>
            <figcaption>Voorbeeld van drie zelfstandige groepen die elkaar kunnen ondersteunen.</figcaption>
          </figure>
        </div>

        <CompagnonsPrinciples />
        <CompagnonsGroupDemo />

        <section className="plan-b-network-connection">
          <h3>Compagnons en PLAN B</h3>
          <p>De Compagnons vormen de menselijke basis van PLAN B.</p>
          <dl className="compagnons-tiles plan-b-network-evidence">
            <div><dt>VOC</dt><dd>Uitgangspunten en maatschappelijke verantwoordelijkheid.</dd></div>
            <div><dt>PLATO</dt><dd>Kennis, onderzoek en bewustwording.</dd></div>
            <div><dt>COMPAGNONS</dt><dd>Vrijwillige onderlinge hulp.</dd></div>
            <div><dt>PLAN B</dt><dd>Voorbereiding op mogelijke noodsituaties.</dd></div>
          </dl>
          <p>Deelnemen aan een Compagnons-activiteit houdt geen VOC-lidmaatschap in.</p>
          <p>De politieke ledenadministratie van VOC staat los van PLATO PUNKS, Mijn PLATO en eventuele toekomstige Compagnons-functies.</p>
          <p className="plan-b-network-rule">SAMENWERKEN ZONDER WINSTBEJAG</p>
        </section>

        <p>Compagnons zijn mensen die vrijwillig hun kennis, tijd, gereedschap of netwerk inzetten om anderen te helpen. Iedereen bepaalt zelf wat hij kan bijdragen. Er zijn geen rangen, geen opdrachten en geen verplichtingen. Het doel is eenvoudige, praktische samenwerking tussen zelfstandige mensen, zonder persoonlijk winstbejag.</p>
        <section>
          <h3>Wat is een compagnon?</h3>
          <p>Een compagnon is iemand met wie je samen iets onderneemt, op gelijke voet.</p>
          <p>Je behoudt je zelfstandigheid en bepaalt zelf wanneer, hoe en waarmee je iemand helpt.</p>
          <p>Niemand kan namens jou verplichtingen aangaan. Samenwerking is vreedzaam en wettig.</p>
        </section>

        <section>
          <h3>Vijf afspraken</h3>
          <dl className="compagnons-tiles plan-b-network-evidence">
            {agreements.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>

        <section>
          <h3>Wat kun je bieden?</h3>
          <dl className="compagnons-tiles plan-b-network-evidence">
            {contributionTypes.map(({ id, label, text, icon }) => (
              <div key={id}>
                <dt>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
                  {label}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="compagnons-note">Dit zijn voorbeelden van mogelijke bijdragen. Er is nog geen actief aanbod of operationeel netwerk.</p>
        </section>

        <InformalNetworks />
        <CompanionCardBuilder />
      </div>
    </section>
  );
}
