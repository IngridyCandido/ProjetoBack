import { IsIn, IsNotEmpty, IsOptional, IsString} from 'class-validator';

export class UpdateEmprestimoDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  patrimonio?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  solicitante?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  turma?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  dataEmprestimo?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  dataPrevistaDevolucao?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  dataDevolucao?: string;

  @IsOptional()
  @IsIn(['ativo', 'devolvido', 'atrasado'],{
    message:
      'Status inválido. Use: ativo, devolvido ou atrasado',
  })
  status?: 'ativo' | 'devolvido' | 'atrasado';
}