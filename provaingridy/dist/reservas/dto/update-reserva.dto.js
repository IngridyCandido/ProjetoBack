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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateReservaDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateReservaDto {
    status;
    integrantes;
}
exports.UpdateReservaDto = UpdateReservaDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsIn)(['ativa', 'confirmada', 'cancelada', 'encerrada'], {
        message: 'Status inválido. Use: ativa, confirmada, cancelada ou encerrada',
    }),
    __metadata("design:type", String)
], UpdateReservaDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)({
        message: 'Integrantes deve ser um número inteiro',
    }),
    (0, class_validator_1.Min)(1, {
        message: 'Integrantes deve ser no mínimo 1',
    }),
    (0, class_validator_1.Max)(6, {
        message: 'Integrantes deve ser no máximo 6',
    }),
    __metadata("design:type", Number)
], UpdateReservaDto.prototype, "integrantes", void 0);
//# sourceMappingURL=update-reserva.dto.js.map