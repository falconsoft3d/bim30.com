#!/usr/bin/env node
// Licencias profesionales de BIM30: claves firmadas con Ed25519.
//
// La clave privada vive fuera del repositorio, en ~/.config/bim30/license-ed25519.pem
// (o en la ruta de BIM30_LICENSE_KEY). Guarde una copia de seguridad: sin ella no se
// pueden emitir más licencias para la clave pública que llevan las apps publicadas.
//
//   node scripts/license.mjs init                      crea el par de claves (una sola vez)
//   node scripts/license.mjs public                    muestra la clave pública (hex)
//   node scripts/license.mjs issue --holder "Ana Pérez" --company "Obras Pérez S.L." \
//        [--seats 1] [--expires 2027-12-31] [--id BIM30-0001]
//   node scripts/license.mjs check <clave>             comprueba una clave y muestra sus datos
//   node scripts/license.mjs json [licencias/licencias.json]
//        firma todas las licencias de un JSON (npm run licencias): a cada una sin «clave» le
//        pone su número, la fecha de emisión y la clave; las que ya tienen clave no se tocan
//        (solo se comprueban). El JSON lleva datos de clientes: no va a git (.gitignore).
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const KEY = process.env.BIM30_LICENSE_KEY || path.join(os.homedir(), ".config", "bim30", "license-ed25519.pem");

const b64url = (b) => Buffer.from(b).toString("base64url");
const die = (m) => { console.error(m); process.exit(1); };

function privateKey() {
  if (!fs.existsSync(KEY)) die(`No está la clave privada en ${KEY}. Créela con: node scripts/license.mjs init`);
  return crypto.createPrivateKey(fs.readFileSync(KEY));
}
function publicRaw(key) {
  return crypto.createPublicKey(key).export({ format: "der", type: "spki" }).subarray(-32);
}
function args(list) {
  const o = {};
  for (let i = 0; i < list.length; i++) {
    if (!list[i].startsWith("--")) continue;
    o[list[i].slice(2)] = list[i + 1];
    i++;
  }
  return o;
}
function clean(s, name) {
  s = String(s ?? "").trim();
  if (s.includes("|")) die(`${name} no puede llevar «|»`);
  return s;
}
// Para las pruebas: firma con una clave dada (PEM) en lugar de la de ~/.config.
export function issue(key, { id, holder, company = "", seats = 1, expires = "", issued }) {
  const data = ["BIM30-1", id, holder, company, String(seats), expires, issued].join("|");
  const sig = crypto.sign(null, Buffer.from(data, "utf8"), key);
  return `BIM30-${b64url(data)}.${b64url(sig)}`;
}

// Lee una clave y dice si la firma vale con la clave pública de «key».
export function verifyKey(pub, k) {
  const m = /^BIM30-([^.]+)\.(.+)$/.exec(String(k).replace(/\s+/g, ""));
  if (!m) return null;
  const data = Buffer.from(m[1], "base64url");
  const ok = crypto.verify(null, data, pub, Buffer.from(m[2], "base64url"));
  const [, id, holder, company, seats, expires, issued] = data.toString("utf8").split("|");
  return { ok, id, holder, company, seats: Number(seats), expires, issued };
}

