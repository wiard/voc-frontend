type PlanBGuidance = {
  signal: string;
  evidence: string;
  question: string;
  preparation: string;
  support: string;
};

// Gebruik het bestaande permanente PLATO-nummer als sleutel.
export const planBGuidance: Readonly<Record<string, PlanBGuidance | undefined>> = {
  "0001": {
    signal: "Stephan verwoordt een christelijke overtuiging over het kwaad en beschrijft een geestelijke uitweg.",
    evidence: "In het oorspronkelijke bericht legt Stephan zijn eigen geloofsopvatting uit.",
    question: "Welke vormen van steun kunnen mensen met verschillende overtuigingen samen organiseren?",
    preparation: "Schrijf op wie je kunt bellen als je steun of een luisterend oor nodig hebt.",
    support: "Vraag iemand in je omgeving of die het prettig vindt als je geregeld contact opneemt.",
  },
  "0002": {
    signal: "Stephan schrijft dat Iraanse handbalsters Ey Iran zongen na een wedstrijd tegen Kazachstan.",
    evidence: "Het gelinkte bericht noemt de ploeg, het lied en de wedstrijd. De context van de opname vraagt om aparte verificatie.",
    question: "Welke onafhankelijke bronnen bevestigen waar en wanneer de opname is gemaakt?",
    preparation: "Vraag toestemming voordat je herkenbare beelden van anderen verder verspreidt.",
    support: "Vraag betrokkenen op welke manier je hen kunt steunen en welke informatie zij openbaar willen maken.",
  },
  "0003": {
    signal: "Stephan verwacht hogere stroomprijzen en verwijst naar Europese gasvoorraden en een kolencentrale.",
    evidence: "Het bericht noemt een stroomprijs voor een specifieke dag. Voor een trend zijn vergelijkbare cijfers over een langere periode nodig.",
    question: "Wat laten de openbare gasvoorraad- en stroomprijscijfers over diezelfde periode zien?",
    preparation: "Bekijk je energieverbruik en schrijf op wie je kunt bereiken bij een langere stroomstoring.",
    support: "Spreek met een buur af dat je elkaar bij stroomuitval even belt om te vragen of er hulp nodig is.",
  },
  "0004": {
    signal: "Stephan beschrijft een vermeende politieactie bij een migrantenkamp in Ceuta.",
    evidence: "Het gelinkte X-bericht gaat over Ceuta. De koppeling met de oude VOC-kaart blijft onzeker.",
    question: "Welke openbare verklaringen en onafhankelijke verslagen bevestigen de locatie en het verloop van de actie?",
    preparation: "Sla de oorspronkelijke bron op en controleer datum, locatie en aantallen voordat je het bericht deelt.",
    support: "Vraag een bestaande lokale hulporganisatie welke praktische vrijwilligershulp zij zoekt.",
  },
  "0005": {
    signal: "Een in het bericht geciteerde spreker schrijft veranderingen in de Verenigde Staten toe aan immigratie.",
    evidence: "De screenshot toont de aangehaalde uitspraken. Onderliggende cijfers en een directe X-link ontbreken in de bron.",
    question: "Welke gegevens zijn nodig om cijfers over migratie en uitkeringen op dezelfde plaats en periode te vergelijken?",
    preparation: "Controleer bij een cijfer altijd de definitie, de periode en de herkomst voordat je het doorstuurt.",
    support: "Vraag een buur of je kunt helpen met taal oefenen of met het vinden van een openbaar loket.",
  },
  "0006": {
    signal: "Stephan haalt uitspraken aan over USAID, Bill Gates en de financiering van media.",
    evidence: "De screenshot noemt bedragen en een studie. Een vindplaats voor de studie en de oorspronkelijke uitspraken ontbreekt.",
    question: "Welke subsidiebesluiten, jaarverslagen of onderzoeksgegevens kunnen de genoemde bedragen staven?",
    preparation: "Noteer per genoemd bedrag wie het uitgaf, aan wie, in welke periode en volgens welk openbaar document.",
    support: "Bekijk samen de stukken en vraag elkaar om de bedragen en bronnen na te rekenen.",
  },
  "0007": {
    signal: "Stephan bekritiseert de arbeidstheorie van waarde en doet uitspraken over het privéleven van Karl Marx.",
    evidence: "De screenshot bevat zowel economische argumenten als persoonlijke oordelen. Voor de biografische uitspraken is brononderzoek nodig.",
    question: "Waar verschillen de economische theorieën precies en welke bronnen staven de biografische uitspraken?",
    preparation: "Scheid toetsbare uitspraken van waardeoordelen. Maak voor je eigen begroting een lijst met vaste lasten en verwachte uitgaven.",
    support: "Vergelijk met iemand die dat wil een paar manieren om uitgaven te plannen. Deel daarbij alleen financiële gegevens waar diegene zelf voor kiest.",
  },
  "0008": {
    signal: "Stephan brengt een spreuk over beschuldigingen in verband met propaganda. De afbeelding schrijft de spreuk toe aan Joseph Goebbels.",
    evidence: "De screenshot toont de toeschrijving. Een controleerbare oorspronkelijke vindplaats ontbreekt in het aangeleverde beeld.",
    question: "Waar is de spreuk voor het eerst aantoonbaar gepubliceerd en welke auteur staat daar vermeld?",
    preparation: "Zoek bij een rondgaand citaat naar een gedateerde oorspronkelijke bron voordat je een auteur vermeldt.",
    support: "Vraag iemand mee te lezen en verbeter een eerder gedeelde toeschrijving duidelijk als je een fout ontdekt.",
  },
};
