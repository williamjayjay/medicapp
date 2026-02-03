export type RepasseStatus = 'pago' | 'pendente' | 'processando' | 'cancelado';

export interface Repasse {
    id: string;
    medicoId: string;
    hospital: string;
    valor: number;
    data: string;
    periodo: string;
    status: RepasseStatus;
    numeroProcedimentos: number;
}

export type RepassesResponseApi = Repasse[];