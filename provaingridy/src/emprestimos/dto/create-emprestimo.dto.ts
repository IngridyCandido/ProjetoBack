import { IsIn, IsNotEmpty, IsOptional, IsString} from 'class-validator';

export class CreateEmprestimoDto {
  @IsString()
  @IsNotEmpty()
  patrimonio: string;

  @IsString()
  @IsNotEmpty()
  solicitante: string;

  @IsString()
  @IsNotEmpty()
  turma: string;

  @IsString()
  @IsNotEmpty()
  dataEmprestimo: string;

  @IsString()
  @IsNotEmpty()
  dataPrevistaDevolucao: string;

  @IsOptional()
  @IsString()
  dataDevolucao?: string;

  @IsOptional()
  @IsIn(['ativo', 'devolvido', 'atrasado'])
  status: 'ativo' | 'devolvido' | 'atrasado';
}