# History Maps

**Die Ausbreitung der Menschheit und 5.000 Jahre politische Geschichte – auf einer Karte, die sich bewegt.**

> Status: Konzeptphase · Konzept in [konzept.md](konzept.md) · Originalideen in [idee.md](idee.md)

---

## Idee

Die meisten Geschichtskarten zeigen ein Ergebnis: bunte Flächen, feste Linien, ein Datum darüber. Dieses Projekt zeigt den **Weg dorthin** – und vor allem, woher wir ihn kennen.

Ein Zeitregler von 300.000 v. Chr. bis heute, darüber drei geometrische Ebenen: Areale (Flächen), Korridore (Wege), Belege (Punkte). Jede Darstellung trägt eine Konfidenzstufe, und ein Umschalter blendet die Karte gegen ihre Beweislage aus: Fossilien, Werkzeuge, DNA-Proben, Sprachverwandtschaft.

Der Anspruch ist nicht "die Weltgeschichte als Bild", sondern: **nachvollziehbar machen, wie Wissenschaft zu einer Karte kommt – und wo sie ratlos ist.**

## Zwei Module, ein Kern

| Modul | Zeitraum | Datenbasis |
|---|---|---|
| **Human Migration** | 300.000 v. Chr. → heute | kuratierte Korridore, Fundorte, Paläo-Küsten aus Höhenmodell |
| **Historischer Atlas** | 3.400 v. Chr. → heute | `historical-basemaps`, Cliopatria, WhenAtlas, OpenHistoricalMap |

Beide teilen sich Zeit-Engine, Layer-Store, Evidenzmodell und Tour-Format. Ein Backend ist im MVP nicht vorgesehen: statische GeoJSON-Dateien vom CDN.

## Was es anders macht

- **Konfidenz steckt in der Form**, nicht nur in der Farbe: Volllinie, Schraffur, Punktlinie, 30 % Deckkraft.
- **„Wie wissen wir das?" als eigene Ansicht** – die Karten- und die Belegebene sind dieselben Objekt-IDs, nur andere Geometrie.
- **Herrschaftszonen statt Grenzlinien**: Kernland, Kontrollzone, Tributzone, Einflusszone. Ein antikes Reich hatte keine Grenze, und eine gezogene Linie behauptet eine Präzision, die es nicht gab.
- **Paläo-Küsten sind berechnet, nicht gezeichnet** – Meerespiegel −120 m ergibt Sunda, Sahul, Beringia und Doggerland als Konturen.

## Technik (Kurzfassung)

SvelteKit 2 · TypeScript · Vite · **MapLibre GL JS 6.22** (Globe nativ) · Turf.js · d3-scale/d3-contour · rbush im Web Worker · Vitest + Playwright. Details, Alternativen und Performance-Budgets: [konzept.md § 4](konzept.md).

## Datenquellen und Lizenzen

| Quelle | Lizenz | Verwendung |
|---|---|---|
| [historical-basemaps](https://github.com/aourednik/historical-basemaps) | GPL-3.0 | Zeitschnitte 123.000 v. Chr. → 2012, GeoJSON, EPSG:4326 |
| [WhenAtlas](https://whenatlas.com/dataset) | CC BY 4.0 | 2.072 Entities mit Zeitextent und Quellen je Datensatz |
| [Glottolog 5.4](https://glottolog.org) | CC BY 4.0 | Sprachräume, automatisch abgeleitet |
| Cliopatria | CC BY 4.0 *(noch am Original zu verifizieren)* | politische Gebilde weltweit |
| [OpenHistoricalMap](https://www.openhistoricalmap.org) | ODbL / CC0 | Kleinterritorien, v. a. Deutschland |
| Wikidata | CC0 | Herrscher, Ereignisse, Biografien |
| GBIF | CC BY je Datensatz | Fossilbelege Gattung *Homo* |

> Die Lizenz des Datensatzes ist nicht die Lizenz dieses Codes. Trennung und Prüfung sind in [konzept.md § 3.1 und § 6](konzept.md) dokumentiert.

## Start

Der Spike beweist den Kern mit bereits verifizierten Daten – zwei Dateien, ein Slider, ein Cross-Fade:

```bash
npm create svelte@latest chronosphere      # TypeScript wählen
cd chronosphere && npx svelte-add@latest adapter-static
npm i maplibre-gl@6.22.0 @turf/turf d3-scale d3-contour geotiff rbush
mkdir -p data/raw && cd data/raw
curl -LO https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_bc3000.geojson
curl -LO https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_1500.geojson
```

Danach: [konzept.md § 8](konzept.md).

## Geplante Struktur

```
apps/migration/   Modul 1: 300 ka → heute
apps/atlas/       Modul 2: 3400 v. Chr. → heute
packages/core/    Zeit-Engine · Konfidenz · Tour-Schema
packages/map/     MapLibre-Wrapper, Globe ⇄ Mercator, Layer-Fabrik
packages/ui/      Zeitregler, Ebenen-Panel, Detail-Panel, Quellenfuß
data/             snapshots/ corridors/ evidence/ tours/ licenses/ id-map.json
scripts/          ingest/ validate/ build/
```

## Verwandte Projekte

[History Explorer](https://github.com/elmohuppi-stack/history-explorer) erzählt Geschichte über Biografien. Genau diese Dimension ist in [idee.md § 4](idee.md) als dritte Ebene vorgesehen: Ort + Zeit → wer lebte dort, wer herrschte, welche Sprache, welches Ereignis. Beide Projekte sollen über denselben Orts-Zeit-Schlüssel verknüpft werden.

## Lizenz

Noch nicht festgelegt. Geplant wie in History Explorer: **MIT für Code**, **CC BY-SA für Inhalte**, Datenderivate getrennt gekennzeichnet.
