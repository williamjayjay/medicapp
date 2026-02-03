import { ProducaoStatus } from "@/core/data/repositories/producao/types/producao.type";
import { RepasseStatus } from "@/core/data/repositories/repasse/types/repasse.type";

export const getProducaoStatusColor = (status: ProducaoStatus): string => {
    switch (status) {
        case 'confirmada':
            return '#10B981';
        case 'pendente':
            return '#F59E0B';
        case 'cancelada':
            return '#EF4444';
        default:
            return '#6B7280';
    }
};

export const getProducaoStatusLabel = (status: ProducaoStatus): string => {
    switch (status) {
        case 'confirmada':
            return 'Confirmada';
        case 'pendente':
            return 'Pendente';
        case 'cancelada':
            return 'Cancelada';
        default:
            return status;
    }
};

export const getRepasseStatusColor = (status: RepasseStatus): string => {
    switch (status) {
        case 'pago':
            return '#10B981';
        case 'processando':
            return '#3B82F6';
        case 'pendente':
            return '#F59E0B';
        case 'cancelado':
            return '#EF4444';
        default:
            return '#6B7280';
    }
};

export const getRepasseStatusLabel = (status: RepasseStatus): string => {
    switch (status) {
        case 'pago':
            return 'Pago';
        case 'processando':
            return 'Processando';
        case 'pendente':
            return 'Pendente';
        case 'cancelado':
            return 'Cancelado';
        default:
            return status;
    }
};