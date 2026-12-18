// Cambia el claim "sub" del payload y conserva la firma original.
// Sirve para comprobar que la API rechaza un token modificado.
// Uso: node pruebas/alterar-token.js <token>
const token = process.argv[2];
if (!token || token.split(".").length !== 3) {
  console.error("Uso: node pruebas/alterar-token.js <token>");
  process.exit(1);
}

const [header, payload, firma] = token.split(".");
const datos = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
datos.sub = "000000000000000000000000"; // Se intenta suplantar a otro usuario

const payloadAlterado = Buffer.from(JSON.stringify(datos)).toString(
  "base64url",
);
console.log(`${header}.${payloadAlterado}.${firma}`);
