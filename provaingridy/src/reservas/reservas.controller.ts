import { BadRequestException, Body, Controller, Param, Patch, Post, Get, ParseIntPipe, Query} from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  @Get()
  listar() {
    return this.reservasService.listar();
  }
  
  @Post()
  criar(
    @Body()
    body: CreateReservaDto,
  ) {
    return this.reservasService.criar(body);
  }

  @Patch(':id')
  atualizarParcial(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateReservaDto,
    ) {
    if (Object.keys(body).length === 0) {
        throw new BadRequestException(
        'Corpo da requisição não pode ser vazio',
        );
    }

    return this.reservasService.atualizarParcial(id, body);
  }
}