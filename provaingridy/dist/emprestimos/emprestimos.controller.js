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
exports.EmprestimosController = void 0;
const common_1 = require("@nestjs/common");
const emprestimos_service_1 = require("./emprestimos.service");
const create_emprestimo_dto_1 = require("./dto/create-emprestimo.dto");
const update_emprestimo_dto_1 = require("./dto/update-emprestimo.dto");
let EmprestimosController = class EmprestimosController {
    EmprestimosService;
    constructor(EmprestimosService) {
        this.EmprestimosService = EmprestimosService;
    }
    listar() {
        return this.EmprestimosService.listar();
    }
    listarporstatus(status) {
        if (!status) {
            throw new common_1.BadRequestException('Query "status" é obrigatória');
        }
        return this.EmprestimosService.listarPorStatus(status);
    }
    criar(body) {
        return this.EmprestimosService.criar(body);
    }
    atualizarParcial(id, body) {
        if (Object.keys(body).length === 0) {
            throw new common_1.BadRequestException('Corpo da requisição não pode ser vazio');
        }
        return this.EmprestimosService.atualizarParcial(id, body);
    }
};
exports.EmprestimosController = EmprestimosController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmprestimosController.prototype, "listar", null);
__decorate([
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EmprestimosController.prototype, "listarporstatus", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_emprestimo_dto_1.CreateEmprestimoDto]),
    __metadata("design:returntype", void 0)
], EmprestimosController.prototype, "criar", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_emprestimo_dto_1.UpdateEmprestimoDto]),
    __metadata("design:returntype", void 0)
], EmprestimosController.prototype, "atualizarParcial", null);
exports.EmprestimosController = EmprestimosController = __decorate([
    (0, common_1.Controller)('emprestimos'),
    __metadata("design:paramtypes", [emprestimos_service_1.EmprestimosService])
], EmprestimosController);
//# sourceMappingURL=emprestimos.controller.js.map