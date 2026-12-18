// Requerir dependencias necesarias
const mongoose = require ('mongoose');

//Definir el esquema de la reserva
const reservaSchema = new mongoose.Schema({
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario'},  //Referencia al usuario
    fecha: String,   //Fecha de la reserva
    sala: String,    //Nombre de la sala  
    hora: String,    //Hora de la reserva
});

// Exportar el modulo de la reserva
module.exports = mongoose.model('Reserva', reservaSchema)