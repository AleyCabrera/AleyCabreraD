import { readFileSync, readdirSync, existsSync } from "node:fs";

const DIR = "public/documents/certifications";
const DATA = "src/data/certifications.ts";
const ID_FORMAT = /^[A-Z0-9]+-\d{4}-\d{3}$/;

const src = readFileSync(DATA, "utf8");
const ids = [...src.matchAll(/credentialId:\s*["'`]([^"'`]+)["'`]/g)].map((m) => m[1]);
const files = existsSync(DIR) ? readdirSync(DIR) : [];

let problems = 0;
const fail = (msg) => {
  console.error("✗", msg);
  problems++;
};

// 1. IDs duplicados y formato
const seen = new Set();
for (const id of ids) {
  if (seen.has(id)) fail(`credentialId duplicado: ${id}`);
  seen.add(id);
  if (!ID_FORMAT.test(id)) fail(`formato inválido (esperado EMISOR-AAAA-NNN): ${id}`);
}

// 2. Extensión exacta ".pdf" (Linux distingue mayúsculas)
for (const f of files) {
  if (f.endsWith(".PDF") || f.endsWith(".Pdf")) fail(`extensión en mayúsculas: ${f}`);
}

// 3. Cada ID debe tener su archivo (nombre exacto)
const fileSet = new Set(files);
for (const id of seen) {
  if (!fileSet.has(`${id}.pdf`)) fail(`falta el archivo para ${id} → ${DIR}/${id}.pdf`);
}

// 4. Archivos huérfanos (sin entrada en los datos)
for (const f of files.filter((f) => f.endsWith(".pdf"))) {
  if (!seen.has(f.slice(0, -4))) fail(`PDF sin entrada en los datos: ${f}`);
}

console.log(`${ids.length} credenciales, ${files.length} archivos, ${problems} problemas`);
process.exit(problems ? 1 : 0);