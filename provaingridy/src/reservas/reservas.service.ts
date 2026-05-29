import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';

type Reserva = {
  id: number;
  responsavel: string;
  sala: 'azul' | 'verde' | 'vermelha';
  turno: 'manha' | 'tarde' | 'noite';
  integrantes: number;
  status: 'ativa' | 'confirmada' | 'cancelada' | 'encerrada';
};

@Injectable()
export class ReservasService {
  private reservas: Reserva[] = [
    { id: 1, responsavel: 'Jose', sala: 'azul', turno: 'manha', integrantes: 3, status: 'ativa' },
    { id: 2, responsavel: 'Ellen', sala: 'verde', turno: 'tarde', integrantes: 5, status: 'cancelada' },
    { id: 3, responsavel: 'Paulo', sala: 'vermelha', turno: 'noite', integrantes: 2, status: 'confirmada' },
    { id: 4, responsavel: 'Ingridy', sala: 'azul', turno: 'manha', integrantes: 4, status: 'encerrada' },
  ];

    listar() {
    return this.reservas;
  }
  
  buscarPorId(id: number) {
    const reserva = this.reservas.find((r) => r.id === id);

    if (!reserva) {
      throw new NotFoundException('Reserva não encontrada');
    }

    return reserva;
  }

  criar(dados: CreateReservaDto) {
    const novoId =
      this.reservas.length > 0
        ? Math.max(...this.reservas.map((r) => r.id)) + 1
        : 1;

    const novaReserva: Reserva = {
      id: novoId,
      ...dados,
      status: 'ativa',
    };

    this.reservas.push(novaReserva);
    return novaReserva;
  }

  atualizarParcial(id: number, dados: UpdateReservaDto) {
    const reservaAtual = this.buscarPorId(id);

    if (
      reservaAtual.status === 'cancelada' ||
      reservaAtual.status === 'encerrada'
    ) {
      throw new BadRequestException(
        'Reservas canceladas ou encerradas não podem ser alteradas',
      );
    }

    // Remove campos undefined
    const dadosFiltrados = Object.fromEntries(
      Object.entries(dados).filter(([_, valor]) => valor !== undefined),
    );

    const reservaAtualizada: Reserva = {
      ...reservaAtual,
      ...dadosFiltrados,
    };

    this.reservas = this.reservas.map((r) =>
      r.id === id ? reservaAtualizada : r,
    );

    return reservaAtualizada;
  }
}