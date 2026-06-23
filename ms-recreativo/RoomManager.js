class RoomManager {
    constructor() {
        this.salas = [
            { id: 2, nombre: "Sala de Descanso", proposito: "Relajación y Siestas" },
            { id: 3, nombre: "Estudio Compartido", proposito: "Reuniones Académicas" },
            { id: 4, nombre: "Sala de Ocio", proposito: "Descanso y Diversión" }
        ];

        this.asientos = {};
        [2, 3, 4].forEach(s => {
            this.asientos[s] = {};
            for (let a = 1; a <= 36; a++) {
                this.asientos[s][a] = this.crearHorarioVacio();
            }
        });
    }

    
    crearHorarioVacio() {
        let horario = [];
        for (let dia = 0; dia < 5; dia++) { horario[dia] = new Array(12).fill(false); }
        return horario;
    }

    consultarMapa(salaId, dia, hora) {
        let mapa = [];
        for (let a = 1; a <= 36; a++) {
            mapa.push({ id: a, ocupado: this.asientos[salaId][a][dia][hora] });
        }
        return mapa;
    }

    procesarReserva(salaId, asiento, dia, horaInicio, duracion, esReserva) {
        if (!this.asientos[salaId] || asiento < 1 || asiento > 36 || horaInicio + duracion > 12) return false;
        let horarioAsiento = this.asientos[salaId][asiento];
        for (let i = 0; i < duracion; i++) {
            if (esReserva && horarioAsiento[dia][horaInicio + i] === true) return false;
            if (!esReserva && horarioAsiento[dia][horaInicio + i] === false) return false;
        }
        for (let i = 0; i < duracion; i++) { horarioAsiento[dia][horaInicio + i] = esReserva; }
        return true;
    }
}
module.exports = new RoomManager();