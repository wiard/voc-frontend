type Reference = readonly [label: string, href: string];

type Dossier = {
  title: string;
  summary: string;
  fact: string;
  conclusion: string;
  question: string;
  sources: readonly Reference[];
  related?: Reference;
};

type Archive = {
  code: string;
  theme: string;
  title: string;
  subtitle: string;
  referenceLabel: string;
  dossiers: readonly Dossier[];
};

const toeslagenReport: Reference = [
  "Tweede Kamer · Ongekend onrecht, 2020",
  "https://www.tweedekamer.nl/kamerleden_en_commissies/commissies/pok",
];

export const researchArchives: Readonly<Record<string, Archive>> = {
  "financien.html": {
    code: "FIN",
    theme: "Financiën",
    title: "WAAR IS HET GELD GEBLEVEN?",
    subtitle: "Volg publieke uitgaven van begroting tot verantwoording. Vier dossiers op basis van openbare stukken.",
    referenceLabel: "Naar grafieken en cijfers",
    dossiers: [
      {
        title: "De toeslagenaffaire",
        summary: "Van terugvorderingen naar financieel herstel.",
        fact: "Op 17 december 2020 bood de parlementaire ondervragingscommissie Kinderopvangtoeslag haar eindverslag aan de Tweede Kamer aan.",
        conclusion: "De commissie oordeelde dat bij de uitvoering van de kinderopvangtoeslag grondbeginselen van de rechtsstaat waren geschonden. Ouders waren ten onrechte als opzettelijke fraudeurs behandeld.",
        question: "Hoe verhouden de voor herstel begrote bedragen zich tot de daadwerkelijke uitbetalingen per jaar?",
        sources: [
          toeslagenReport,
          ["Rijksoverheid · Herstel kinderopvangtoeslag", "https://www.rijksoverheid.nl/themas/belastingen-uitkeringen-en-toeslagen/kinderopvangtoeslag/maatregelen-kinderopvangtoeslag"],
        ],
      },
      {
        title: "De Betuweroute",
        summary: "Wat veranderde tussen de eerste raming en de aanleg?",
        fact: "De Betuweroute werd in 2007 voltooid. De goederenspoorlijn loopt volgens ProRail van de Maasvlakte naar de Duitse grens bij Zevenaar.",
        conclusion: "De Algemene Rekenkamer oordeelde in 2001 dat de inspanningen om de kosten te beheersen onvoldoende resultaat hadden. Ze herleidde een deel van de stijging tot wijzigingen in de reikwijdte en tot prijsstijgingen.",
        question: "Hoe verschillen de raming bij het aanlegbesluit en de uiteindelijke uitgaven als beide op hetzelfde prijspeil en met dezelfde afbakening worden vergeleken?",
        sources: [
          ["Algemene Rekenkamer · Aanleg Betuweroute, 2001", "https://www.rekenkamer.nl/documenten/2001/11/01/aanleg-betuweroute-projectbeheersing-en-financiering"],
          ["ProRail · Geschiedenis van de Betuweroute", "https://www.prorail.nl/nieuws/180-jaar-spoor-de-betuweroute"],
        ],
      },
      {
        title: "De staatsschuld",
        summary: "Schuld in euro’s, als percentage van het bbp en de prijs van rente.",
        fact: "Het CBS publiceert de EMU-schuld van de hele overheid in euro’s en als percentage van het bruto binnenlands product. Dat cijfer omvat meer dan alleen de Rijksoverheid.",
        conclusion: "In zijn terugblik op 2025 stelde het CBS vast dat de overheidsschuld en de schuldquote in dat jaar stegen. Het CBS noemt de cijfers voor 2025 voorlopig.",
        question: "Hoeveel van een verandering van de schuldquote komt door nieuwe schuld en hoeveel door een verandering van het bbp?",
        sources: [
          ["CBS · Overheidstekort en -schuld in 2025", "https://www.cbs.nl/nl-nl/longread/diversen/2026/overheidstekort-en-schuld-toegenomen-in-2025?onepage=true"],
          ["CBS · Overheidsfinanciën, kerncijfers", "https://www.cbs.nl/nl-nl/cijfers/detail/85968NED"],
        ],
        related: ["Bekijk de schuldgrafieken", "#schuld-en-internationale-vergelijking"],
      },
      {
        title: "De subsidiestromen",
        summary: "Volg een regeling van begrotingspost naar evaluatie.",
        fact: "Het ministerie van Financiën publiceert begrotingsgegevens per artikel en stelt historische gegevens over rijkssubsidies beschikbaar.",
        conclusion: "De Algemene Rekenkamer stelde in 2011 vast dat de informatie van ministers de Kamer onvoldoende inzicht gaf in de effectiviteit van subsidies.",
        question: "Is voor één regeling met openbare stukken te volgen wat is begroot, wat is uitbetaald en welk effect de voorwaarden beoogden?",
        sources: [
          ["Ministerie van Financiën · Begrotings- en subsidiedatasets", "https://www.rijksfinancien.nl/overzicht-datasets"],
          ["Algemene Rekenkamer · Leren van subsidie-evaluaties, 2011", "https://www.rekenkamer.nl/documenten/2011/10/13/leren-van-subsidie-evaluaties"],
        ],
        related: ["Bekijk begroting en toekomst", "#begroting-en-toekomst"],
      },
    ],
  },
  "bestuur.html": {
    code: "BST",
    theme: "Bestuur",
    title: "WIE TREKT ER AAN DE TOUWTJES?",
    subtitle: "Wie beslist, wie voert uit en wie controleert? Vier dossiers over besluiten en verantwoording.",
    referenceLabel: "Naar instellingen en bronnen",
    dossiers: [
      {
        title: "Groningen",
        summary: "Aardgaswinning, schade en de plaats van bewoners in de besluitvorming.",
        fact: "De parlementaire enquêtecommissie aardgaswinning Groningen bood op 24 februari 2023 het rapport Groningers boven gas aan. Het rapport documenteert aardbevingen en schademeldingen in het winningsgebied.",
        conclusion: "Volgens de commissie kregen de belangen van Groningers structureel onvoldoende gewicht bij besluiten over de gaswinning.",
        question: "Hoe is bij schadeafhandeling en versterking publiek te volgen welke aanbevelingen zijn uitgevoerd en met welk resultaat?",
        sources: [["Tweede Kamer · Groningers boven gas, 2023", "https://www.tweedekamer.nl/kamerleden-en-commissies/commissies/parlementaire-enquetecommissie-aardgaswinning-groningen"]],
      },
      {
        title: "De toeslagenaffaire",
        summary: "De rol van wetgever, uitvoering en rechtspraak.",
        fact: "Na het onderzoek naar de kinderopvangtoeslag uit 2020 volgde een bredere parlementaire enquête naar fraudebeleid en dienstverlening. Die commissie bood op 26 februari 2024 haar eindrapport aan.",
        conclusion: "De enquêtecommissie concludeerde dat wetgevende, uitvoerende en rechterlijke macht in het onderzochte fraudebeleid onvoldoende oog hadden voor de rechtsbescherming en gevolgen voor mensen.",
        question: "Welke formele controlemomenten moeten voorkomen dat signalen uit de uitvoering opnieuw te laat tot aanpassing van regels leiden?",
        sources: [
          toeslagenReport,
          ["Tweede Kamer · Blind voor mens en recht, 2024", "https://www.tweedekamer.nl/kamerleden_en_commissies/commissies/pefd"],
        ],
      },
      {
        title: "De coronabesluiten",
        summary: "Advies en politieke afweging tijdens de eerste golf.",
        fact: "Het eerste deelrapport van de Onderzoeksraad voor Veiligheid verscheen op 16 februari 2022 en onderzocht de Nederlandse crisisaanpak tot september 2020.",
        conclusion: "De Onderzoeksraad oordeelde dat Nederland onvoldoende was voorbereid op een langdurige gezondheidscrisis. De gevolgen voor bewoners en personeel van verpleeghuizen wogen in de eerste fase onvoldoende mee.",
        question: "Hoe kan tijdens een volgende crisis zichtbaar blijven welke onzekerheden en maatschappelijke gevolgen in besluiten zijn meegewogen?",
        sources: [["Onderzoeksraad voor Veiligheid · Aanpak coronacrisis, deel 1", "https://onderzoeksraad.nl/onderzoek/aanpak-coronacrisis-deel-1-tot-september-2020/"]],
      },
      {
        title: "De controleurs",
        summary: "Wat de Rekenkamer kan vaststellen en wat het parlement ermee doet.",
        fact: "De Algemene Rekenkamer bood op 21 mei 2025 het verantwoordingsonderzoek over 2024 aan de Tweede Kamer aan.",
        conclusion: "Volgens de Rekenkamer rapporteerden ministers beperkt over beleidsresultaten. Daardoor kon het parlement moeilijk beoordelen welke maatregelen bijdroegen aan de kabinetsdoelen.",
        question: "Welke verbeteringen zijn in latere jaarverslagen aan de hand van concrete en vergelijkbare resultaten te volgen?",
        sources: [["Algemene Rekenkamer · Staat van de rijksverantwoording 2024", "https://www.rekenkamer.nl/documenten/2025/05/21/srv-2024"]],
        related: ["Lees over de toezichthouders", "#toezicht-naast-het-politieke-bestuur"],
      },
    ],
  },
};
