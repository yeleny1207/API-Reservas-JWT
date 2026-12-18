//Requerir dependencias necesarias
const express = require('express');
const Reserva = require('../models/Reserva');
const authMiddleware = require ('../middleware/authMiddleware');

const router = express.Router();

//Proteger todas las rutas que siguen con su autenticación 
router.use(authMiddleware);

//Crear una nueva reserva
router.post('/', async(req, res) => {
    const { fecha, sala, hora } = req.body;

    const nueva = new Reserva({
        usuario: req.userId,
        fecha,
        sala,
        hora
    });

    if(!sala || !['A', 'B', 'C'].includes(sala)){
        return res.status(400).json({ msg: 'Sala invalida' });
    }

    await nueva.save();
    res.status(201).json(nueva);
});

//Listar todas las reservas de usuario autenticado
router.get('/', async (req, res) => {
    const reservas = await Reserva.find({ usuario: req.userId });
    res.json(reservas);
});


//Editar una reserva (solo si pertenece al usuario)
router.put('/:id', async (req, res) => {
    const { fecha, sala, hora } = req.body;

    //Validar que se envien datos para modificar
    if (fecha === undefined && sala === undefined && hora === undefined) {
        return res.status(400).json({ msg: 'Debe ingresar datos para modificar' });
    }

    //Validar que la sala sea correcta
    if (sala !== undefined && !['A', 'B', 'C'].includes(sala)) {
        return res.status(400).json({ msg: 'Sala invalida' });
    }

    try {
         //Buscar y actualizar solo las reservas del usuario autenticado
        const reserva = await Reserva.findOneAndUpdate(
            { _id: req.params.id, usuario: req.userId },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!reserva) {
            return res.status(404).json({ msg: 'Reserva no encontrada o no autorizada' });
        }

        res.status(200).json({ msg: 'Reserva actualizada', reserva });

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ msg: 'ID de reserva invalido' });
        }
        res.status(500).json({ msg: 'Error al actualizar la reserva' });
    }
});

//Eliminar una reserva (solo si pertenece al usuario)
router.delete('/:id', async (req, res ) => {
    const resultado = await Reserva.deleteOne({ _id: req.params.id, usuario: req.userId });

    //Si no se elimino ninguna reserva (porque no era suya o no existia)
    if(resultado.deletedCount == 0) {
        return res.status(404).json({ msg: 'Reserva no encontrada o no autorizada' });
    }
    res.status(200).json({ msg: 'Reserva cancelada' })
});

module.exports = router;