// Requerir dependencias necesarias
const jwt = require("jsonwebtoken");

// Middleware que protege las rutas usando JWT
function authMiddleware(req, res, next) {
  // Extraer el token del header -> Authorization: Bearer <token>
  const [esquema, token] = (req.headers.authorization || "").split(" ");

  // Sin token o con un esquema distinto de Bearer -> 401 (RFC 6750, sección 3)
  if (!token || esquema.toLowerCase() !== "bearer") {
    res.set("WWW-Authenticate", 'Bearer realm="api-reservas"');
    return res.status(401).json({ msg: "No autorizado: falta el token" });
  }

  try {
    // Verificar la firma, el algoritmo, el emisor, la audiencia y la expiración
    // Si algo no coincide o el token expiró, jwt.verify lanza un error
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"], // Solo se acepta el algoritmo con el que se firma
      issuer: "api-reservas",
      audience: "cliente-reservas",
    });
    req.userId = decoded.sub; // Almacenar el id del usuario autenticado (claim "sub")
    next(); // Permite continuar con la siguiente función
  } catch (error) {
    // Token alterado, falso o vencido -> también 401 (RFC 6750, sección 3.1)
    const vencido = error.name === "TokenExpiredError";
    const descripcion = vencido ? "token expirado" : "token invalido"; // Cabecera solo en ASCII
    res.set(
      "WWW-Authenticate",
      `Bearer realm="api-reservas", error="invalid_token", error_description="${descripcion}"`,
    );
    return res
      .status(401)
      .json({ msg: vencido ? "Token expirado" : "Token inválido" });
  }
}

// Exportar la función del middleware
module.exports = authMiddleware;
