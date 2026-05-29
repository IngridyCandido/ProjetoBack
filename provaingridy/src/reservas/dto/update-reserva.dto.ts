import {IsIn, IsInt, IsOptional, Max, Min, IsNotEmpty} from 'class-validator';

export class UpdateReservaDto {
  @IsOptional()
  @IsNotEmpty()
  @IsIn(['ativa', 'confirmada', 'cancelada', 'encerrada'], {
    message:
      'Status inválido. Use: ativa, confirmada, cancelada ou encerrada',
  })
  status?: 'ativa' | 'confirmada' | 'cancelada' | 'encerrada';

  @IsOptional()
  @IsNotEmpty()
  @IsInt({
    message: 'Integrantes deve ser um número inteiro',
  })
  @Min(1, {
    message: 'Integrantes deve ser no mínimo 1',
  })
  @Max(6, {
    message: 'Integrantes deve ser no máximo 6',
  })
  integrantes?: number;
}