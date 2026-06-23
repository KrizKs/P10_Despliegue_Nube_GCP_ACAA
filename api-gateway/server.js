const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Direcciones de nuestros microservicios internos
const MS_ACADEMICO_URL = 'http://localhost:5001/api';
const MS_RECREATIVO_URL = 'http://localhost:5002/api';

app.use(cors());
app.use(express.json());

// 1. API COMPOSITION: Obtener TODAS las salas
app.get('/api/salas', async (req, res) => {
    try {
        // Consultamos ambos microservicios al mismo tiempo
        const [resA, resB] = await Promise.all([
            fetch(`${MS_ACADEMICO_URL}/salas`),
            fetch(`${MS_RECREATIVO_URL}/salas`)
        ]);
        
        const salasA = await resA.json();
        const salasB = await resB.json();
        
        // Unimos los resultados y se los mandamos al frontend
        res.json([...salasA, ...salasB]);
    } catch (error) {
        res.status(500).json({ error: "Error de comunicación con los microservicios internos." });
    }
});

// 2. ENRUTAMIENTO: Consultar disponibilidad
app.get('/api/disponibilidad/:salaId/:dia/:hora', async (req, res) => {
    const { salaId, dia, hora } = req.params;
    const urlDestino = parseInt(salaId) <= 1 ? MS_ACADEMICO_URL : MS_RECREATIVO_URL;

    try {
        const respuesta = await fetch(`${urlDestino}/disponibilidad/${salaId}/${dia}/${hora}`);
        const datos = await respuesta.json();
        res.json(datos);
    } catch (error) {
        res.status(503).json({ success: false, message: "El microservicio destino no responde." });
    }
});

// 3. ENRUTAMIENTO: Realizar o cancelar reserva
app.post('/api/gestion', async (req, res) => {
    const salaId = req.body.salaId;
    const urlDestino = parseInt(salaId) <= 1 ? MS_ACADEMICO_URL : MS_RECREATIVO_URL;

    try {
        const respuesta = await fetch(`${urlDestino}/gestion`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const datos = await respuesta.json();
        res.status(respuesta.status).json(datos);
    } catch (error) {
        res.status(503).json({ success: false, message: "Fallo en la transacción. Microservicio caído." });
    }
});

app.listen(PORT, () => {
    console.log(`[API GATEWAY] Escuchando en http://localhost:${PORT}`);
});