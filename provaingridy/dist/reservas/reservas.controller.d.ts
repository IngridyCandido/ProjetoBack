import { ReservasService } from './reservas.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';
export declare class ReservasController {
    private readonly reservasService;
    constructor(reservasService: ReservasService);
    listar(): {
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
    }[];
    criar(body: CreateReservaDto): {
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
    };
    atualizarParcial(id: number, body: UpdateReservaDto): {
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
    };
}
