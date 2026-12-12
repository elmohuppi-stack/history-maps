# Konzept: Interaktiver Atlas der Menschheitsgeschichte

> Antwort auf [`idee.md`](./idee.md) — Ideen-Review, Produktkonzept, Datenmodell und Technik-Vorschlag.
> Stand: 2026-12-12 · Arbeitsname: **Chronosphere**
>
> Lizenzfragen sind seit der Quellenrecherche dokumentiert und maschinenlesbar: [`data/licenses/`](data/licenses/), geprüft von `npm run validate`.

**Inhalt**
[0 Kurzfassung](#0-kurzfassung) ·
[1 Ideen-Review](#1-ideen-review) ·
[2 Produktkonzept](#2-produktkonzept) ·
[3 Datenkonzept](#3-datenkonzept) ·
[4 Technik](#4-technik) ·
[5 Roadmap](#5-roadmap) ·
[6 Risiken](#6-risiken) ·
[7 Offene Entscheidungen](#7-offene-entscheidungen-deine-antwort-nötig) ·
[8 Nächste Schritte](#8-nächste-schritte) ·
[9 Verifikations-Anhang](#9-anhang-was-in-diesem-dokument-verifiziert-ist)

---

## 0. Kurzfassung

**Deine beiden Ideen sind gut — aber es sind nicht zwei Projekte, sondern zwei Ansichten desselben Problems.** Der technische Kern ist identisch: *geometrische Flächen, die sich über eine nichtlineare Zeitachse ändern, mit belegbarer Herkunft und sichtbarer Unsicherheit.*

Empfehlung: **ein Produkt mit zwei Modulen und einer gemeinsamen "Zeit-Engine"**, nicht zwei Apps mit doppelter Infrastruktur.

| Entscheidung | Empfehlung | Begründung |
|---|---|---|
| Framework | **SvelteKit 2 + TypeScript + Vite** | kleines Bundle, `adapter-static` → CDN-Hosting ohne Backend; Karten-Apps sind zustands-, nicht serverlastig |
| Karten-Engine | **MapLibre GL JS 6.22.0** (BSD-3) | native Globe-Projektion, `line-trim-offset` für animierte Korridore, Custom Layers für Partikel |
| Datenformat | GeoJSON (EPSG:4326), geschnitten pro Snapshot-Jahr | `historical-basemaps` liefert genau das bereits |
| MVP-Darstellung | **statische GeoJSON-Chunks vom CDN, kein Tile-Server** | in dieser Umgebung fehlen GDAL/tippecanoe/Docker; <3 MB pro Snapshot |
| Erstes Modul | **Human Migration** (300 ka → heute) | datenärmer, visuell stark, ideal als Technik-Spike |
| Zweites Modul | **Historischer Atlas** (3400 v. Chr. → heute) | datenreicher, aber mit harter Datenqualitäts- und Lizenzprüfung |
| Zeitachse | **nichtlinear**, intern "years before present", Presets pro Story | 300.000 Jahre und 1806–1871 vertragen dieselbe Linearität nicht |
| Editorial | **"Wie wissen wir das?" als Pflichtebene** | das ist der eigentliche Mehrwert gegenüber Genes Media, Geacron & Co. |

**Größtes Risiko:** Datenqualität und Datenhoheit, nicht Technik. Wer 5.000 Jahre Grenzen selbst zeichnen will, scheitert an der Arbeit; wer nur fremde Datensätze stapelt, scheitert an der Glaubwürdigkeit. Der Ausweg ist ein konsequentes **Evidenzmodell** (Kapitel 3): jede Fläche gehört zu einer Quelle, jede Quelle hat eine Konfidenzstufe, und die UI zeigt das auch.

---

## 1. Ideen-Review

### 1.1 Was an `idee.md` stark ist

1. **Der Zeitregler als Leitmetapher.** Richtig: nicht "eine Karte pro Epoche", sondern eine durchgehend bewegte Karte. Das unterscheidet ein Atlas-*Werkzeug* von einer Karten-Sammlung.
2. **Unsichtbarmachung von Unsicherheit** (Fundorte = Punkte, gesicherte Korridore = Volllinie, spekulative Routen = gestrichelt/transparent). Die stärkste Idee im Dokument: Fast alle verbreiteten Visualisierungen verkaufen Hypothesen als Fakten.
3. **Vier Kartenebenen** (Völker/Kultur, Staaten, Herrschaft/Zersplitterung, moderne Grenzen) — didaktisch klug, weil sie zeigt, dass "Grenze" ein historisch junger Begriff ist.
4. **Die Verknüpfung beider Projekte** zu einem durchklickbaren Atlas — das ist die Vision, die trägt.
5. **Die Priorisierung** Machbarkeit × Bildungswert ist in der Summe richtig.

### 1.2 Fachliche Korrekturen und Ergänzungen

Du hattest die Reichsgründung (18. Januar 1871) und den Krieg von 1870/71 bereits selbst korrigiert. Weitere Punkte, die ins Datenmodell gehören:

**Modul "Human Migration"**

| Ansatz in `idee.md` | Präzisierung |
|---|---|
| "vor 50.000–40.000: Besiedlung Europas" | Europa war **früher** bewohnt (Ust'-Ishim ~45 ka, Kostenki ~37 ka). Ab ~45–40 ka folgt die dauerhaft belegte Aurignacien-Besiedlung. Nach dem Letzten Glazialmaximum (26,5–19,5 ka) wurde Europa **aus Refugien erneut** besiedelt — eine eigene, visuell starke Episode. |
| "vor 50.000–40.000: Sahul" | Sahul (Australien + Neuguinea als zusammenhängende Masse) ist **früher** belegt: Madjedbebe ~65–50 ka, datiert und umstritten. Die Story ist die **erste nachweisbare Seefahrt** (≥70 km Wasserstraße, auch bei niedrigem Meeresspiegel), nicht das exakte Datum. |
| "vor 25.000–15.000: Amerika" | Kern ist die **Beringia-Standshypothese** (aDNA aus Alaska ~11,5 ka zeigt Abtrennung ~24,9–21,2 ka). Dazu **Prä-Clovis**: Monte Verde ~18,5 ka, Cooper's Ferry ~16 ka, White Sands ~23–21 ka (stark umstritten). Clovis ~13,5 ka ist *nicht* mehr der Anfang. Küstenroute vs. Ice-Free Corridor ist eine offene Kontroverse — ideal für eine Zwei-Routen-Vergleichsansicht. |
| "5.000–1.000 v. Chr.: austronesische Expansion" | Korrekt, aber unvollständig. Ergänze **Bantu-Expansion** (~1000 v. Chr.–1500 n. Chr.), **indoeuropäische/Steppe-Ausbreitung** (Jamnaja-Ancestry ~5–3 ka), **Jōmon→Yayoi** in Japan, **Grönland ab ~985**, **Neuseeland ~1250–1300** (nicht 1000). |
| *(fehlt)* | **Archaiche Vermischung**: ~2 % Neandertaler-DNA in allen außerafrikanischen Populationen (Vermischung ~55–50 ka in Westasien), Denisova-Anteile bis ~3–5 % in Ozeanien, EPAS1-Tibet-Anpassung denisovanen Ursprungs. Ohne diese Ebene ist "Out of Africa" wissenschaftlich veraltet — und genau die vereinfachte Ein-Wanderungslinie wolltest du ja vermeiden. |
| *(fehlt)* | **Frühe, erfolglose Ausbreitungen**: Misliya und Skhul/Qafzeh (~180–120 ka) sowie der arabische Korridor (~130–75 ka) hinterließen kaum Gen-Spuren in heutigen Populationen — die perfekte Didaktik für deine gestrichelten Linien. |

**Modul "Historischer Atlas"**

- Deine Zeitangaben zur deutschen Tour sind korrekt (1803 Reichsdeputationshauptschluss, 1806 Rheinbund/Ende des Alten Reichs, 1815 Deutscher Bund, 1848, 1867, 1871). **Die Liste endet zu früh:** 1918/19, Weimarer Grenzen, 1938/1945, Oder-Neiße 1945, Teilung 1949, Wiedervereinigung 3.10.1990. Für die Nachfrage ist das 20. Jahrhundert der stärkste Abschnitt.
- **Effektzahlen vermeiden:** "Hunderttausende Einzelterritorien" im HRR ist übertrieben; die Territorialfülle der Frühen Neuzeit liegt in der Größenordnung von ~300 reichsständischen Gebilden (zahlabhängig von der Definition). Im UI mit Quellenangabe statt mit Runde-Wunder-Zahl.
- **Wichtige konzeptuelle Ergänzung:** Antike "Reiche" hatten **Herrschaftssphären**, keine Linien. Statt eines Grenz-Polygons: *Kernland – Kontrollzone – Tributzone – Einflusszone* als vier abgestufte Polygone mit unterschiedlicher Füllung. Das löst dein Problem "Grenzen waren nicht klar definiert" gestalterisch, ohne es zu verschleiern *oder* zu erfinden.

### 1.3 Ein redaktioneller Punkt, den das Dokument noch nicht hat

Farbige "Populationen" auf einer Weltkarte sind vorbelastet. Regeln, die ich fest verankern würde:

1. Farben kodieren **Kultur-/Sprachräume oder Migrationskorridore** — niemals "Rassen" oder Kontinente.
2. Keine durchgehende Farbzuordnung "Afrika = Farbe A, Europa = Farbe B" über 300.000 Jahre: sie suggeriert Abstammungslinien, die die Genetik so nicht hergibt.
3. Mischungsereignisse sind eine **eigene Kategorie** (Overlay, nicht "neue Mischfarbe") — "Volk X ist Mischung aus Y und Z" existiert genetisch nicht als saubere Fläche.
4. Jeder Layer bekommt einen **"Was ist das?"-Text** plus Disclaimer für umstrittene Darstellungen (besonders Sprach-/Volkskarten des 19./20. Jh. sind politisch aufgeladen).
5. Quellenangabe ist **im Viewport sichtbar**, nicht nur im Impressum: wer "Perserreich 500 v. Chr." sieht, muss mit einem Klick erfahren, von wem das Polygon stammt.

### 1.4 Machbarkeit: wo es wirklich wehtut

| These aus `idee.md` | Einschätzung |
|---|---|
| "Technik machbar, Datenqualität ist das Problem" | **Korrekt.** Die Technik ist gelöst; der Engpass sind kuratierte, lizenzierte Zeitschnitte mit stabilen IDs. |
| "Mit Cliopatria muss man nicht selbst zeichnen" | **Halb korrekt.** Cliopatria liefert Politie-Gebiete, aber mit ungleicher zeitlicher Dichte, namenskritischer Zuordnung und ohne Kultur-/Sprachebenen. Für "Völker & Kulturräume" bleibt Kuratierung — oder Ableitung aus Glottolog. |
| "MapLibre + GeoJSON reicht" | **Ja für MVP, nein für Skalierung.** Ab ~150 Snapshots à 2 MB brauchst du Vektortiles und eine Cache-Schicht; Punktabfragen ("wer herrschte hier 1450?") brauchen einen räumlichen Index, nicht `queryRenderedFeatures` über 40.000 Features. |
| "3D-Globus ist optional" | **Unterstützt:** MapLibre 6.x hat eine echte Globe-Projektion samt `GlobeControl` — für Migrationsübersichten ein Visus-Gewinn zum Nulltarif. Für detailreiche Europa-Karten bleibt Mercator die richtige Wahl. |

---

## 2. Produktkonzept

### 2.1 Zielgruppen

| Persona | Bedarf | Konsequenz fürs Produkt |
|---|---|---|
| Geschichtsinteressierter Selbstlerner | "Zeig mir, wie Deutschland entstanden ist" | **geführte Touren** als Einstiegspfad |
| Lehrer:in | 15-Minuten-Segment, Beamer, kopierbares Material | **Präsentationsmodus**, exportierbare Standbilder mit Quellenblock |
| Student:in / Amateurforscher:in | Belege, Kontroversen, Weiterlesen | **Evidenz-Panel** mit Quellenlinks je Feature |
| Genealogie / Heimatforschung | "Welche Herrschaft galt 1780 in Dorf X?" | **Point-in-Time-Abfrage** (Ort + Jahr → Gebietskörperschaft) |

### 2.2 Module und gemeinsamer Kern

```
                  ┌──────────────────────────────────┐
                  │  packages/core                   │
                  │  Zeit-Engine · Layer-Store       │
                  │  Evidenzmodell · Tour-Format     │
                  └───────────────┬──────────────────┘
            ┌─────────────────────┴─────────────────────┐
            ▼                                           ▼
 apps/migration (300 ka → heute)          apps/atlas (3400 v. Chr. → heute)
 Korridore · Fundorte · Paläoküsten       Politien · Kulturräume · Herr-
 Mischungen · Haplogruppen                schaftszonen · Ereignisse · Touren
            └─────────────────────┬─────────────────────┘
                                  ▼
        übergreifend: "Ort + Zeit → alles darüber" (Kapitel 4.7)
```

### 2.3 Funktionen (MoSCoW)

| # | Funktion | Prio | Modul |
|---|---|---|---|
| F1 | Zeitregler mit **nichtlinearer** Skala, Play/Pause, Schritt, Tempo | **M** | beide |
| F2 | Flächen aus Zeitschnitten mit **Cross-Fade** zwischen Snapshots | **M** | beide |
| F3 | Drei geometrische Ebenen: Areale (Fläche), Korridore (Linie), Belege (Punkt) | **M** | beide |
| F4 | **Konfidenz-Codierung**: solide / gemustert / gestrichelt / transparent | **M** | beide |
| F5 | Klick auf Fläche → Detail-Panel mit Name, Zeitraum, Quellen, Kontroverse | **M** | beide |
| F6 | Panel **"Wie wissen wir das?"**: Fossil / Archäologie / Genetik / Linguistik | **M** | Migration |
| F7 | Paläo-Küstenlinien & Landbrücken als zeitabhängige Ableitung | **S** | Migration |
| F8 | Geführte Touren (Skript = Kamera + Jahr + Layer + Text) | **S** | beide |
| F9 | Zwei-Zeitpunkte-Vergleich (Split-Screen oder Überblend-Modus) | **S** | beide |
| F10 | Point-in-Time-Abfrage "wer herrschte hier in Jahr Y" | **S** | Atlas |
| F11 | Ereignisse & Biografien (Wikidata) als Zusatzlayer | **C** | beide |
| F12 | Deep-Link `#year=-1450&layers=polity&center=48.2,11.6` (teilbar) | **S** | beide |
| F13 | i18n de/en, `prefers-reduced-motion`, Tastatursteuerung | **M** | beide |

### 2.4 UI-Leitbild

Deine Gliederung (oben Zeit / mitte Karte / links Ebenen / rechts Info / unten Ereignisse), konkretisiert:

```
┌──────────────────────────────────────────────────────────────┐
│ Chronosphere  [Migration ▾]        Suche         de en  ⛶   │
├───────────┬──────────────────────────────────┬───────────────┤
│ EBENEN    │                                  │  OBJEKT       │
│ ▸ Areale  │        K A R T E / G L O B U S   │  Römisches    │
│ ▸ Korridore│       (MapLibre, globe↔merc.)   │  Reich        │
│ ▸ Fundorte│                                  │  27 v.–395 n. │
│ ▸ Küsten  │                                  │  Konfidenz ●● │
│ ▸ Ereign. │                                  │  Quellen  ▾   │
├───────────┴──────────────────────────────────┴───────────────┤
│ 12 000 v. Chr. ───────▲────────────── heute   ▶ 1× ⏸   ⟲    │
│ [Eiszeit] [Neolithik] [Völkerwanderung] [Gegenwart]          │
│ Ticker: −9000 Anatolien, frühe Sesshaftigkeit · …            │
└──────────────────────────────────────────────────────────────┘
```

Zwei Entscheidungen, die den Unterschied machen:

1. **Epochen-Chips statt nur Jahreszahl.** Der Regler springt nicht linear über 0–300.000, sondern nutzt vordefinierte Abschnitte mit eigener Zeitdichte: ein Zug von rechts nach links *beschleunigt* in ruhigen Epochen und *bremst* in Umbruchjahren (F1).
2. **Konfidenz steckt in der Form, nicht nur in der Farbe.** Strichart, Muster und Deckkraft tragen Information — die Aussage bleibt in Graustufen, im Druck und für Farbfehlsichtige erhalten (F4/F13).

### 2.5 Designsprache für Unsicherheit

| Konfidenz | Darstellung | Beispiel |
|---|---|---|
| **A mehrfach belegt** | satte Fläche, scharfe Kontur, Volllinie | Fundort + Datierung + Genetik stimmen überein |
| **B gut gestützt** | halbsatte Fläche, weichere Kontur | Datierung aus einer Methode |
| **C Arbeitshypothese** | Schraffur statt Vollton, gestrichelte Linie | Nordpazifik-Küstenroute |
| **D spekulativ/umstritten** | 30 % Deckkraft, Punktlinie, `?`-Label | White-Sands-Datierung |
| **gradierter Übergang** | Puffer-/Verlaufszone, **nie** eine Linie | slawische Siedlungsräume, HRR-Randzonen |

Zusätzlich der Modus **"Beweislage"** (F6): blendet alle Flächen aus und zeigt nur Fundorte, Proben und Publikationsanker. Ein Regler zwischen 0 und 100 überblendet "Karte" ↔ "Evidenz". **Dieses Feature ist das Alleinstellungsmerkmal** — es existiert in keiner der zitierten Referenz-Apps.

### 2.6 Beispielinhalte für die ersten Touren

| Tour | Modul | Schritte | Datenbedarf |
|---|---|---|---|
| "Vom Rift Valley nach Neuseeland" | Migration | 12 Stationen, 300 ka → 1300 n. Chr. | Korridore + Fundorte + Paläoküste |
| "Warum Finnen und Ungarn verwandte Sprachen haben" | Migration | Uralisch, 8000 → 2000 v. Chr. | Glottolog-Ableitung |
| "Europa nach der Eiszeit neu besiedeln" | Migration | Refugien → Repopulation 19–8 ka | aDNA-Belege |
| "Deutschland in 12 Karten" | Atlas | 9 → 1990 | Politien-Snapshots |
| "Ein Reich, 300 Territorien" | Atlas | HRR 1500/1648/1789 | Herrschaftszonen-Modell |
| "Wie schnell war Rom wirklich?" | Atlas | Expansion 509 v.–117 n. Chr. als Animation | Cliopatria/WhenAtlas |

---

## 3. Datenkonzept

### 3.1 Quellenlage (am 2026-12-12 geprüft)

| Quelle | Inhalt | Format | Lizenz | Nutzung |
|---|---|---|---|---|
| **[historical-basemaps](https://github.com/aourednik/historical-basemaps)** | weltpolitische/kulturelle Grenzen als Zeitschnitte: `world_bc123000`, `bc10000`, `bc8000`, `bc5000`, `bc4000`, `bc3000`, `bc2000` … `world_2012`, plus `places.geojson`. EPSG:4326, LatLon, Dateien <3 MB, mehrsprachige Namensfelder `NAME_[lang]` | GeoJSON | **GPL-3.0** | **Bester Startpunkt.** Deckt *beide* Module ab, inkl. Urgeschichte. `world_bc123000` ist direkt das Jahr 123.000 v. Chr. für Modul 1 |
| **Cliopatria** | politische Gebilde weltweit, 3400 v. Chr. → 2024; Bennett, Mutch, Toleffson … Turchin, *Scientific Data* 12 (12.02.2025) | Shapefile/GeoJSON | **CC BY 4.0** (Crossref-Metadaten des Artikels) | Flaggschiff-Layer Atlas. doi:`10.1038/s41597-025-04516-9`. ⚠️ Lizenz der *Daten* am Download-Speicher noch zu prüfen – nicht mit der Prolog-RDF-Organisation „ClioPatria" verwechseln |
| **WhenAtlas** | 2.072 publizierte Entities, 6.468 Relationen; `entities.geojson` mit `properties.start` / `.end` / `precision` / `sources[]`; Typen u. a. Polity 1331, Culture/Religion 266, Conflict 98, Unit 95, Person 90, Technology 51 | GeoJSON + CSV | **CC BY 4.0** | Sofort nutzbar: Ereignisse, Personen, Zeiträume **mit Quellenangabe je Datensatz** — genau das Evidenzmodell, das du forderst |
| **OpenHistoricalMap** | frei editierbare historische Geometrien, detailreicher als Generalatlanten | OSM-PBF / Overpass | ODbL/CC0 (lt. WhenAtlas: CC0) | Für die deutsche Tour (Kleinterritorien) die einzige realistische Detailquelle |
| **Glottolog 5.4** | Sprach-Languoide mit Familienbaum, Makroarea, Punktgeometrien | CSV/JSON im Git-Repo | **CC BY 4.0** | **automatisch ableitbare Sprach-/Kulturräume** (Konvexhülle bzw. Weighted-Voronoi je Familie + Zeitfenster) — ersetzt Handzeichnen |
| **GBIF Occurrence API** | Fossilbelege (Gattung *Homo*) als Koordinaten mit Datierung/Basis-of-Record | REST/Download | CC BY je Datensatz | Punktewolke für F6; Belegdichte statt Hypothese |
| **Wikidata SPARQL** | Herrscher, Ereignisse, Ortskoordinaten (`P582`/`P585`, `P131` …) | JSON | **CC0** | Biografien (F11), Tour-Texte, Ortsabgleich ohne eigene DB |
| **Paläo-Umwelt** | DEM + Bathymetrie (ETOPO/GEBCO), Meeresspiegelkurven | GeoTIFF → Contour | überwiegend frei | Eiszeitküsten **berechnen** statt zeichnen (4.6) |
| **Atlas Pi** (`atlaspi.it`) | 1.038 Entitäten, 643 Ereignisse, 1.249 Fundstätten, 107 Dynastieketten; **Konfidenzwert und Status je Datensatz**; REST-Endpunkte `/v1/snapshot/{year}`, `/v1/nearby`, `/v1/where-was` | JSON/GeoJSON, OpenAPI 3.1 | **Apache-2.0** (Anbieterangabe) | Einzige gefundene Quelle mit Konfidenzfeld. Nicht zur Laufzeit abhängen, sondern periodisch herunterladen; **Datenprovenienz ungeklärt** → `usage: private-research` |

> ✅ **Erledigt:** Die Prüfung liegt jetzt als maschinenlesbare Registry in [`data/licenses/`](data/licenses/) – ein JSON-Datensatz pro Quelle mit `licenseSpdx`, `commercialUse`, `verified`, `attribution` und Einschränkungen. `npm run validate` bricht den Build, wenn ein Eintrag die App-Lizenzregeln verletzt (NC/ND bei `usage: "app"`, unbekannte Kommerz-Nutzung, veraltete Attribution). Die gerenderte Kurz- und Langform der Namensnennung erzeugt `npm run attribution` nach `data/licenses/ATTRIBUTION.md`; die App zeigt sie im Kartenfuß, nicht nur im Impressum.

### 3.2 Zeitmodell — die wichtigste Datendefinition

Einheitliche Basis: **vorzeichenbehaftete Jahreszahl, negativ = v. Chr.**, plus Präzision.

```ts
/** Zeitmodell = astronomische Zählung, deckungsgleich mit OpenHistoricalMap
 *  (start_decdate/end_decdate): 1 = 1 n. Chr., 0 = 1 v. Chr., -1 = 2 v. Chr.
 *  Vermeidet die Off-by-one-Fehler an der v./n.-Chr.-Grenze; erst die Anzeige
 *  formt daraus "1 v. Chr." (es gibt kein Jahr 0 im Kalender). */
export type Year = number;

export interface TimeExtent {
  start: Year;
  end: Year | null;                    // null = andauernd/unklar
  precision: 'ka' | 'millennium' | 'century' | 'decade' | 'year' | 'month' | 'day';
  startErr?: [Year, Year];             // Datierungsfehler, z. B. Madjedbebe -65000 [-71000,-59000]
  endErr?: [Year, Year];
  datingMethod?: ('C14'|'OSL'|'U-Th'|'stratigraphie'|'aDNA'|'typologisch'|'textquelle')[];
}
```

Das ist die Kernentscheidung, weil drei gegensätzliche Anforderungen auf einen Typ treffen: *Anzeige* will "65.000 v. Chr.", *Interpolation* will Linearität, *Skala* will Nichtlinearität. Lösung in 4.5.

### 3.3 Geometrie-Ebenen und Konfidenz

```ts
export type Confidence = 'A' | 'B' | 'C' | 'D';               // siehe 2.5
export type ZoneKind = 'core' | 'control' | 'tributary' | 'influence' | 'unsettled';

export interface GeoFeature {
  id: string;                    // STABIL über alle Jahre: "roman-empire"
  geom: 'polygon' | 'corridor' | 'point';
  label: Record<'de' | 'en', string>;
  zone?: ZoneKind;               // Herrschaftsgrad statt "Grenze" (1.2)
  confidence: Confidence;
  boundaryType: 'hard' | 'gradated' | 'unknown';
  time: TimeExtent;
  sourceIds: string[];           // → data/sources.json, kein Inline-Zitat
  supersedes?: string[];         // Vorgängerobjekt → Kontinuitäts-Animation
  controversy?: string;          // UI-Hinweis bei C/D
}
```

**Stabile IDs über Zeitschnitte hinweg sind der Punkt, an dem Atlas-Projekte sterben.** Ohne sie kein Cross-Fade, kein "verfolge dieses Reich", und jede Datenaktualisierung erzeugt Geisterflächen. Konkret heißt das: eine Mappingschicht `data/id-map.json` pflegen, welche die Namens-/Feld-IDs von `historical-basemaps` (z. B. `NAME`/`ABBREV`/`PARTOF` pro Snapshot unterschiedlich) auf unsere stabilen IDs normalisiert.

### 3.4 Evidenzmodell ("Wie wissen wir das?", F6)

```jsonc
// data/sources.json
{ "id": "clio-2025", "title": "Cliopatria – a geospatial database of world-wide political entities from 3400 BCE to 2024 CE",
  "authors": "Bennett, Mutch, Toleffson et al. (incl. Turchin)", "year": 2025,
  "doi": "10.1038/s41597-025-04516-9", "url": "https://doi.org/10.1038/s41597-025-04516-9",
  "license": "CC-BY-4.0", "verified": false,   // Artikel ja, DatensatzDownload offen – siehe data/licenses/
  "method": "Digitalisierung historischer Atlanten, räumliche Abstimmung",
  "knownLimits": ["Zeitdichte ungleichmäßig", "Grenzlinien der Antike sind anachronistisch"] }

// data/evidence.json
{ "id": "ev-madjedbebe", "featureId": "sahul-settlement",
  "kind": "archaeology", "where": [132.99, 13.68],
  "date": { "start": -65000, "startErr": [-71000, -59000],
            "precision": "ka", "datingMethod": ["OSL"] },
  "claim": "früheste breit akzeptierte Datierung für die Besiedlung Sahuls",
  "contested": true, "sourceIds": ["clarkson-2017"] }
```

F6 wird damit fast kostenlos: Der Beweislage-Modus rendert `evidence.json`, der Kartenmodus `features`, der Überblend-Regler interpoliert zwischen denselben Objekt-IDs.

### 3.5 Startdatensätze Migration (Seed, Konfidenz laut 2.5)

| ID | Ereignis | Zeitraum (`start`) | Konfidenz | Belegkanal |
|---|---|---|---|---|
| `early-sapiens-africa` | frühe *H. sapiens* Ost-/Nordafrika | −300000 | **B** | Fossil + DNA-Uhr |
| `intra-africa` | Ausbreitung innerhalb Afrikas | −200000…−100000 | **C** | Genetik (Struktur) |
| `levant-early` | Misliya / Skhul-Qafzeh | −180000…−120000 | **B**, Linien ohne Fortsetzung → **C** | Fossil |
| `arabia-corridor` | arabische Korridore | −130000…−75000 | **C** | Fossil + Paläoumwelt |
| `major-dispersal` | Hauptdispersal nach Eurasien | −70000…−50000 | **B** | Genetik |
| `neanderthal-admixture` | Vermischung in Westasien | −55000…−50000 | **A** | Genetik |
| `europe-aurignacian` | Europa dauerhaft | −45000…−40000 | **B** | Fossil + Archäologie |
| `sahul` | Australien/Neuguinea, Seefahrt | −65000…−50000 | **C** (Datum umstritten) | Archäologie |
| `dingo-new-guinea` | sekundäre Kontakte | −4000…−3000 | **C** | Archäozoologie/DNA |
| `beringia-standstill` | Aufenthalt in Beringia | −24900…−21200 | **C** | aDNA |
| `americas-pre-clovis` | Amerikas v. Clovis | −23000…−14700 | **D→B** gemischt | kontextabhängig |
| `neolithic-anatolia-eu` | Ackerbau nach Europa | −9000…−7000 | **A** | Archäologie + aDNA |
| `yamnaya-steppe` | Steppe-Ancestry nach Europa | −5000…−3000 | **B** | aDNA |
| `bantu` | Bantu-Expansion | −1000…1500 | **B** | Linguistik + Archäologie |
| `austronesian` | Taiwan → Westpolynesien | −3500…−1000 | **B** | Linguistik + archäol. |
| `polynesia-late` | Cook Islands/Neuseeland | 1000…1300 | **B** | Radiokarbon |

Zusätzlich **Paläo-Küstenszenen** bei −125000, −71000, −45000, −26500–19500 (LGM), −11700 (Beginn Holozän), −8000 (Sunda-Flutung), −6000 (Doggerland).

---

## 4. Technik

### 4.1 Zwei Messungen an den Rohdaten, die das Design bestimmen

Gemessen (nicht geraten) an `world_bc3000.geojson` und `world_1500.geojson`:

1. **Die Dateien sind klein:** 138 bzw. 230 Features, **789 KB / 1,15 MB**, Geometrien durchgehend `MultiPolygon`, CRS `urn:ogc:def:crs:OGC:1.3:CRS84` (= WGS84 Lon/Lat, direkt MapLibre-kompatibel). → **MVP braucht keine Vektortiles und keinen Tile-Server.** Statische GeoJSON-Dateien vom CDN reichen, selbst bei 60+ Snapshots (~60 MB gesamt, lädst du aber nie alle).
2. **`BORDERPRECISION` ist wertlos:** Der Wert ist in `bc3000` bei allen 138 Features `1`, in `1500` bei 228/230 (`3` nur zweimal). Das existierende Qualitätsfeld trägt also **keine** Information. Ebenso ist `type` in `bc3000` bei 122/138 Features `null`. → **Die Konfidenzstufe (F4) muss eine eigene, kuratierte Schicht sein** — aus `historical-basemaps` und Cliopatria lässt sie sich nicht erben. Das ist die wichtigste Erkenntnis des Daten-Checks und realistisch die halbe redaktionelle Arbeit.
   *Präzisierung nachträglicher Quellenrecherche:* Ein Datensatz liefert doch Konfidenzwerte je Objekt — **Atlas Pi** (`confidence_score` 0,4–0,95, `status` confirmed/uncertain/disputed, Apache-2.0 laut Anbieter). Das ändert die Schlussfolgerung nicht, sondern verschärft sie: fremde Konfidenzwerte sind deren Interpretation, und unsere Stufe D („zwei Publikationen widersprechen einander") bildet kein Feld eines Drittanbieters ab. Wir übernehmen Atlas-Pi-Werte als **Ausgangspunkt** mit eigener Quelle, nicht als Antwort.

Vorhandene Properties, die wir nutzen können: `NAME`, `ABBREVN`, `SUBJECTO`, `PARTOF`, `weblnks`; in `places.geojson` zusätzlich `wikidata`, `wikipedia`, `inhabitedSince`, `inhabitedUntil` (direkt für F10/F11 brauchbar).

### 4.2 Stack-Entscheidung

| Ebene | Wahl | Alternative | Warum |
|---|---|---|---|
| Framework | **SvelteKit 2 + TS 5 + Vite** | Next.js/React 19, Astro+Islands | Svelte: ~15–25 KB App-Grundgewicht, `adapter-static` → komplette App auf Netlify/Cloudflare-Pages, kein Server; Zeitregler-Interaktion lebt im Client, SSR bringt hier nichts |
| Karte | **maplibre-gl 6.22.0** (BSD-3) | Mapbox GL v1 (veraltet), deck.gl | Globe nativ, `GlobeControl`, `CustomLayerInterface`, aktive Community; deck.gl lohnt erst für Partikel-Overlays >50.000 |
| Zeitfilter | **eigene Schicht (4.5/4.6)**, für OHM-Kacheln zusätzlich `@openhistoricalmap/maplibre-gl-dates` (CC0, benötigt MapLibre ≥ 5.6) | eigener Stilfilter für alle Fälle | das Plugin filtert pro Stil-Layer nach `start_decdate`/`end_decdate` und spart für OHM-Daten Arbeit; unsere Cross-Fade-Logik für Generalatlanten ersetzt es nicht |
| Geometrie | **@turf/turf 7**, `polygon-clipping` | jsts | Puffer/Zonen, Union für Cross-Fade, Schraffur-Geometrien |
| Konturen/Zeitskalen | **d3-scale + d3-geo/d3-contour** | eigene Formeln | `scalePow`/Piecewise für nichtlineare Zeit, Küstenkonkaven aus Raster |
| Räumlicher Index | **rbush** im Web Worker | kdbush | Punkt-in-Polygon-Kandidaten, Feature-Suche ohne Backend |
| Raster (Paläoküste) | **geotiff** + `d3-contour` | GDAL im Browser (wasm) | kein GDAL installiert → npm-Only-Pipeline |
| Zustand | Svelte 5 Runes, eigener Store `timeStore` | Zustand/Pinia | ein Store für (Jahr, Layer, Auswahl, Tour-Position) → serialisierbar = Deep-Link F12 |
| Tests | Vitest + Playwright | Jest | goldene Dateien für Pipeline-Ausgabe, E2E für Slider/Globe |
| Datenhaltung | **Git-Versionierte JSON/GeoJSON in `data/`** | SQLite/PostGIS | Reviewbarkeit der Kuratierung per PR ist bei historischen Daten Gold wert; DB erst bei >100 MB |

### 4.3 Architektur

```
  QUELLEN (roh)                      PIPELINE (node, Typen)             APP (statisch)
  ─────────────                      ───────────────────────            ──────────────
  historical-basemaps  ─┐            ingest/basemaps.ts                  /data/snapshots/-3000.geojson
  cliopatria           ─┼─→ normalisieren ─→ ID-Mapping ─→              /data/snapshots/-2000.geojson
  whenatlas entities   ─┤   (Feldnamen→    (stabile IDs)  Konfidenz    /data/evidence.geojson
  glottolog            ─┤    Year + Zone)   annotieren                  /data/corridors.geojson
  ohm (overpass)       ─┘                    │                           /data/tours/*.json
                                             ▼                           ┌──────────────┐
                                       data-quality.mjs ──→ Report       │ SvelteKit    │
                                       (Lücken, Überlappungen,           │  ├ TimeEngine│
                                        Geometrie-Fehler)                │  ├ LayerStore│
                                             │                           │  └ MapLibre  │→ Web Worker:
                                             ▼                           └──────────────┘   rbush-Index
                                        /data/*.geojson (kompakt,
                                        regionensplits, <=1.5 MB)                            IndexedDB-Cache
```

Kein Backend im MVP. Ein Backend (PostGIS + `martin`-Tileserver) kommt erst, wenn (a) >150 Snapshots, (b) Nutzdaten/Kommentare, oder (c) Server-seitige Punkt-in-Zeit-Abfragen nötig sind.

### 4.4 Repo-Struktur (Monorepo)

```
chronosphere/
├─ apps/
│  ├─ migration/          # Modul 1: 300 ka → heute
│  └─ atlas/              # Modul 2: 3400 v. Chr. → heute
├─ packages/
│  ├─ core/               # Year-Typen, Zeit-Engine, Konfidenz, Tour-Schema
│  ├─ map/                # MapLibre-Wrapper, Layer-Fabrik, Globe⇄Mercator
│  └─ ui/                 # Slider, Ebenen-Panel, Detail-Panel, Quellenfuß
├─ data/
│  ├─ raw/                # Quell-Downloads (nicht versioniert, nur manifest.json)
│  ├─ snapshots/          # -300000.geojson … 2026.geojson
│  ├─ corridors/  evidence/  tours/  licenses/
│  └─ id-map.json         # Quell-Features ↔ stabile IDs
├─ scripts/
│  ├─ ingest/  ├─ validate/  └─ build/
└─ static/                # Tiles/Basemap-Stil, Worker, Fonts
```

### 4.5 Die Zeit-Engine (Herzstück, `packages/core`)

**Problem:** Linear über −300000…2026 würden 96 % der Sliderbreite auf die Altsteinzeit fallen und die ganze Neuzeit in 4 %. Eine lineare Achse ist für dieses Projekt fachlich falsch.

**Lösung:** Ein *Monotone-Spline über Ankerjahren*, pro Story/Epoche konfigurierbar — der Nutzer sieht eine gleichmäßige Skala, intern bleibt das echte Jahr erhalten.

```ts
// packages/core/src/timescale.ts
import { scaleLinear } from 'd3-scale';

export type Anchor = [year: number, pos: number];   // pos ∈ [0,1]

/** Preset "deep time": Altsteinzeit breit, Neuzeit komprimiert. */
export const SCALE_MIGRATION: Anchor[] = [
  [-300000, 0.00], [-200000, 0.08], [-100000, 0.18], [-70000, 0.26],
  [-50000, 0.34],  [-30000, 0.42],  [-20000, 0.50], [-12000, 0.58],
  [ -8000,  0.66], [ -5000,  0.73], [-3000,  0.79], [-1000,  0.84],
  [    0,   0.88], [  1000,  0.93], [  1500,  0.96], [  1900,  0.99],
  [ 2026,   1.00],
];

/** d3 scaleLinear ist ab v5 polylinear: gleich lange domain-/range-Arrays werden
 *  stückweise linear interpoliert — genau das, was wir für Anker-Jahre brauchen. */
export const createTimescale = (anchors: Anchor[]) => {
  const pos = scaleLinear<number>()
    .domain(anchors.map((a) => a[0])).range(anchors.map((a) => a[1])).clamp(true);
  const year = scaleLinear<number>()
    .domain(anchors.map((a) => a[1])).range(anchors.map((a) => a[0])).clamp(true);
  return { posOfYear: (y: number) => pos(y), yearOfPos: (p: number) => Math.round(year(p)) };
};

/** "65.000 v. Chr." / "500 v. Chr." / "8 ka" — nur Anzeige, nie Rechenbasis. */
export function formatYear(y: number, lang: 'de' | 'en' = 'de', ka = false): string {
  if (ka && Math.abs(y) >= 1000) return `${(Math.abs(y) / 1000).toFixed(0)} ka`;
  const n = Math.abs(y).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US');
  return y < 0 ? `${n} v. Chr.` : `${n} n. Chr.`;
}
```

Dazu drei Regeln, die später jede Bugliste verkürzen:

1. **Slider-Position ≠ Jahr.** Der Slider hält `pos`, die Engine hält `year`, die UI zeigt `formatYear(year)`. Niemals das gerundete Anzeigejahr zurückspielen.
2. **Spielgeschwindigkeit ist jahre-pro-Sekunde, nicht Pixel-pro-Sekunde** — und wird pro Epoche automatisch angehoben (`yearsPerSecond = |dpos/dt| · dy/dpos`).
3. **Snapshots sind diskret, Interpolation nur visuell.** Zwischen 500 v. Chr. und 200 v. Chr. *erfinden* wir keine Grenzen; wir blenden (4.6) und sagen in der Legende, welcher Snapshot gerade dominiert.

### 4.6 Snapshot-Rendering: Cross-Fade statt Geister-Interpolation

Zwei Quellen, zwei Layer, Opacity nach Zeitdistanz — das ist der gesamte Trick und bleibt performant:

```ts
// packages/map/src/snapshots.ts
let prev = -Infinity, next = -Infinity;

export async function ensureLoaded(year: number) {          // nur 2 Snapshots im Netz
  const [a, b] = neighbours(SNAPSHOT_YEARS, year);
  if (a !== prev) await setData('snap-a', await loadSnapshot(a)), (prev = a);
  if (b !== next) await setData('snap-b', await loadSnapshot(b)), (next = b);
  const t = b === a ? 0 : (year - a) / (b - a);             // 0..1 Blendfaktor
  map.setPaintProperty('fill-a', 'fill-opacity', 0.45 * (1 - t));
  map.setPaintProperty('fill-b', 'fill-opacity', 0.45 * t);
  map.setPaintProperty('line-a', 'line-opacity', 1 - t);
  map.setPaintProperty('line-b', 'line-opacity', t);
}
```

```ts
// Konfidenz als Paint-Ausdruck (F4) — Form + Deckkraft, nicht nur Farbe
const polygonLayers = ['A', 'B', 'C', 'D'].map((c) => ({
  id: `fill-${c}`, type: 'fill', source: 'snapshots', filter: ['==', ['get', 'confidence'], c],
  paint: {
    'fill-color': ['get', 'color'],
    'fill-opacity': { A: 0.75, B: 0.55, C: 0.35, D: 0.18 }[c],
    'fill-pattern': c === 'C' ? 'hatch' : undefined,          // Muster statt Vollton
  },
}));
const lineLayers = ['A', 'B', 'C', 'D'].map((c) => ({
  id: `border-${c}`, type: 'line', source: 'snapshots', filter: ['==', ['get', 'confidence'], c],
  paint: { 'line-width': c === 'A' ? 1.4 : 0.9, 'line-opacity': c === 'D' ? 0.5 : 0.9,
           'line-dasharray': { A: [1], B: [1], C: [2, 1.5], D: [0.5, 1.5] }[c] },
}));
```

Für *weiche* Siedlungsgrenzen (`boundaryType: 'gradated'`) zusätzlich ein `fill-extrusion`-freier Ansatz: `line-blur` + mehrmalige, geringfügig geskalte Konturen, oder turf-gepufferte Zonen mit absteigender Opacity — sichtbar "unscharf", ohne dass eine falsche Präzision vorgetäuscht wird.

### 4.7 Migrationskorridore animieren (F3)

```ts
{ id: 'corridor', type: 'line', source: 'corridors',
  paint: {
    'line-color': ['get', 'color'],
    'line-width':   ['interpolate', ['linear'], ['zoom'], 0, 1.2, 6, 5],
    'line-opacity': ['case', ['==', ['get', 'confidence'], 'C'], 0.45, 0.85],
    'line-dasharray': ['case', ['==', ['get', 'confidence'], 'C'],
                       ['literal', [2, 1.5]], ['literal', [1, 0]]],
    'line-cap': 'round',
  } }

// "wachsender Korridor": pro Frame trim-offset von 0 → 1
let t0 = performance.now();
function animate(ts: number) {
  const p = Math.min(1, (ts - t0) / (durationMs * speed));
  map.setPaintProperty('corridor', 'line-trim-offset', [0, p]);  // seit v5, v6 verfügbar
  if (p < 1 && playing) requestAnimationFrame(animate);
}
```

Fallback, falls eine MapLibre-Version `line-trim-offset` an der eigenen Layerkombination nicht unterstützt: Korridor als `line-gradient` mit animierter `line-offset`-Expression, oder ein `CustomLayerInterface` mit WebGL-Partikeln (10–20k Punkte) für die "Population, die sich ausbreitet" — das ist der Hingucker, aber bewusst Phase 3.

### 4.8 Paläo-Küstenlinien berechnen statt zeichnen (F7)

Der Meeresspiegel der Eiszeit lag ~120 m tiefer; Sunda, Sahul, Beringia und Doggerland waren trocken. Diese Küsten **muss man nicht digitalisieren** — sie sind eine Funktion eines Höhenmodells:

```ts
// scripts/ingest/paleo-coast.ts  –  geotiff + d3-contour, kein GDAL nötig
import { fromFile } from 'geotiff';
import { contours } from 'd3-contour';

/** Landmasse bei Meeresspiegel msl (negativ = tiefer): Kontur aus dem Höhenmodell. */
export async function coastline(path: string, msl: number) {
  const tiff = await fromFile(path);
  const img = await tiff.getImage();
  const [originX, originY] = img.getOrigin();               // Grad, obere linke Ecke
  const [pixelX, pixelY] = img.getResolution();             // Grad pro Pixel (pixelY < 0)
  const [band] = await img.readRasters();                   // Int16Array / Float32Array
  const values = Float64Array.from(band as ArrayLike<number>, (v) =>
    Number.isFinite(v) && (v as number) > -32768 && (v as number) < 32767 ? (v as number) : NaN);

  // d3.contours() arbeitet im Rasterkoordinatensystem und liefert GeoJSON-Polygone:
  const features = contours()
    .size([img.getWidth(), img.getHeight()])
    .smooth(true)
    .thresholds([msl])(values);

  // zurück in Grad transformieren (affin, Nord-Süd invertiert)
  return features.map((f) => ({ ...f, geometry: toLonLat(f.geometry, originX, originY, pixelX, pixelY) }));
}
```

Arbeitswerte: **−125 m** (~125 ka), **−110 m** (~45 ka), **−120 m** (LGM, 26,5–19,5 ka), **−60 m** (~9 ka), **−20 m** (~7 ka), **0 m** (heute). Danach: `turf.polygonize`-ähnliche Union mit der heutigen Landmasse, Glättung (`turf.simplify`, 3–5 km Toleranz) und Speichern als `data/paleo/{msl}.geojson`. Bei 30 arc-second-DEM (ETOPO1/GEBCO) bleibt das im Bereich von Minuten Rechenzeit pro Level.

> **Ehrlichkeit nicht vergessen:** Eine Kontur bei −120 m ist *nicht* die eiszeitliche Küste — isostatische Hebung, Eisschilde und Sedimentation fehlen. Deshalb Konfidenz **C** für Paläoküsten-Layer plus Standardtext: „berechnet aus einem Höhenmodell bei angenommener Meeresspiegelposition, nicht rekonstruierte historische Küstenlinie."

### 4.9 Point-in-Time-Abfrage und Klick (F5/F10)

Kein Backend, aber schnell: Zur Build-Zeit entsteht pro Snapshot ein R-tree-File; im Worker wird geladen, was der Viewport braucht.

```ts
// Worker: rbush-Index über BBox, Antwort = Feature-IDs
const candidates = tree.search({ minX: lon, minY: lat, maxX: lon, maxY: lat });
const hits = candidates.filter((id) => pointInPolygon([lon, lat], geom[id]));  // exakter Test
// + zeitlicher Filter, weil 'roman-empire' 100 n. Chr. existiert, 400 n. Chr. geteilt ist
return hits.filter((id) => containsYear(features[id].time, year));
```

Ereignis: `map.on('click', 'fill-A', …)` für die sichtbare Fläche, der Worker für „was *noch* hier war" (Oberhoheit, Tribut, Vorgänger). Beides kombiniert ergibt den Anspruchs-Claim: **„Wer herrschte am 1. Januar 1450 über München?" — ohne Server.**

### 4.10 Performance-Budgets

| Metrik | Ziel | Hebel |
|---|---|---|
| LCP | < 2,5 s | App zuerst, Basemap-Raster lazy, 1. Snapshot preload |
| JS-Initial | < 300 KB gzip | MapLibre dynamisch importieren, Worker-Chunk |
| Snapshot-Laden | < 150 ms (Cache-Warm) | brotli, Regionensplits, max. 2 Snapshots resident |
| Slider-Frame | ≥ 50 fps | **nur** `setPaintProperty`, kein `setData` beim Drag; Data-Wechsel erst beim Nachbarnwechsel |
| Daten gesamt | < 120 MB | Generalisierung 2–4 km (Weltmaßstab), 15 km (Regionalmaßstab) |
| Mobile | spielbar | Zoom-Stufen schalten Layer ab (`minzoom`), Partikel aus |

Konkrete Regel, die über Erfolg entscheidet: **während des Spielens niemals Geometrien neu setzen.** `setData` kostet Layout/Reupload; Opacity-Änderungen sind fast gratis. Deshalb nur die zwei Anker-Snapshots halten und blenden.

### 4.11 i18n, Barrierefreiheit, Betrieb

- **i18n:** de/en mit Schema-eigenen Feldern (`label.de`/`label.en`), `historical-basemaps` liefert `NAME_[lang]`; Sprachumschaltung ohne Reload.
- **A11y:** Slider als `role="slider"` mit `aria-valuetext="65.000 v. Chr."`, Tastatur ←/→ (Jahr), ⇧←/→ (Epoche), Leertaste (play), `prefers-reduced-motion` → Korridor-Animation durch Standbilder, Kontrast ≥ 4,5:1, **Legende auch als Textliste** (Konfidenz ist nie *nur* Farbe).
- **Betrieb:** Static-Adapter → Cloudflare Pages/Netlify; `Cache-Control: immutable` auf `/data/*` mit Content-Hash im Pfad; Sitemap je Tour für SEO („römisches reich 117 n. chr" ist realer Suchtraffic); Fehler tracking via Sentry (kostenlos bis 5k).
- **Analytics:** datensparsam (Plausible/umami self-hosted) — Bildungsthema, keine Personenprofile.

### 4.12 Der verbindende Layer (Kapitel 4 aus `idee.md`)

Dein „eine Ebene, die alles verbindet" ist technisch ein **Orts-Zeit-Schlüssel**, nicht ein Feature:

```ts
const key = (lon: number, lat: number, year: number) => ({
  polity:     await querySnapshots(lon, lat, year),      // 4.9
  language:   glottologAt(lon, lat, year),               // family + Ausbreitungsmodell
  evidence:   evidenceNear(lon, lat, year, ±window),     // Fossil/Archäologie/DNA
  events:     whenatlasNear(lon, lat, year),             // CC BY 4.0, mit Quellen
  persons:    wikidataBornIn(lon, lat, year, ±40),       // CC0
});
```

Das ist der Punkt, an dem aus zwei Apps ein Atlas wird — und es braucht dafür **keine neue Datenbank**, nur einen Query-Adapter pro Quelle. Genau deshalb sollte `packages/core` den Layer-Zugriff ab Tag 1 als *Interface* definieren (`getLayer(name).at(year)`), auch wenn am Anfang nur zwei Implementierungen existieren.

---

## 5. Roadmap

Annahme: **eine Person, ~10–15 h/Woche.** Alle Aufwände sind Puffer-Schätzungen; der Datenanteil ist der dominante Kostenfaktor (4.1).

### M0 — Spike: „Funktioniert der Kern?" (1 Woche)

Ziel: die drei riskanten Annahmen in Code beweisen, ohne Design.

* [ ] SvelteKit + TS + Vite aufsetzen, `adapter-static`, MapLibre 6.22 im Globe-Modus
* [ ] `world_bc3000.geojson` + `world_1500.geojson` laden (789 KB / 1,15 MB) und **beide** als Quellen halten
* [ ] Slider mit `SCALE_MIGRATION` (4.5) → Cross-Fade flüssig (≥ 50 fps)
* [ ] Klick auf Fläche → `NAME`/`SUBJECTO`/`PARTOF` im Panel
* [ ] Konfidenz-Layer mit `line-dasharray` + gemusterter Füllung

**Done wenn:** ein 30-Sekunden-Screenrecord von −3000 → 1500 ruckelfrei läuft und die FPS-Zahl dokumentiert ist.

### M1 — MVP „Human Migration" (4–6 Wochen)

| Woche | Inhalt |
|---|---|
| 1–2 | Daten: 16 Korridore + 60 Fundorte + 18 Fossil-/aDNA-Belege aus 3.5 kuratieren, inkl. Quellen-JSON |
| 2–3 | Paläoküste aus ETOPO1/GEBCO für 5 Meeresspiegellevel (4.8), Sunda/Sahul/Beringia verifizieren |
| 3 | Zeit-Engine final (Presets pro Epoche), Play/Tempo, Deep-Link (F12) |
| 4 | „Beweislage"-Modus (F6) + Legende + Disclaimer-Texte (1.3) |
| 5 | Tour „Vom Rift Valley nach Neuseeland" (12 Schritte) als inhaltlicher Beweis |
| 6 | a11y, Mobile, i18n, Lighthouse ≥ 90, Deploy |

**Done wenn:** eine Person ohne Vorkenntnisse die Tour spielt und danach sagen kann, *warum* eine Route gestrichelt ist.

### M2 — „Historischer Atlas" (6–8 Wochen)

1. Lizenz- und Datencheck Cliopatria/WhenAtlas/OHM (blockierend, vor allem anderen).
2. `id-map.json` für 40 Kern-Politien über 60 Snapshots — die mühsamste, wertvollste Arbeit.
3. Herrschaftszonen-Modell (core/control/tributary/influence, 1.2) mit turf-Puffern.
4. Ebene „Sprachen/Kulturen" automatisch aus Glottolog ableiten (VDW über Sprachpunkte, geclippt auf Landmasse) — mit Kennzeichnung „abgeleitet, Konfidenz C".
5. Point-in-Time-Abfrage (F10) + Ereignis-Layer aus WhenAtlas.
6. Tour „Deutschland in 12 Karten" — inkl. 20. Jahrhundert (1.2).

### M3 — Verbindung & Ausbau (fortlaufend)

* Vergleichsansicht zwei Zeitpunkte (F9), Bevölkerungsschätzung als dritter Channel
* `getLayer(name).at(year)`-Adapter für Wikidata-Personen (F11), Biografie-Verlinkung
* Community-Kuratierung: erst wenn das Schema (3.3) stabil und validiert ist — sonst unmöglich

### Nie (bewusste Nicht-Ziele)

Vollständige Weltabdeckung jeder Epoche · eigene Grenz-Digitalisierung · Echtzeit-Kollaboration · Nutzerkonten im MVP · KI-generierte Grenzen.

---

## 6. Risiken

| Risiko | W | F | Gegenmaßnahme |
|---|---|---|---|
| Konfidenz-Kuratierung unterschätzt (4.1 zeigt: die Grenzdatensätze liefern keine) | **hoch** | mittel | Feld `confidence` ab Tag 1 Pflicht; Validierung bricht Build ohne Quellenbezug; Start mit 40 statt 400 Objekten; Atlas-Pi-Werte nur als Ausgangspunkt |
| Lizenzfalle Cliopatria/OHM | mittel | **hoch** | Registry in `data/licenses/` + `npm run validate` in CI; offener Punkt bleibt der Cliopatria-Datensatzdownload und die Atlas-Pi-Provenienz |
| GPL-3.0-Datensatz + eigene App-Code-Lizenz | mittel | niedrig | Daten und Code trennen (eigene Verzeichnisse, keine Derivate im Quelltext veröffentlichen), Repo-Lizenz bewusst wählen (z. B. MIT für Code, CC BY für Daten) |
| „Karte = Wahrheit"-Wahrnehmung bei antiken Reichen | **hoch** | mittel | Zonendarstellung statt Linien (1.2), Standardeinblendung „Grenzen sind wissenschaftliche Näherungen", Quellen pro Objekt |
| Performance beim Sliden über 300 ka | mittel | mittel | Budgets 4.10; zwei Quellen; keine `setData`-Aufrufe in Frames |
| Scope-Fraß (beide Module gleichzeitig) | **hoch** | **hoch** | M0/M1 nur Migration; Atlas-Code bleibt unangetastet, bis `packages/core` zweimal beweist, dass er trägt |
| Halbwertzeit der Daten (Forschung änderte 2024/25 mehrere Datierungen) | mittel | niedrig | `evidence.json` mit `retrievedAt` + Publikationsjahr, „Stand: …" im UI, Versionspfad `/data/v1/` |
| Motivation/Redaktion: Touren sind Textarbeit | mittel | mittel | 1 Tour pro Release, nicht 10; Text in Markdown-Nähe im Tour-Schema halten |

---

## 7. Offene Entscheidungen (deine Antwort nötig)

1. **Publikum & Zweck:** Bildungsangebot mit redaktionellem Anspruch — oder Dataset-Viewer zum Selbstausprobieren? Entscheidet, ob wir kuratieren oder nur anzeigen.
2. **Kommerz:** privat/educational oder mit Monetarisierung? Bei Letzterem sind NC-lizenzierte Quellen tabu, und die Cliopatria-Lizenz muss vorher geklärt sein.
3. **Sprache zuerst:** Deutsch first (Content-Arbeit günstiger) oder Englisch first (größere Reichweite, mehr Konkurrenz)?
4. **Modul-Reihenfolge:** meine Empfehlung M0/M1 Migration (datenarm, visuell stark, Technik-Beweis). Wenn dich der Atlas mehr zieht, ist die Architektur trotzdem identisch — nur die `confidence`- und Quellenarbeit früher.
5. **Detailtiefe Deutschland:** nur Generalatlanten (schnell, grob) oder OHM-Digitalisierung für Kleinstterritorien (hochwertig, teuer)?

---

## 8. Nächste Schritte

### Wenn du nur eine Sache heute machst

Der M0-Spike beweist oder verwirft das Konzept in einem Abend — mit Daten, die bereits verifiziert sind:

```bash
cd /home/elmo/workspace/history-maps
npm create svelte@latest chronosphere          # TS, ESLint, "SvelteKit app"
cd chronosphere && npx svelte-add@latest adapter-static
npm i maplibre-gl@6.22.0 @turf/turf d3-scale d3-contour geotiff rbush
npm i -D vitest playwright typescript
mkdir -p data/raw data/snapshots && cd data/raw
curl -LO https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_bc3000.geojson
curl -LO https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_1500.geojson
```

Dann exakt die vier Dinge aus 4.5/4.6 testen: **zwei Quellen, ein Slider, Cross-Fade, Klick-Panel.**

### Die drei Faktenchecks, die ich nicht selbst schließen konnte

| Prüfen | Wo | Warum kritisch |
|---|---|---|
| Cliopatria-Lizenz **der Datensatz-Dateien** und Download-Speicher | OSF-Projekt / Preprint `10.31235/osf.io/24wd6` | Artikel ist CC BY 4.0 (Crossref) ✅, aber die Form der Datenverteilung und damit unsere Weitergabepflichten sind noch nicht geklärt |
| Zahlenangaben in `idee.md` (1.600 Polities, 3400 v. Chr.–2024) | Originalpublikation | zitierte Annahme aus dem Prompt-Dokument, nicht verifiziert |
| aktuelle Datierungen (Madjedbebe, White Sands, Beringia) | Reviews 2024–2026 | Seed-Inhalte aus 3.5 müssen zitierfähig sein |

### Prioritäten in einem Satz

> **Erst die Zeit-Engine und ein einziger Datensatz, dann die Beweislage-Ebene, dann das zweite Modul** — nicht umgekehrt.

---

## 9. Anhang: was in diesem Dokument verifiziert ist

| Aussage | Status |
|---|---|
| `maplibre-gl` aktuell **6.22.0**, Lizenz **BSD-3-Clause**, Globe + `GlobeControl` + Custom Layers | ✅ npm-Registry + Doku abgerufen |
| `historical-basemaps`: **GPL-3.0**, GeoJSON EPSG:4326/CRS84, Snapshots `world_bc123000` … `world_2012`, `places.geojson` | ✅ Repo + Rohdatei gemessen |
| Properties `NAME`, `ABBREVN`, `SUBJECTO`, `PARTOF`, `BORDERPRECISION`, `type`, `weblnks` | ✅ ausgelesen |
| `BORDERPRECISION` ≈ durchgehend 1 → keine Konfidenzinformation | ✅ gezählt (138/138 bzw. 228/230) |
| Snapshot-Größen 789 KB / 1,15 MB; 138 / 230 Features; alles `MultiPolygon` | ✅ gemessen |
| Glottolog **5.4**, **CC BY 4.0**, Daten im Git-Repo `glottolog/glottolog` | ✅ Website |
| WhenAtlas **CC BY 4.0**, 2.072 Entities / 6.468 Relationen, `entities.geojson` mit `start`/`end`/`precision`/`sources[]`, negative Jahre für BCE | ✅ Dataset-Seite |
| Cliopatria **CC BY 4.0** | ✅ Artikel-Lizenz über Crossref belegt (`10.1038/s41597-025-04516-9`, *Scientific Data* 2025); ⚠️ Lizenz der Dateien am Download-Speicher offen |
| OpenHistoricalMap **CC0** | ✅ Org-Profil: „dedicated to the public domain" |
| Atlas Pi **Apache-2.0**, Konfidenz je Datensatz | ✅ live getestet (`/v1/snapshot/1250`: 299 Entities, `confidence_score` 0,4–0,95, status 206/81/12); ⚠️ Datenherkunft offen |
| CLI-Umgebung: Node 22.22.1, npm 9.2.0, Python 3.14.4, **kein** GDAL/tippecanoe/Docker | ✅ geprüft → begründet die npm-only-Pipeline |
| Paläo-Küsten per Kontur, HRR-Territorienzahl, aDNA-/Datierungsangaben | ⚠️ Fachwissen, mit Konfidenz markiert, vor Veröffentlichung belegen |

### Quellen

· [aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps) (GPL-3.0) ·
[WhenAtlas-Datensatz](https://whenatlas.com/dataset) (CC BY 4.0) ·
[Glottolog 5.4](https://glottolog.org) (CC BY 4.0) ·
[MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/) (BSD-3) ·
[Genes Media: Sapiens-Migrationen](https://www.genes.media/sapiens/en/migrations/) (Design-Referenz, kein Datensatz) ·
Cliopatria – Bennett, J. S., Mutch, E. et al., *Scientific Data* 12 (2025), doi:10.1038/s41597-025-04516-9 (**Artikel CC BY 4.0 über Crossref belegt; Datensatzdownload zu prüfen**) ·
[Atlas Pi](https://atlaspi.it) (Apache-2.0, Konfidenz je Datensatz) ·
GBIF Occurrence API · OpenHistoricalMap (CC0) · Wikidata SPARQL









