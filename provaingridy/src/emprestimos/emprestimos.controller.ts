import { BadRequestException, Body, Controller, Param, Patch, Post, Get, ParseIntPipe, Query} from '@nestjs/common';
import { EmprestimosService } from './emprestimos.service';
import { CreateEmprestimoDto } from './dto/create-emprestimo.dto';
import { UpdateEmprestimoDto } from './dto/update-emprestimo.dto';

@Controller('emprestimos')
export class EmprestimosController {
  constructor(private readonly EmprestimosService: EmprestimosService) {}

  @Get()
  listar() {
    return this.EmprestimosService.listar();
  }

  listarporstatus(@Query('status') status?: string) {
    if (!status) {
      throw new BadRequestException('Query "status" é obrigatória');
    }

    return this.EmprestimosService.listarPorStatus(status);
  }
  
  @Post()
  criar(
    @Body()
    body: CreateEmprestimoDto,
  ) {
    return this.EmprestimosService.criar(body);
  }

  @Patch(':id')
  atualizarParcial(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateEmprestimoDto,
    ) {
    if (Object.keys(body).length === 0) {
        throw new BadRequestException(
        'Corpo da requisição não pode ser vazio',
        );
    }

    return this.EmprestimosService.atualizarParcial(id, body);
  }
}