// Las licencias de un JSON: una lista, o { "licencias": [...] }. Cada una:
//   titular (holder), empresa (company), puestos (seats), caduca (expires: AAAA-MM-DD o vacío),
//   id (opcional: si falta, BIM30-0001, BIM30-0002…) y lo que quiera guardar (email, notas, precio…).
// Escribe en el mismo archivo «id», «emitida» y «clave» (y deja una copia .bak del de antes).
function signJson(file) {
  if (!fs.existsSync(file)) die(`No existe ${file}. Copie licencias/licencias.example.json y rellénelo.`);
  const raw = fs.readFileSync(file, "utf8");
  let doc;
  try { doc = JSON.parse(raw); } catch (e) { die(`${file} no es un JSON válido: ${e.message}`); }
  const list = Array.isArray(doc) ? doc : doc.licencias ?? doc.licenses;
  if (!Array.isArray(list)) die(`${file}: hace falta una lista de licencias (o { "licencias": [...] })`);
  const key = privateKey();
  const pub = crypto.createPublicKey(key);
  const pick = (o, ...names) => names.map((n) => o[n]).find((v) => v !== undefined && v !== null);
  const nums = list.map((l) => /^BIM30-(\d+)$/.exec(l.id ?? "")).filter(Boolean).map((m) => Number(m[1]));
  let next = nums.length ? Math.max(...nums) + 1 : 1;
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set();
  let made = 0, kept = 0;
  const errors = [];
  list.forEach((l, i) => {
    const where = `licencia ${i + 1}${l.id ? ` (${l.id})` : ""}`;
    if (l.clave || l.key) {
      const v = verifyKey(pub, l.clave || l.key);
      if (!v || !v.ok) errors.push(`${where}: la clave guardada no es válida con esta clave privada`);
      else kept++;
      if (l.id) seen.add(l.id);
      return;
    }
    const holder = String(pick(l, "titular", "holder") ?? "").trim();
    const company = String(pick(l, "empresa", "company") ?? "").trim();
    const expires = String(pick(l, "caduca", "expires") ?? "").trim();
    const seats = Math.max(1, parseInt(pick(l, "puestos", "seats") ?? 1, 10) || 1);
    if (!holder) return errors.push(`${where}: falta «titular»`);
    if ([holder, company, l.id ?? ""].some((v) => String(v).includes("|"))) return errors.push(`${where}: los datos no pueden llevar «|»`);
    if (expires && !/^\d{4}-\d{2}-\d{2}$/.test(expires)) return errors.push(`${where}: «caduca» va como AAAA-MM-DD (o vacío: sin caducidad)`);
    if (!l.id) l.id = `BIM30-${String(next++).padStart(4, "0")}`;
    if (seen.has(l.id)) return errors.push(`${where}: el número ${l.id} está repetido`);
    seen.add(l.id);
    l.emitida = today;
    l.clave = issue(key, { id: l.id, holder, company, seats, expires, issued: today });
    made++;
  });
  if (made) {
    fs.writeFileSync(file + ".bak", raw, { mode: 0o600 });
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n", { mode: 0o600 });
  }
  console.log(`${file}: ${made} nuevas, ${kept} ya firmadas${errors.length ? `, ${errors.length} con errores` : ""}`);
  for (const l of list) if (l.clave) console.log(`  ${l.id}  ${pick(l, "titular", "holder")}${pick(l, "empresa", "company") ? " · " + pick(l, "empresa", "company") : ""}  ${pick(l, "caduca", "expires") || "sin caducidad"}`);
  for (const e of errors) console.error(`  ERROR ${e}`);
  if (errors.length) process.exit(1);
}

const main = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
const [cmd, ...rest] = main ? process.argv.slice(2) : ["--"];
if (!main) {
  // importado desde otro script: solo issue()
} else if (cmd === "init") {
  if (fs.existsSync(KEY)) die(`Ya existe ${KEY}: no la sobrescribo (las licencias emitidas dependen de ella).`);
  const { privateKey: k } = crypto.generateKeyPairSync("ed25519");
  fs.mkdirSync(path.dirname(KEY), { recursive: true, mode: 0o700 });
  fs.writeFileSync(KEY, k.export({ format: "pem", type: "pkcs8" }), { mode: 0o600 });
  console.log(`Clave privada: ${KEY} (haga una copia de seguridad)`);
  console.log(`Clave pública: ${publicRaw(k).toString("hex")}`);
} else if (cmd === "public") {
  console.log(publicRaw(privateKey()).toString("hex"));
} else if (cmd === "issue") {
  const a = args(rest);
  const holder = clean(a.holder, "--holder");
  if (!holder) die("Falta --holder (el titular de la licencia)");
  const expires = clean(a.expires, "--expires");
  if (expires && !/^\d{4}-\d{2}-\d{2}$/.test(expires)) die("--expires va como AAAA-MM-DD");
  const seats = Math.max(1, parseInt(a.seats ?? "1", 10) || 1);
  const id = clean(a.id, "--id") || `BIM30-${Date.now().toString(36).toUpperCase()}`;
  const issued = new Date().toISOString().slice(0, 10);
  const key = issue(privateKey(), { id, holder, company: clean(a.company, "--company"), seats, expires, issued });
  console.log(key);
} else if (cmd === "json") {
  signJson(rest[0] || "licencias/licencias.json");
} else if (cmd === "check") {
  const v = verifyKey(crypto.createPublicKey(privateKey()), rest.join(""));
  if (!v) die("No es una clave de BIM30");
  console.log(v.ok ? "Firma válida" : "FIRMA NO VÁLIDA");
  console.log({ ...v, expires: v.expires || "sin caducidad" });
  process.exit(v.ok ? 0 : 1);
} else {
  console.log("Uso: node scripts/license.mjs init | public | issue --holder … [--company …] [--seats N] [--expires AAAA-MM-DD] | check <clave> | json [licencias/licencias.json]");
}
