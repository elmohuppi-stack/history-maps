# Namensnennung der Kartendaten

> Automatisch erzeugt aus `data/licenses/*.json` mit `npm run attribution`.
> Nicht von Hand bearbeiten – Änderungen gehen beim nächsten Lauf verloren.

Diese Datei liefert zwei Dinge: die kurze Quellenzeile für den Kartenfuß und das
vollständige Verzeichnis für die „Über“-Seite.

## Kurzform für die Kartenfußzeile

- Politische Gebilde: Cliopatria (Bennett, Mutch, Turchin et al., 2025), CC BY 4.0
- Sprachräume: Glottolog 5.4 (Hammarström, Forkel, Haspelmath & Bank), CC BY 4.0
- Kartengrenzen: Antonin Ourednik, Historical Basemaps (GPL-3.0)
- Historische Geometrien: OpenHistoricalMap.org (CC0)
- Ereignisse und Entitäten: WhenAtlas (whenatlas.com), CC BY 4.0
- Personen und Herrscher: Wikidata (CC0)

## Vollständige Angabe (Impressum / Über)

- [Cliopatria – A geospatial database of world-wide political entities from 3400 BCE to 2024 CE](https://doi.org/10.1038/s41597-025-04516-9) — CC-BY-4.0, doi:10.1038/s41597-025-04516-9 · [Lizenztext](https://creativecommons.org/licenses/by/4.0)
- [Glottolog 5.4 – Katalog der Sprachen und Sprachfamilien](https://glottolog.org) — CC-BY-4.0, doi:10.5281/zenodo.596479 · [Lizenztext](https://creativecommons.org/licenses/by/4.0/)
- [Historical basemaps – world country and cultural-region boundaries](https://github.com/aourednik/historical-basemaps) — GPL-3.0-or-later · [Lizenztext](https://www.gnu.org/licenses/gpl-3.0.html)
- [OpenHistoricalMap](https://www.openhistoricalmap.org) — CC0-1.0 · [Lizenztext](https://creativecommons.org/publicdomain/zero/1.0/)
- [WhenAtlas – offener Datensatz historischer Entitäten](https://whenatlas.com/dataset) — CC-BY-4.0 · [Lizenztext](https://creativecommons.org/licenses/by/4.0/deed.de)
- [Wikidata](https://www.wikidata.org) — CC0-1.0 · [Lizenztext](https://creativecommons.org/publicdomain/zero/1.0/)

## Nicht in der öffentlichen App verwendet

- **atlas-pi** (Apache-2.0, usage: private-research) — Wichtigster Fund bei der Quellenrecherche: als einziger geprüfter Datensatz trägt jedes Objekt ein Feld confidence_score (beobachtet 0,4–0,95) und einen status confirmed | uncertain | disputed (1250: 206/81/12) sowie sources[] mit Zitaten.
- **gbif** (varies, usage: private-research) — licenseSpdx = varies, weil jede occurrence ein eigenes rights-Feld trägt.
- **gebco-etopo** (varies, usage: private-research) — Die konkreten Lizenz- und Anerkennungsformulierungen wurden in dieser Sitzung nicht am Original geprüft (aufruf blockiert).

## Offene Lizenzprüfungen

Noch nicht am Original verifiziert und vor dem Release zu klären:

- **atlas-pi** — Wichtigster Fund bei der Quellenrecherche: als einziger geprüfter Datensatz trägt jedes Objekt ein Feld confidence_score (beobachtet 0,4–0,95) und einen status confirmed | uncertain | disputed (1250: 206/81/12) sowie sources[] mit Zitaten.
- **cliopatria** — CC BY 4.0 zwei Mal belegt: Crossref-Lizenzmetadaten des Artikels (creativecommons.org/licenses/by/4.0, content-version vor) und die WhenAtlas-Datenseite.
- **gbif** — licenseSpdx = varies, weil jede occurrence ein eigenes rights-Feld trägt.
- **gebco-etopo** — Die konkreten Lizenz- und Anerkennungsformulierungen wurden in dieser Sitzung nicht am Original geprüft (aufruf blockiert).
- **wikidata** — CC0 für die strukturierten Daten ist bei Wikimedia dokumentiert; in dieser Sitzung wurde die Aussage nicht am Original abgerufen (konzept.md § 3.1 stützt sich auf die allgemeine Dokumentationslage).

## Eigenanteile

Eigene Kuratierung (Touren, abgeleitete Sprachräume, Konfidenzstufen, Paläo-Küstenableitungen)
steht unter CC BY-SA 4.0, siehe [LICENSE-CONTENT.md](../../LICENSE-CONTENT.md). Fremdgeometrien
von dieser Lizenz auszunehmen ist die Aufgabe der Listen oben.
