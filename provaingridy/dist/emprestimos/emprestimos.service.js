"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmprestimosService = void 0;
const common_1 = require("@nestjs/common");
let EmprestimosService = class EmprestimosService {
    emprestimos = [
        { id: 1, patrimonio: '10.000', solicitante: 'Jose', turma: 'C', dataEmprestimo: '20/05/2026', dataPrevistaDevolucao: '20/05/2027', dataDevolucao: '', status: 'ativo' },
        { id: 2, patrimonio: '50.000', solicitante: 'Paulo', turma: 'A', dataEmprestimo: '22/04/2025', dataPrevistaDevolucao: '22/04/2026', dataDevolucao: '', status: 'atrasado' },
        { id: 3, patrimonio: '70.000', solicitante: 'Elen', turma: 'A', dataEmprestimo: '25/05/2020', dataPrevistaDevolucao: '20/05/2022', dataDevolucao: '20/05/2023', status: 'devolvido' },
        { id: 4, patrimonio: '40.000', solicitante: 'Ingridy', turma: 'B', dataEmprestimo: '25/05/2026', dataPrevistaDevolucao: '25/05/2028', dataDevolucao: '', status: 'ativo' },
    ];
    listar(status) {
        let resultado = [...this.emprestimos];
        if (status) {
            resultado = resultado.filter((t) => t.status === status);
        }
        return resultado;
    }
    listarPorStatus(status) {
        return this.emprestimos.filter((p) => p.status === status);
    }
    buscarPorId(id) {
        const emprestimo = this.emprestimos.find((r) => r.id === id);
        if (!emprestimo) {
            throw new common_1.NotFoundException('Emprestimo não encontrada');
        }
        return emprestimo;
    }
    criar(dados) {
        const novoId = this.emprestimos.length > 0
            ? Math.max(...this.emprestimos.map((r) => r.id)) + 1
            : 1;
        const novoEmprestimo = {
            id: novoId,
            ...dados,
            status: 'ativo',
        };
        this.emprestimos.push(novoEmprestimo);
        return novoEmprestimo;
    }
    atualizarParcial(id, dados) {
        const emprestimoAtual = this.buscarPorId(id);
        if (emprestimoAtual.status === 'devolvido' ||
            emprestimoAtual.status === 'atrasado') {
            throw new common_1.BadRequestException('Emprestimos devolvidos ou atrasados não podem ser alterados');
        }
        const dadosFiltrados = Object.fromEntries(Object.entries(dados).filter(([_, valor]) => valor !== undefined));
        const emprestimoAtualizado = {
            ...emprestimoAtual,
            ...dadosFiltrados,
        };
        this.emprestimos = this.emprestimos.map((r) => r.id === id ? emprestimoAtualizado : r);
        return emprestimoAtualizado;
    }
};
exports.EmprestimosService = EmprestimosService;
exports.EmprestimosService = EmprestimosService = __decorate([
    (0, common_1.Injectable)()
], EmprestimosService);
//# sourceMappingURL=emprestimos.service.js.map