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
export declare class ReservasService {
    private reservas;
    listar(): Reserva[];
    buscarPorId(id: number): Reserva;
    criar(dados: CreateReservaDto): Reserva;
    atualizarParcial(id: number, dados: UpdateReservaDto): Reserva;
}
export {};
