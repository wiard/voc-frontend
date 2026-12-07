import { toKnowledgeCard, type FictionalPost, type KnowledgeContent } from "../model";

const fictionalDrafts: readonly (KnowledgeContent & { source: FictionalPost })[] = [
  {
    theme: "Vrijheid",
    title: "Geef tijdelijke regels een einddatum",
    summary: "Een vooraf afgesproken einddatum dwingt tot een nieuw besluit. Zo kan iedereen zien of een tijdelijke maatregel nog nodig is en welk bewijs een verlenging ondersteunt.",
    insights: [
      "Leg het doel en de einddatum vast bij invoering.",
      "Spreek af aan welke uitkomsten je werking afmeet.",
      "Vraag bij verlenging om een openbaar besluit met onderbouwing.",
    ],
    source: {
      kind: "fictional",
      id: "01",
      text: "Een tijdelijke regel verdient een einddatum én een meetmoment. Bespreek de verlenging pas als duidelijk is welk probleem de regel nog oplost.",
    },
  },
  {
    theme: "Bestuur",
    title: "Maak een besluit navolgbaar",
    summary: "Een openbaar besluitverslag kan in gewone taal uitleggen welke opties zijn overwogen, welke informatie doorslaggevend was en wie verantwoordelijk is voor de uitvoering.",
    insights: [
      "Begin met de vraag waarop het besluit antwoord geeft.",
      "Noteer verworpen opties en de redenen daarvoor.",
      "Maak duidelijk wie aanspreekbaar is op de uitvoering.",
    ],
    source: {
      kind: "fictional",
      id: "02",
      text: "Proef voor een besluitverslag. Kan een inwoner in vijf minuten vinden welke alternatieven er waren en wie het besluit uitvoert?",
    },
  },
  {
    theme: "Financiën",
    title: "Kijk verder dan de aanschafprijs",
    summary: "Twee voorstellen vergelijken vraagt om dezelfde tijdshorizon. Tel aanschaf, beheer en beëindiging mee. Maak expliciet welke aannames het verschil in kosten bepalen.",
    insights: [
      "Vergelijk opties over evenveel jaren.",
      "Neem onderhoud, vervanging en afronding mee.",
      "Toon ook wat er gebeurt als een aanname tegenvalt.",
    ],
    source: {
      kind: "fictional",
      id: "03",
      text: "Een goedkoop contract kan duur uitpakken als beheer en vertrek buiten de offerte vallen. Zet de kosten voor de hele looptijd naast elkaar.",
    },
  },
  {
    theme: "Onderwijs",
    title: "Maak bronkritiek oefenbaar",
    summary: "Laat leerlingen twee berichten over dezelfde gebeurtenis vergelijken. Door beweringen, bewijs en ontbrekende informatie te benoemen oefenen ze met het vormen van een eigen oordeel.",
    insights: [
      "Laat leerlingen de centrale bewering opschrijven.",
      "Vraag wat iedere bron daadwerkelijk kan aantonen.",
      "Bespreek welke nieuwe informatie het oordeel zou veranderen.",
    ],
    source: {
      kind: "fictional",
      id: "04",
      text: "Lesidee voor morgen. Geef twee verslagen van dezelfde gebeurtenis en laat leerlingen één feit controleren. Vraag daarna welke informatie ze nog missen.",
    },
  },
  {
    theme: "Cultuur",
    title: "Geef een archiefstuk zijn context terug",
    summary: "Een digitaal archief wordt begrijpelijker als bezoekers bij elk stuk kunnen zien wie het maakte, waarom het bewaard bleef en hoe ze de originele bron vinden.",
    insights: [
      "Vermeld maker, datum en herkomst waar die bekend zijn.",
      "Beschrijf onzekerheid in de catalogus.",
      "Koppel transcriptie en toelichting aan het originele stuk.",
    ],
    source: {
      kind: "fictional",
      id: "05",
      text: "Een scan vertelt weinig als het inventarisnummer, de maker en de aanleiding ontbreken. Voeg de context toe die een bezoeker nodig heeft om zelf verder te zoeken.",
    },
  },
  {
    theme: "Veiligheid",
    title: "Begin bij bijna-ongevallen",
    summary: "Meldingen van bijna-ongevallen kunnen helpen bepalen waar nader onderzoek zinvol is. Combineer de meldingen met observaties ter plaatse en controleer het effect van een aanpassing.",
    insights: [
      "Noteer plek, tijd en verkeerssituatie bij een melding.",
      "Controleer of verschillende meldingen hetzelfde patroon tonen.",
      "Kijk na een proef opnieuw hoe mensen de kruising gebruiken.",
    ],
    source: {
      kind: "fictional",
      id: "06",
      text: "Wat gebeurt er op een kruising vlak voordat het misgaat? Verzamel meldingen van bijna-ongevallen en kijk op verschillende momenten ter plaatse.",
    },
  },
  {
    theme: "Internationaal",
    title: "Onderzoek wanneer een aanpak overdraagbaar is",
    summary: "Een voorbeeld uit het buitenland kan een onderzoeksvraag opleveren. Vergelijk uitgangssituatie, bevoegdheden en gemeten effecten voordat je bepaalt of een proef hier zinvol is.",
    insights: [
      "Beschrijf eerst welk probleem de aanpak daar moest oplossen.",
      "Vergelijk wetten, uitvoeringsruimte en schaal.",
      "Kies bij twijfel voor een kleine proef met een meetbaar doel.",
    ],
    source: {
      kind: "fictional",
      id: "07",
      text: "Een succesvolle aanpak in een andere regio is een interessant vertrekpunt. Welke regels, omstandigheden en middelen maakten die uitkomst mogelijk?",
    },
  },
  {
    theme: "Samenleving",
    title: "Maak inspraak bereikbaar",
    summary: "Een wijkgesprek kan meer perspectieven ophalen als bewoners op verschillende tijden en manieren kunnen reageren. Leg daarna uit welke inbreng is gebruikt en waarom.",
    insights: [
      "Bied naast een bijeenkomst een schriftelijke mogelijkheid.",
      "Vraag tijdig welke groepen nog ontbreken.",
      "Publiceer wat met de reacties is gedaan.",
    ],
    source: {
      kind: "fictional",
      id: "08",
      text: "Een wijkgesprek op één avond bereikt vooral wie dan kan komen. Geef vooraf meerdere manieren om mee te doen en maak achteraf zichtbaar wat de reacties veranderden.",
    },
  },
  {
    theme: "Vrijheid",
    title: "Verzamel alleen gegevens die nodig zijn",
    summary: "Ieder veld in een formulier verdient een duidelijk doel. Als iemand begrijpt waarom een gegeven nodig is en hoe lang het wordt bewaard, kan diegene beter beslissen wat te delen.",
    insights: [
      "Vraag bij elk verplicht veld welk besluit het ondersteunt.",
      "Maak optionele velden herkenbaar vóór het invullen.",
      "Leg uit wanneer gegevens worden verwijderd.",
    ],
    source: {
      kind: "fictional",
      id: "09",
      text: "Loop een aanvraagformulier van boven naar beneden na. Welk doel heeft elk verplicht veld, en wie kan uitleggen wanneer het antwoord wordt verwijderd?",
    },
  },
  {
    theme: "Bestuur",
    title: "Spreek vooraf af wanneer een proef slaagt",
    summary: "Een proef levert meer op als doel, meetmethode en evaluatiedatum vóór de start bekend zijn. Dan kan ook een tegenvallende uitkomst bruikbare informatie opleveren.",
    insights: [
      "Schrijf op welke uitkomst een vervolg rechtvaardigt.",
      "Bepaal hoe je resultaten met de beginsituatie vergelijkt.",
      "Publiceer de evaluatie ook als de proef eindigt.",
    ],
    source: {
      kind: "fictional",
      id: "10",
      text: "Voor je een proef begint, schrijf je op wat succes betekent. Bij de evaluatie weet iedereen dan welke belofte en welke uitkomst bij elkaar horen.",
    },
  },
];

export const fictionalKnowledgeCards = fictionalDrafts.map(toKnowledgeCard);
