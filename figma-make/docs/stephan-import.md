# X-berichten van Stephan lokaal importeren

## Van bericht naar goedgekeurde kenniskaart

1. Maak een kopie van [stephan-voorbeeld.json](stephan-voorbeeld.json). Vul per bericht het X-ID, de X-link, de publicatiedatum, de auteur, de volledige originele tekst, een VOC-thema, de titel, de samenvatting en drie inzichten in. Bij meerdere berichten voeg je objecten toe aan dezelfde JSON-lijst.
2. Importeer, bekijk de lijst en controleer een concept. Voer de opdrachten uit vanuit de projectmap met de Node 22-toolchain van het project.

   ```sh
   pnpm run stephan import /pad/naar/berichten.json
   pnpm run stephan list
   pnpm run stephan review X-ID
   ```

3. Vergelijk de originele tekst en datum met het bericht op X. Controleer of de titel, samenvatting en inzichten de betekenis behouden. Geef daarna per gekozen X-ID expliciet akkoord.

   ```sh
   pnpm run stephan approve X-ID
   ```

4. Bouw en bekijk de goedgekeurde kaarten lokaal.

   ```sh
   pnpm run build
   pnpm run preview --host 127.0.0.1 --port 4173 --strictPort
   ```

   Open `http://127.0.0.1:4173/kenniskaarten.html?bron=stephan` of kies **Ontdek Stephans PLATO Kaarten** op de homepage. Publicatie op GitHub Pages is een aparte handeling waarvoor toestemming nodig is.

## Bestandsformaat

- Gebruik voor `id` een tekenreeks van cijfers, ook in JSON. De cijfers staan achter `/status/` in de originele URL.
- Gebruik een HTTPS-link naar `/springfield1952/status/<id>` op `x.com` of `twitter.com`. De import controleert account en ID en bewaart de canonieke X-link. Het programma leest de inhoud van X niet uit.
- Gebruik `JJJJ-MM-DD` voor `publicatiedatum`. Kopieer `tekst` letterlijk. De samenvatting telt maximaal 50 woorden; `inzichten` bevat precies drie ingevulde teksten.
- Kies als thema Vrijheid, Bestuur, Financiën, Onderwijs, Cultuur, Veiligheid, Internationaal of Samenleving.
- Vul `samenvattingDoor` optioneel in met `ai` of `mens`. Bij `ai` krijgt de kaart het label **AI-samenvatting**. De kaart toont de oorspronkelijke tekst apart bij de uitklapbare inzichten. Het importprogramma genereert zelf geen tekst.
- Gebruik het optionele veld `bronbeperking` om een onzekerheid over de herkomst bij de bronvermelding te tonen.
- Bewaar een CSV-bestand als UTF-8. Zowel komma als puntkomma is bruikbaar. Plaats aaneengesloten tekst met het scheidingsteken of regeleinden tussen dubbele aanhalingstekens en verdubbel aanhalingstekens binnen een cel. Gebruik deze kopregel, met het gekozen scheidingsteken:

  ```text
  id,url,publicatiedatum,auteur,tekst,thema,titel,samenvatting,inzicht1,inzicht2,inzicht3,samenvattingDoor
  ```

Concepten staan in `data/stephan/concepten.json`, buiten de productiebuild. De goedgekeurde kaarten en goedkeuringsmomenten staan in `src/knowledge-cards/data/stephan-approved.json`. Een ongeldig veld of dubbel X-ID breekt het hele importbestand af. De oorspronkelijke fictieve kaarten blijven deel van hun eigen bron.

## Een screenshot als bron importeren

Gebruik JSON voor screenshots. Vul de gebruikelijke inhoudsvelden in en zet
`bron` op `screenshot`. Gebruik de SHA-256-vingerafdruk van het oorspronkelijke
PNG-bestand als `id`. Vul bij `afbeelding` dezelfde PNG in als
`data:image/png;base64,…`. De importer vergelijkt de vingerafdruk met de PNG
en weigert dubbele afbeeldingen.

Laat `url` en `publicatiedatum` weg. Zet bij `tekst` de leesbare
transcriptie. Markeer afgeknotte passages en noteer eventuele onzekerheid over
het bronmateriaal in `bronbeperking`. De kaart toont de transcriptie, de
bronvermelding en de oorspronkelijke screenshot afzonderlijk.

Gebruik `pnpm run stephan review <intern-ID>` om een screenshotconcept te
controleren. Na afzonderlijke goedkeuring eindigt de directe kaartlink op
`#screenshot-<intern-ID>`. De productiebuild kopieert de originele PNG naar
een afzonderlijk bestand met diezelfde vingerafdruk in de naam.

## Controle

```sh
pnpm run test:stephan
pnpm exec tsc --noEmit
pnpm run build
```
