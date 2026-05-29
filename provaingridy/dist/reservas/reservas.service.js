"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservasService = void 0;
const common_1 = require("@nestjs/common");
let ReservasService = class ReservasService {
    reservas = [
        { id: 1, responsavel: 'Jose', sala: 'azul', turno: 'manha', integrantes: 3, status: 'ativa' },
        { id: 2, responsavel: 'Ellen', sala: 'verde', turno: 'tarde', integrantes: 5, status: 'cancelada' },
        { id: 3, responsavel: 'Paulo', sala: 'vermelha', turno: 'noite', integrantes: 2, status: 'confirmada' },
        { id: 4, responsavel: 'Ingridy', sala: 'azul', turno: 'manha', integrantes: 4, status: 'encerrada' },
    ];
    listar() {
        return this.reservas;
    }
    buscarPorId(id) {
        const reserva = this.reservas.find((r) => r.id === id);
        if (!reserva) {
            throw new common_1.NotFoundException('Reserva não encontrada');
        }
        return reserva;
    }
    criar(dados) {
        const novoId = this.reservas.length > 0
            ? Math.max(...this.reservas.map((r) => r.id)) + 1
            : 1;
        const novaReserva = {
            id: novoId,
            ...dados,
            status: 'ativa',
        };
        this.reservas.push(novaReserva);
        return novaReserva;
    }
    atualizarParcial(id, dados) {
        const reservaAtual = this.buscarPorId(id);
        if (reservaAtual.status === 'cancelada' ||
            reservaAtual.status === 'encerrada') {
            throw new common_1.BadRequestException('Reservas canceladas ou encerradas não podem ser alteradas');
        }
        const dadosFiltrados = Object.fromEntries(Object.entries(dados).filter(([_, valor]) => valor !== undefined));
        const reservaAtualizada = {
            ...reservaAtual,
            ...dadosFiltrados,
        };
        this.reservas = this.reservas.map((r) => r.id === id ? reservaAtualizada : r);
        return reservaAtualizada;
    }
};
exports.ReservasService = ReservasService;
exports.ReservasService = ReservasService = __decorate([
    (0, common_1.Injectable)()
], ReservasService);
//# sourceMappingURL=reservas.service.js.map