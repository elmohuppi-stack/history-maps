# Datenlizenzen

Eine JSON-Datei pro Fremd-Datensatz. Sie ist die **einzige verbindliche Stelle** für die Frage, was mit welchen Kartendaten erlaubt ist – `LICENSE-CONTENT.md` und `konzept.md` verweisen hierher, enthalten aber keine Rechtsangaben.

Der Validator `scripts/validate.mjs` prüft diese Dateien gegen [`schema/dataset-license.schema.json`](../../schema/dataset-license.schema.json) und läuft in CI.

## Abgrenzung zu `data/sources.json`

| Ort | Inhalt |
|---|---|
| `data/licenses/` | **Fremde Datensätze**: Lizenz, kommerzielle Nutzbarkeit, Einschränkung, Attributionszeile |
| `data/sources.json` (geplant, Konzept § 3.4) | **Belege und Literatur**: Publikationen, die eine Aussage in der Karte begründen |

Beides ist getrennt, weil die Fragen verschieden sind: „Darf ich diese Geometrie verwenden?" vs. „Woher weiß ich, dass das Datum stimmt?".

## Fünf Regeln

1. **`verified` heißt: am Original geprüft.** Ein Sekundärzitat (auch wenn eine andere Website die Lizenz nennt) reicht nicht. Bis dahin `verified: false`, und die `verificationNote` sagt exakt, was belegt ist und was nicht. Aktuell sind 4 von 9 Einträgen verifiziert.
2. **NC und ND sind tabu für die öffentliche App.** `commercialUse: "no"`, `nonCommercialOnly` oder `noDerivatives` erlauben höchstens `usage: "private-research"`. Der Validator bricht den Build sonst ab – nicht als Gängelei, sondern weil dieser Fehler typischerweise erst nach dem Launch auffällt.
3. **Abgeleitete Geometrien erben die Frage, nicht die Antwort.** Aus Glottolog-Punkten abgeleitete Sprachräume sind ein eigenes Werk (unsere CC BY-SA-Lizenz), aber die Punkte selbst bleiben CC-BY-nennungspflichtig. Beide Ebenen in der Attribution führen.
4. **`varies` ist eine zulässige Antwort, wenn sie begründet ist.** Bei GBIF hängt die Lizenz am einzelnen Datensatz; dann muss die rights-Angabe pro Fund in `data/evidence/` überlebt, nicht nur in dieser Registry.
5. **Fremde Rohdaten bleiben außerhalb des Repos.** `data/raw/` ist in `.gitignore`; versioniert wird nur `manifest.json` mit Quell-URL, Stand und Prüfsumme.

## Neuen Datensatz aufnehmen

```bash
cp data/licenses/whenatlas.json data/licenses/neu.json   # Felder ersetzen
npm run attribution    # ATTRIBUTION.md neu erzeugen
npm run validate       # prüft Schema, Lizenzregeln und Aktualität
```

Die `id` muss dem Dateinamen ohne `.json` entsprechen – sonst meldet der Validator das als Fehler.

## Stand der Prüfung (2026-12-12)

| Datensatz | Lizenz | Kommerziell | Verifiziert |
|---|---|---|---|
| historical-basemaps | GPL-3.0-or-later | bedingt | ✅ Lizenztext gelesen |
| whenatlas | CC BY 4.0 | ja | ✅ Datenseite |
| glottolog | CC BY 4.0 | ja | ✅ Startseite |
| openhistoricalmap | CC0 | ja | ✅ Org-Profil |
| cliopatria | CC BY 4.0 | ja | ⚠️ nur Artikel-Metadaten, Daten-Download offen |
| atlas-pi | Apache-2.0 | ja | ⚠️ Anbieterangabe, Datenherkunft offen |
| wikidata | CC0 | ja | ⚠️ Dokumentation, nicht abgerufen |
| gbif | je Datensatz | bedingt | ⚠️ offen |
| gebco-etopo | varies | bedingt | ⚠️ offen, Seite blockierte |

Zwei Punkte, die bei der Recherche aufgefallen sind und die Planung verändern:

- **Atlas Pi liefert Konfidenzwerte je Datensatz** (`confidence_score`, `status`). `konzept.md` § 4.1 schloss das aus allen geprüften Quellen aus – die Aussage gilt weiter für `historical-basemaps` und Cliopatria, ist aber nicht mehr allgemein haltbar. Warum wir trotzdem eigene Konfidenz kuratieren: die Werte sind die Interpretation eines Dritten, und unsere Kategorie D („umstritten, weil zwei Publikationen widersprechen") bildet kein Datensatz ab.
- **OpenHistoricalMap definiert seine Zeitachse wie unser Entwurf** (`0,0` = 1 v. Chr., proleptisch gregorianisch), und das CC0-Plugin `@openhistoricalmap/maplibre-gl-dates` (npm, benötigt MapLibre ≥ 5.6) macht genau den Zeitfilter, den `konzept.md` § 4.5/4.6 selbst bauen wollte – als Stil-Filter auf `start_decdate`/`end_decdate`. Für OHM-Kacheln können wir es direkt verwenden.
