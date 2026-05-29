import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmprestimoDto } from './dto/create-emprestimo.dto';
import { UpdateEmprestimoDto } from './dto/update-emprestimo.dto';

type Emprestimo = {
id: number;
patrimonio: string;
solicitante: string;
turma: string;
dataEmprestimo: string;
dataPrevistaDevolucao: string;
dataDevolucao?: string;
status: 'ativo' | 'devolvido' | 'atrasado';
};

@Injectable()
export class EmprestimosService {
  private emprestimos: Emprestimo[] = [
    { id: 1, patrimonio: '10.000', solicitante: 'Jose', turma: 'C', dataEmprestimo: '20/05/2026', dataPrevistaDevolucao: '20/05/2027', dataDevolucao: '', status: 'ativo' },
    { id: 2, patrimonio: '50.000', solicitante: 'Paulo', turma: 'A', dataEmprestimo: '22/04/2025', dataPrevistaDevolucao: '22/04/2026', dataDevolucao: '', status: 'atrasado' },
    { id: 3, patrimonio: '70.000', solicitante: 'Elen', turma: 'A', dataEmprestimo: '25/05/2020', dataPrevistaDevolucao: '20/05/2022', dataDevolucao: '20/05/2023', status: 'devolvido' },
    { id: 4, patrimonio: '40.000', solicitante: 'Ingridy', turma: 'B', dataEmprestimo: '25/05/2026', dataPrevistaDevolucao: '25/05/2028', dataDevolucao: '', status: 'ativo' },
  ];

  listar(status?: string) {
    let resultado = [...this.emprestimos];

    if (status) {
      resultado = resultado.filter((t) => t.status === status);
    }

    return resultado;
  }
  
  listarPorStatus(status: string) {
    return this.emprestimos.filter((p) => p.status === status);
  }

  buscarPorId(id: number) {
    const emprestimo = this.emprestimos.find((r) => r.id === id);

    if (!emprestimo) {
      throw new NotFoundException('Emprestimo não encontrada');
    }

    return emprestimo;
  }

  criar(dados: CreateEmprestimoDto) {
    const novoId =
      this.emprestimos.length > 0
        ? Math.max(...this.emprestimos.map((r) => r.id)) + 1
        : 1;

    const novoEmprestimo: Emprestimo = {
      id: novoId,
      ...dados,
      status: 'ativo',
    };

    this.emprestimos.push(novoEmprestimo);
    return novoEmprestimo;
  }

  atualizarParcial(id: number, dados: UpdateEmprestimoDto) {
    const emprestimoAtual = this.buscarPorId(id);

    if (
      emprestimoAtual.status === 'devolvido' ||
      emprestimoAtual.status === 'atrasado'
    ) {
      throw new BadRequestException(
        'Emprestimos devolvidos ou atrasados não podem ser alterados',
      );
    }

    // Remove campos undefined
    const dadosFiltrados = Object.fromEntries(
      Object.entries(dados).filter(([_, valor]) => valor !== undefined),
    );

    const emprestimoAtualizado: Emprestimo = {
      ...emprestimoAtual,
      ...dadosFiltrados,
    };

    this.emprestimos = this.emprestimos.map((r) =>
      r.id === id ? emprestimoAtualizado : r,
    );

    return emprestimoAtualizado;
  }
}
