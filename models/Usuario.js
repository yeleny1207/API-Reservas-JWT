// Requerir dependencias necesarias
const mongoose = require ('mongoose');

//Definir el esquema del usuario
const usuarioSchema = new mongoose.Schema({
    correo: String,     // email del usuario
    contrasenia: String // contraseña del usuario
});

// Exportar el modulo del usuario
module.exports = mongoose.model('Usuario', usuarioSchema)