"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservasController = void 0;
const common_1 = require("@nestjs/common");
const reservas_service_1 = require("./reservas.service");
let ReservasController = class ReservasController {
    reservasService;
    constructor(reservasService) {
        this.reservasService = reservasService;
    }
    listar() {
        return this.reservasService.listar();
    }
    criar(body) {
        if (!body.responsavel || !body.sala || !body.turno || body.integrantes === undefined) {
            throw new common_1.BadRequestException('Campos obrigatórios: responsavel, sala, turno e integrantes');
        }
        if (typeof body.integrantes !== 'number' || !Number.isInteger(body.integrantes)) {
            throw new common_1.BadRequestException('Integrantes deve ser um número inteiro');
        }
        const salasPermitidas = ['azul', 'verde', 'vermelha'];
        if (!salasPermitidas.includes(body.sala)) {
            throw new common_1.BadRequestException('Sala inválida. Use: azul, verde ou vermelha');
        }
        const turnosPermitidos = ['manha', 'tarde', 'noite'];
        if (!turnosPermitidos.includes(body.turno)) {
            throw new common_1.BadRequestException('Turno inválido. Use: manha, tarde ou noite');
        }
        if (body.integrantes < 1 || body.integrantes > 6) {
            throw new common_1.BadRequestException('Integrantes deve ser um número inteiro entre 1 e 6');
        }
        return this.reservasService.criar({
            responsavel: body.responsavel,
            sala: body.sala,
            turno: body.turno,
            integrantes: body.integrantes,
        });
    }
    atualizarParcial(id, body) {
        const idNumero = Number(id);
        if (Number.isNaN(idNumero)) {
            throw new common_1.BadRequestException('Parâmetro "id" deve ser numérico');
        }
        if (Object.keys(body).length === 0) {
            throw new common_1.BadRequestException('Corpo da requisição não pode ser vazio');
        }
        const camposPermitidos = ['status', 'integrantes'];
        const campoNaoPermitido = Object.keys(body).find((campo) => !camposPermitidos.includes(campo));
        if (campoNaoPermitido) {
            throw new common_1.BadRequestException(`Campo "${campoNaoPermitido}" não pode ser atualizado nesta rota`);
        }
        if (body.status !== undefined) {
            const statusPermitidos = ['ativa', 'confirmada', 'cancelada', 'encerrada'];
            if (!statusPermitidos.includes(body.status)) {
                throw new common_1.BadRequestException('Status inválido. Use: ativa, confirmada, cancelada ou encerrada');
            }
        }
        if (body.integrantes !== undefined) {
            if (typeof body.integrantes !== 'number' ||
                !Number.isInteger(body.integrantes) ||
                body.integrantes < 1 ||
                body.integrantes > 6) {
                throw new common_1.BadRequestException('Integrantes deve ser um número inteiro entre 1 e 6');
            }
        }
        return this.reservasService.atualizarParcial(idNumero, {
            status: body.status,
            integrantes: body.integrantes,
        });
    }
};
exports.ReservasController = ReservasController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReservasController.prototype, "listar", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReservasController.prototype, "criar", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ReservasController.prototype, "atualizarParcial", null);
exports.ReservasController = ReservasController = __decorate([
    (0, common_1.Controller)('reservas'),
    __metadata("design:paramtypes", [reservas_service_1.ReservasService])
], ReservasController);
//# sourceMappingURL=reservas.controller.js.map