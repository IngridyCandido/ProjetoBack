export declare class UpdateEmprestimoDto {
    patrimonio?: string;
    solicitante?: string;
    turma?: string;
    dataEmprestimo?: string;
    dataPrevistaDevolucao?: string;
    dataDevolucao?: string;
    status?: 'ativo' | 'devolvido' | 'atrasado';
}
