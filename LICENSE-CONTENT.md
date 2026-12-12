# Lizenz für Inhalte

Die Inhalte von History Maps stehen unter der
**Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-SA 4.0)**.

- Kurzfassung: https://creativecommons.org/licenses/by-sa/4.0/deed.de
- Rechtsverbindlicher Lizenztext: https://creativecommons.org/licenses/by-sa/4.0/legalcode.de

## Was unter diese Lizenz fällt

- `README.md` und `konzept.md`
- alle eigenen Kuratierungsdaten in `data/` **mit Ausnahme von `data/raw/` und der in `data/licenses/` als Fremdmaterial markierten Dateien**
- Texte, Tourenskripte und Bildunterschriften in `data/tours/`

Der Programmcode (`scripts/`, `src/`, `packages/`, `apps/` und Konfigurationsdateien) steht unter der MIT-Lizenz, siehe [LICENSE](LICENSE).

## Ausnahmen: Daten Dritter (der kritische Teil)

Geometrien, Zeitschnitte und Fundorte sind **kein eigenes Werk** und fallen nicht unter die obige Lizenz. Für sie gilt die Lizenz des jeweiligen Datensatzes, erfasst in [`data/licenses/`](data/licenses/) – eine JSON-Datei pro Datensatz mit Lizenz, Verifikationsstand und Einschränkung.

| Datensatz | Lizenz | Commercial Use |
|---|---|---|
| `historical-basemaps` | GPL-3.0 | ja, mit Bedingungen (siehe Datei) |
| `cliopatria` | CC BY 4.0 | ja |
| `whenatlas` | CC BY 4.0 | ja |
| `openhistoricalmap` | CC0 | ja |
| `glottolog` | CC BY 4.0 | ja |
| `wikidata` | CC0 | ja |
| `gbif` | je Datensatz (CC0/CC BY) | ja, datensatzgenau |
| `gebco-etopo` | frei mit Anerkennung | ja, mit Bedingungen |

Die verbindliche Fassung steht in den JSON-Dateien, nicht in dieser Tabelle.

### Warum das nicht nur Formalie ist

- **Abgeleitete Geometrien erben die Lizenz des Ursprungs.** Wer ein Polygon aus `historical-basemaps` nachzeichnet und verändert, erzeugt eine Bearbeitung – keine freie Neuschöpfung.
- **`data/raw/` bleibt außerhalb des Repos.** Quell-Downloads werden über `scripts/ingest/` reproduzierbar geholt und unter `data/raw/manifest.json` nur referenziert (siehe `.gitignore`).
- **CC-NC- und CC-ND-Material ist ausgeschlossen**, sobald die App öffentlich läuft. `scripts/validate.mjs` bricht den Build, wenn ein Eintrag `nonCommercialOnly: true` oder `noDerivatives: true` trägt, ohne dass `usage: "private-research"` gesetzt ist.
- **GPL-Daten und MIT-Code werden getrennt gehalten**, damit aus der Karten-App keine Copyleft-Pflicht für den eigenen Quelltext entsteht (Begründung: `konzept.md` § 6, Risiko 3).

## Namensnennung

Bei Weiterverwendung bitte so angeben:

> History Maps (https://github.com/elmohuppi-stack/history-maps), CC BY-SA 4.0. Kartendaten Dritter gemäß [`data/licenses/ATTRIBUTION.md`](data/licenses/ATTRIBUTION.md).

Die automatisch erzeugte Fassung für Kartenfußzeile und Impressum liegt in `data/licenses/ATTRIBUTION.md`; sie wird aus den JSON-Datensätzen generiert (`npm run attribution`) und darf nicht von Hand editiert werden.
