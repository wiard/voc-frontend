# PLATO PUNK STUDIO

De galerie gebruikt de bestaande route `/plato-avatar-studio.html`. Bezoekers
kunnen alle Punks zien, op stijl of op archetype filteren, op nummer zoeken en
met **Verras me** een portret uit de huidige resultaten openen. De galerie toont
48 portretten per pagina en gebruikt lazy loading.

## Oorspronkelijke collectie

De [inventaris](plato-studio-inventaris.tsv) legt voor #0001 t/m #1500 het
oorspronkelijke nummer, het interne ID, de Studio-metadata, het beeldpad en de
SHA-256 vast. De PNG’s zijn vooraf vergeleken met GitHub Pages-bundel
`48308332797`. De oorspronkelijke acht archetypen behouden hun bestaande ID’s.
Alle 1.500 portretten staan onder **Alle Punks** en **Original Punks** en
kunnen nog worden vergroot, gekozen, gepersonaliseerd en gedownload.

De Studio bewaart oorspronkelijke Punks via de bestaande browsersleutel die
Mijn PLATO uitleest. Een keuze voor een nieuw stijlportret wordt apart in
dezelfde browser bewaard. Daardoor blijft de klassieke keuze met eventuele
bewerkingen beschikbaar in Mijn PLATO. De bestaande link **Punk aanpassen**
opent die klassieke keuze in de Studio.

## Voorbeeldportretten

| Collectie | Omslag | Portretten in deze versie |
|---|---|---|
| Original Punks | #0049, De Denker | #0001 t/m #1500 |
| Anime Punks | #4108 | #4077, #4108, #4158 |
| Silent Cinema | Wacht op goedgekeurd portret | 0 |
| Hollywood 1930s | Wacht op goedgekeurd portret | 0 |
| Swinging Sixties – Film | #4177 | #4177, #4190, #4221 |
| Swinging Sixties – Music | #4302 | #4277, #4302, #4374 |

De negen kopieën zijn afkomstig uit vastgelegde, goedgekeurde batches in
commit `52676d176547581918f33d03fbdbd47d3765401d`. Hun hashes komen overeen
met de bestanden uit de eindcontrole.

## Aanvullen tot 10.000

Voeg voor elk goedgekeurd portret boven #1500 een record met `number` en
`style` toe aan [plato-studio-portraits.json](../figma-make/src/plato-studio-portraits.json).
Kopieer de bijbehorende PNG naar `figma-make/public/assets/plato-studio/punk-NNNNN.png`
met hetzelfde vijfcijferige bestandsnummer. Geldige stijlen zijn `original`,
`anime`, `silent-cinema`, `hollywood-1930s`, `sixties-film` en `sixties-music`.
De catalogus voegt de records op nummer toe aan **Alle Punks** en accepteert
alleen unieke nieuwe nummers t/m #10000. Een stijl zonder vaste omslag toont
haar eerste beschikbare portret.

## Lokaal controleren

Voer vanuit `figma-make` de volgende opdrachten uit.

```sh
npm run build
node --test tests/plato-studio.test.mjs
npm run preview -- --host 127.0.0.1 --port 8444
```

Open [de Studio op poort 8444](http://127.0.0.1:8444/plato-avatar-studio.html).
De inventaristest vergelijkt de metadata en de hashes van alle oorspronkelijke
PNG’s met de bron en de build. De catalogustest gebruikt daarnaast 10.000
nummers. In Chrome zijn de filters, nummerzoeker, willekeurige keuze,
vergroting, bestaande bewerkingen en lokale opslag gecontroleerd op 320, 375,
768 en 1440 px. Alle 1.500 oorspronkelijke beeld-URL’s zijn ook in de lokale
galerie doorlopen en leverden HTTP 200 met het PNG-inhoudstype.
