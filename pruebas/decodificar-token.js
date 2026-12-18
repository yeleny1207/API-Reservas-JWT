// Muestra las tres partes de un JWT y comprueba su firma HS256 paso a paso.
// Uso: node pruebas/decodificar-token.js <token>
require("dotenv").config({ quiet: true });
const crypto = require("crypto");

const token = process.argv[2];
if (!token || token.split(".").length !== 3) {
  console.error("Uso: node pruebas/decodificar-token.js <token>");
  process.exit(1);
}

const [header, payload, firma] = token.split(".");
const leer = (parte) =>
  JSON.parse(Buffer.from(parte, "base64url").toString("utf8"));
const fecha = (seg) =>
  new Date(seg * 1000).toLocaleString("es-EC", {
    timeZone: "America/Guayaquil",
  });

// 1. Header y payload: solo están codificados en Base64URL, no cifrados
console.log("HEADER  ->", leer(header));
const datos = leer(payload);
console.log("PAYLOAD ->", datos);
console.log("  iat (emitido) :", fecha(datos.iat));
console.log("  exp (vence)   :", fecha(datos.exp));
console.log("  vigencia      :", datos.exp - datos.iat, "segundos");

// 2. Firma: HMAC-SHA256 de "header.payload" con la clave del .env (RFC 7515, sección 5.1)
const recalculada = crypto
  .createHmac("sha256", process.env.JWT_SECRET)
  .update(`${header}.${payload}`)
  .digest("base64url");
console.log(
  "FIRMA   ->",
  firma,
  `(${Buffer.from(firma, "base64url").length} bytes)`,
);
console.log(
  "Firma recalculada con JWT_SECRET coincide:",
  recalculada === firma,
);
