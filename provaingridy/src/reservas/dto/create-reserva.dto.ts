import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Min, Max} from 'class-validator';

export class CreateReservaDto {
  @IsString()
  @IsNotEmpty()
  responsavel: string;

  @IsIn(['azul', 'verde', 'vermelha'])
  sala: 'azul' | 'verde' | 'vermelha';

  @IsIn(['manha', 'tarde', 'noite'])
  turno: 'manha' | 'tarde' | 'noite';

  @IsInt()
  @Min(1)
  @Max(6)
  integrantes: number;
}