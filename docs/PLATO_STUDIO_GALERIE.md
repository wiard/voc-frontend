# PLATO PUNK STUDIO

De galerie gebruikt de bestaande route `/plato-avatar-studio.html`. Via de
navigatie bovenaan kunnen bezoekers alle Punks bekijken, een stijl ontdekken,
een nummer zoeken, een willekeurige Punk openen en naar hun gekozen Punk gaan.
**Verras me** bovenaan gebruikt de volledige beschikbare collectie. De knop
in de galerie gebruikt de huidige resultaten. De galerie toont maximaal 48
portretten per pagina en gebruikt lazy loading.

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

| Collectie | Omslag | Genummerde portretten in deze versie |
|---|---|---|
| Original Punks | #0049, De Denker | #0001 t/m #1500 |
| Modern Anime | #4108 | #4077, #4108, #4158 |
| Silent Cinema | Wacht op een goedgekeurd voorbeeld | 0 |
| Hollywood 1930s Pixel | Wacht op een goedgekeurd voorbeeld | 0 |
| Swinging Sixties | #4177 | Film #4177, #4190, #4221 en Music #4277, #4302, #4374 |
| Hollywood Classics | HC-0001, 256 × 256 | 0 |
| 3D Animation | 3DA-0001, 256 × 256 | 0 |

De negen genummerde kopieën zijn afkomstig uit goedgekeurde batches in
commit `52676d176547581918f33d03fbdbd47d3765401d`. Hun hashes komen overeen
met de bestanden uit de eindcontrole. De twee 256px-voorbeelden komen uit
de goedgekeurde catalogi in commit `e95fdd0af38891742534dba7c1fce8efb81ef797`.
Bezoekers kunnen deze voorbeelden vergroten. Ze tellen mee voor **Alle Punks**
en worden kiesbaar zodra ze een definitief Punk-nummer hebben.

De afbeeldingvakken blijven voor beide resoluties even groot. 64px-PNG’s
worden pixelgetrouw weergegeven. 256px-PNG’s worden vloeiend geschaald.
De twee Swinging Sixties-edities blijven afzonderlijk filterbaar binnen de
gecombineerde galerie.

## Metadata en filters

Een kenmerkfilter verschijnt wanneer de gekozen collectie goedgekeurde
waarden voor dat kenmerk bevat. De filteropties en aantallen komen uit de
records in de Studio. Collectie, nummer en actieve kenmerken worden samen
toegepast.

De vier waarden voor **Gezichtsuitdrukking** komen letterlijk uit het
veld `gezicht` van de goedgekeurde productiemetadata voor #4108, #4221,
#4302 en #4374. Leeftijdsuitstraling, kledingstijl en kleur hebben in deze
Studio-gegevens nog geen apart goedgekeurd veld. De catalogus kan die velden
lezen zodra ze beschikbaar zijn.

## Aanvullen tot 10.000

Voeg voor elk goedgekeurd portret boven #1500 een record met `number` en
`style` toe aan [plato-studio-portraits.json](../figma-make/src/plato-studio-portraits.json).
Kopieer de goedgekeurde PNG naar `figma-make/public/assets/plato-studio/punk-NNNNN.png`
met hetzelfde vijfcijferige bestandsnummer. Gebruik collectie-ID's `original`,
`modern-anime`, `silent-cinema`, `hollywood-1930s-pixel`, `swinging-sixties`,
`hollywood-classics` en `animation-3d`. Swinging Sixties ondersteunt optioneel
`edition: "sixties-film"` of `edition: "sixties-music"`. Voeg in `facets`
alleen goedgekeurde waarden toe onder `ageAppearance`, `clothingStyle`,
`colour` of `expression`.

De catalogus voegt unieke nieuwe nummers t/m #10000 toe aan **Alle Punks**.
Gebruik 256 × 256 voor Hollywood Classics en 3D Animation en 64 × 64 voor
de overige collecties. Een stijl zonder vaste omslag gebruikt haar eerste
beschikbare genummerde portret, of het goedgekeurde voorbeeld als dat er is.
De bestaande 1.500 Punks komen automatisch uit het oorspronkelijke register.

## Lokaal controleren

Voer vanuit `figma-make` de volgende opdrachten uit.

```sh
npm run build
node --test tests/plato-studio.test.mjs
npm run preview -- --host 127.0.0.1 --port 8444
```

Open [de Studio op poort 8444](http://127.0.0.1:8444/plato-avatar-studio.html).
De inventaristest vergelijkt de metadata en de hashes van alle oorspronkelijke
PNG’s met de bron en de build. De catalogustest gebruikt een testcatalogus met
10.000 nummers en controleert de dimensies en hashes van de goedgekeurde
voorbeeldafbeeldingen. Chrome-tests op 320, 375, 768 en 1440 px controleren
de navigatie, filters, vergroting, beide weergaveformaten en lokale opslag.
Alle 1.500 oorspronkelijke beeld-URL’s zijn doorlopen en geven lokaal
HTTP 200 met het PNG-inhoudstype.
