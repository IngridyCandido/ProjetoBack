import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Min, Max} from 'class-validator';

export class CreateReservaDto {
  @IsString()
  @IsNotEmpty()
  responsavel: string;

  @IsIn(['azul', 'verde', 'vermelha'])
  @IsNotEmpty()
  sala: 'azul' | 'verde' | 'vermelha';

  @IsIn(['manha', 'tarde', 'noite'])
  @IsNotEmpty()
  turno: 'manha' | 'tarde' | 'noite';

  @IsInt()
  @Min(1)
  @Max(6)
  @IsNotEmpty()
  integrantes: number;

  @IsIn(['ativa', 'confirmada', 'cancelada', 'encerrada'])
  status: 'ativa' | 'confirmada' | 'cancelada' | 'encerrada';
}