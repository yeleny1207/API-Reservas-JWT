# API de reservas de salas

API RESTful para registrar usuarios y gestionar reservas de salas, con autenticación mediante JWT y persistencia en MongoDB.
Laboratorio 3 de Aplicaciones Distribuidas (ESPE, NRC 37869), ampliado en la tarea de autenticación con JWT.

## Tecnologías

Node.js, Express, MongoDB con Mongoose, JSON Web Token, bcryptjs, dotenv y cors.

## Requisitos

- Node.js 20 o superior
- MongoDB en ejecución en `localhost:27017`

## Instalación

```bash
npm install
```

Copia `.env.example` como `.env` y completa los valores.

```text
MONGO_URI=mongodb://localhost:27017/reservas
JWT_SECRET=reemplazar_por_la_clave_generada
JWT_EXPIRES_IN=1h
PORT=3000
```

La clave de firma debe tener al menos 32 caracteres, porque HS256 exige una clave de 256 bits o más. Si falta o es más corta, el servidor no arranca. Para generarla:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Ejecución

```bash
npm start
```

El servidor queda disponible en `http://localhost:3000`.

## Rutas

Las rutas de `/api/reservas` requieren el encabezado `Authorization: Bearer <token>`, con el token que devuelve el login (`{ "token": "eyJ..." }`). El token se firma con HS256 e incluye los claims `sub` (id del usuario), `iss`, `aud`, `iat` y `exp`. Si el token falta, fue alterado o expiró, la API responde `401 Unauthorized` con la cabecera `WWW-Authenticate: Bearer`.

| Método | Ruta                 | Descripción                                            |
| ------ | -------------------- | ------------------------------------------------------ |
| POST   | `/api/auth/register` | Registrar un usuario                                   |
| POST   | `/api/auth/login`    | Iniciar sesión y obtener el token                      |
| POST   | `/api/auth/recover`  | Solicitar un token de recuperación de contraseña       |
| POST   | `/api/auth/reset`    | Restablecer la contraseña con el token de recuperación |
| GET    | `/api/reservas`      | Listar las reservas del usuario                        |
| POST   | `/api/reservas`      | Crear una reserva                                      |
| PUT    | `/api/reservas/:id`  | Editar una reserva propia                              |
| DELETE | `/api/reservas/:id`  | Cancelar una reserva propia                            |

## Pruebas

Importa en Postman la colección `postman/AppDist_API Biblioteca.postman_collection`, ejecuta primero _Registro de usuario_ y _Login de usuario_, y después las peticiones de reservas.

La carpeta _Tarea JWT_ contiene las pruebas de autenticación (contraseña incorrecta, sin token, token alterado y token válido). Para la prueba del token alterado se genera el valor de la variable `tokenAlterado` con:

```bash
node pruebas/alterar-token.js <token>
```

Para ver el encabezado, la carga útil y la comprobación de la firma de un token:

```bash
node pruebas/decodificar-token.js <token>
```

## Estructura

```text
middleware/   Verificación del token JWT
models/       Esquemas de Usuario y Reserva
routes/       Rutas de autenticación y de reservas
postman/      Colección de pruebas
pruebas/      Scripts para decodificar y alterar un token
server.js     Configuración de Express y conexión a MongoDB
```

## Autor

Diego Roblez Espinoza
