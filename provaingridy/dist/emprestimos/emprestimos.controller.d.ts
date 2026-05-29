import { EmprestimosService } from './emprestimos.service';
import { CreateEmprestimoDto } from './dto/create-emprestimo.dto';
import { UpdateEmprestimoDto } from './dto/update-emprestimo.dto';
export declare class EmprestimosController {
    private readonly EmprestimosService;
    constructor(EmprestimosService: EmprestimosService);
    listar(): {
        id: number;
        patrimonio: string;
        solicitante: string;
        turma: string;
        dataEmprestimo: string;
        dataPrevistaDevolucao: string;
        dataDevolucao?: string;
        status: "ativo" | "devolvido" | "atrasado";
    }[];
    listarporstatus(status?: string): {
        id: number;
        patrimonio: string;
        solicitante: string;
        turma: string;
        dataEmprestimo: string;
        dataPrevistaDevolucao: string;
        dataDevolucao?: string;
        status: "ativo" | "devolvido" | "atrasado";
    }[];
    criar(body: CreateEmprestimoDto): {
        id: number;
        patrimonio: string;
        solicitante: string;
        turma: string;
        dataEmprestimo: string;
        dataPrevistaDevolucao: string;
        dataDevolucao?: string;
        status: "ativo" | "devolvido" | "atrasado";
    };
    atualizarParcial(id: number, body: UpdateEmprestimoDto): {
        id: number;
        patrimonio: string;
        solicitante: string;
        turma: string;
        dataEmprestimo: string;
        dataPrevistaDevolucao: string;
        dataDevolucao?: string;
        status: "ativo" | "devolvido" | "atrasado";
    };
}
