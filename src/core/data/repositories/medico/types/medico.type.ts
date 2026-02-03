export interface Medico {
    id: string;
    nome: string;
    crm: string;
    especialidade: string;
    totalProduzido: number;
    totalRepassado: number;
}

export interface ResumoFinanceiro {
    totalProduzido: number;
    totalRepassado: number;
    saldoPendente: number;
    percentualRepassado: number;
}