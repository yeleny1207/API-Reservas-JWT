//Requerir dependencias necesarias
const express = require('express');
const Usuario = require('../models/Usuario');
const bcrypt = require ('bcryptjs');
const jwt = require('jsonwebtoken');
const Reserva = require('../models/Reserva');

const router = express.Router();

//Registro de usuario
router.post('/register', async (req, res) => {
    const { correo, contrasenia } = req.body;

    //Encriptar la contrasenia antes de guardarla
    const hashed = await bcrypt.hash(contrasenia, 10);

    const nuevo = new Usuario({ correo, contrasenia: hashed });
    await nuevo.save();

    res.status(201).json({ msg: 'Usuario creado' });
});

//Login de usuario
router.post('/login', async (req, res) => {
    const { correo, contrasenia } = req.body;

    //Buscar al usuario en la base de datos
    const usuario = await Usuario.findOne({ correo });
    if(!usuario) {
        return res.status(404).json({ msg: 'No encontrado'});
    } 

    //Compara la contrasenia ingresada con la almacenada
    const valido = await bcrypt.compare(contrasenia, usuario.contrasenia);
    if(!valido) {
        return res.status(401).json({ msg: 'Contraseña incorrecta' });
    }

    //Generar un token con JWT con el ID del usuario
    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET);
    res.json({ token });
});

// Recuperación de contraseña
router.post('/recover', async (req, res) => {
    const { correo } = req.body;

    //Verificamos que se haya ingresado un correo
    if(!correo){
        return res.status(400).json({ msg: 'Debe ingresar un correo' });
    }

    try {
        //Buscamos el usuario en la base de datos
        const usuario =  await Usuario.findOne({  correo });

        if (!usuario){
            return res.status(404).json({ msg: 'Correo no registrado'});

        }

        //Generamos un token temporal con expiracion de 10 minutos
        const tokenTemporal = jwt.sign(
            { id: usuario.id, tipo: 'recuperacion' },
            process.env.JWT_RECOVERY_SECRET,
            { expiresIn: '10m' }
        );

        //Simulacion de la recuperacion sin enviar un correo real 
        res.status(200).json({
            msg: 'Token de recuperacion generado correctamente',
            token: tokenTemporal
        });
    } catch (error){
        res.status(500).json({ msg: 'Error al generar el token de recuperación' });
    }
});

module.exports = router