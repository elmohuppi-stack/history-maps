#!/usr/bin/env node
// Prüft die Datensatz-Register in data/licenses/ gegen das JSON-Schema und auf
// Nutzungsregeln, die ein Schema nicht ausdrücken kann (kommerzielle Nutzung,
// Verifikationsstand, Aktualität von ATTRIBUTION.md).
//
// Aufruf: npm run validate
// Exit-Code 1 bei Fehlern, 0 wenn nur Warnungen oder alles in Ordnung.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { buildAttribution, loadDatasets } from "./attribution.mjs";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const licenseDir = join(root, "data", "licenses");
const schemaFile = join(root, "schema", "dataset-license.schema.json");

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

// --- Schema ---
const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false, allowUnionTypes: true });
addFormats(ajv);
ajv.addSchema(JSON.parse(readFileSync(schemaFile, "utf8")), "dataset-license.schema.json");
const validate = ajv.getSchema("dataset-license.schema.json");

const entries = loadDatasets();
const ids = new Map();

for (const { file, doc } of entries) {
  if (!validate(doc)) {
    for (const e of validate.errors) {
      err(file, `${e.instancePath || "/"} ${e.message}${e.params?.allowedValues ? ` (${e.params.allowedValues.join(", ")})` : ""}`);
    }
    continue;
  }
  if (doc.id !== basename(file, ".json")) err(file, `id "${doc.id}" stimmt nicht mit dem Dateinamen überein`);
  if (ids.has(doc.id)) err(file, `id "${doc.id}" ist doppelt (zuerst in ${ids.get(doc.id)})`);
  ids.set(doc.id, file);

  // --- Nutzungsregeln ---
  const inApp = doc.usage === "app";

  if (inApp) {
    if (doc.commercialUse === "no" || doc.commercialUse === "unknown") {
      err(file, `usage "app" ist unvereinbar mit commercialUse "${doc.commercialUse}"`);
    }
    if (doc.nonCommercialOnly) err(file, "usage \"app\", aber Datensatz ist NC-lizenziert");
    if (doc.noDerivatives) err(file, "usage \"app\", aber Datensatz verbietet Bearbeitungen – Abgleiten von Polygonen wäre untersagt");
    if (doc.commercialUse === "conditional") warn(file, "kommerzielle Nutzung nur unter Bedingungen – Lizenztext vor Release bestätigen");
    if (!doc.verified) warn(file, "für die App vorgesehen, aber Lizenz noch nicht am Original verifiziert");
    if (!doc.layers?.length) err(file, "usage \"app\" ohne deklarierte Karten-Ebenen");
  }

  if (!doc.verified && doc.usage === "blocked") warn(file, "Datensatz ist gesperrt und nicht verifiziert – Eintrag kann entfernt werden");

  // --- Widersprüche in den Rechten ---
  if (/^CC-BY/.test(doc.licenseSpdx) && doc.attributionRequired === false) {
    err(file, `${doc.licenseSpdx} verlangt Namensnennung, attributionRequired ist aber false`);
  }
  if (doc.licenseSpdx === "CC0-1.0" && doc.attributionRequired === true) {
    warn(file, "CC0 verlangt keine Namensnennung – attributionRequired true ist freiwillig, aber zu begründen");
  }
  if (doc.copyleftData && inApp) {
    warn(file, "abgeleitete Geometrien tragen die Lizenz des Ursprungs – Derivate in data/ kennzeichnen");
  }
  if (doc.licenseSpdx === "varies" && inApp && !/pro |datensatz|je /i.test(doc.notes ?? "")) {
    warn(file, "Lizenz variiert pro Datensatz: Erfassung der Einzelrechte in data/evidence/ beschreiben");
  }
}

// --- ATTRIBUTION.md aktuell? ---
const target = join(licenseDir, "ATTRIBUTION.md");
if (!existsSync(target)) {
  err("data/licenses/ATTRIBUTION.md", "fehlt – mit npm run attribution erzeugen");
} else if (readFileSync(target, "utf8") !== buildAttribution(entries)) {
  err("data/licenses/ATTRIBUTION.md", "ist veraltet – npm run attribution ausführen");
}

// --- data/raw gehört nicht ins Repo ---
if (existsSync(join(root, "data", "raw"))) {
  const tracked = readdirSync(join(root, "data", "raw")).filter((f) => !["manifest.json", ".gitkeep"].includes(f));
  if (tracked.length) warn("data/raw/", `Rohtdaten im Arbeitsverzeichnis: ${tracked.slice(0, 3).join(", ")}${tracked.length > 3 ? " …" : ""}`);
}

// --- Ausgabe ---
const inApp = entries.filter((e) => e.doc.usage === "app").length;
const verified = entries.filter((e) => e.doc.verified).length;
console.log(`Geprüft: ${entries.length} Datensätze (${inApp} für die App vorgesehen, ${verified} am Original verifiziert)`);
for (const w of warnings) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(errors.length ? `\n${errors.length} Fehler, ${warnings.length} Warnungen` : `\nOK (${warnings.length} Warnungen)`);
process.exit(errors.length ? 1 : 0);
