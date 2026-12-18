// Requerir dependencias necesarias
const express = require('express');
const mongoose = require ('mongoose');
const cors = require ('cors');
const authRoutes = require ('./routes/auth');
const reservaRoutes = require('./routes/reservas');
require('dotenv').config();    //Cargar variables de entorno desde .env

const app = express();
app.use(cors());
app.use(express.json());

    
//Enrutamiento
app.use('/api/auth', authRoutes);
app.use('/api/reservas', reservaRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('MondoDB conectado');
    app.listen(process.env.PORT, () => console.log('Servidor corriendo en http://localhost:3000'));
}).catch(err => console.error(err));