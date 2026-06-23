const express = require('express');
const roomManager = require('./RoomManager');

const app = express();
app.use(express.json());

app.get('/api/salas', (req, res) => res.json(roomManager.salas));

app.get('/api/disponibilidad/:salaId/:dia/:hora', (req, res) => {
    const { salaId, dia, hora } = req.params;
    res.json(roomManager.consultarMapa(parseInt(salaId), parseInt(dia), parseInt(hora)));
});

app.post('/api/gestion', (req, res) => {
    const { accion, salaId, asiento, dia, horaInicio, duracion } = req.body;
    const exito = roomManager.procesarReserva(salaId, asiento, dia, horaInicio, duracion, accion === 'RESERVAR');
    
    if (exito) res.json({ success: true, message: `[MS-RECREATIVO] Operación ${accion} exitosa.` });
    else res.status(400).json({ success: false, message: `[MS-RECREATIVO] Conflicto al ${accion.toLowerCase()}.` });
});

app.listen(5002, () => console.log(`[MS-RECREATIVO] Corriendo en puerto 5002`));