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
export declare class EmprestimosService {
    private emprestimos;
    listar(status?: string): Emprestimo[];
    listarPorStatus(status: string): Emprestimo[];
    buscarPorId(id: number): Emprestimo;
    criar(dados: CreateEmprestimoDto): Emprestimo;
    atualizarParcial(id: number, dados: UpdateEmprestimoDto): Emprestimo;
}
export {};
