export type ProducaoStatus = 'confirmada' | 'pendente' | 'cancelada';

export interface Producao {
    id: string;
    medicoId: string;
    hospital: string;
    procedimento: string;
    valor: number;
    data: string;
    paciente: string;
    status: ProducaoStatus;
}

export type ProducoesResponseApi = Producao[];