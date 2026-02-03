import { Producao } from '../types/producao.type';

export interface IProducoesRepository {
    getProducoes(filters?: ProducaoFilters): Promise<Producao[]>;
}

export interface ProducaoFilters {
    hospital?: string;
    dataInicio?: string;
    dataFim?: string;
    status?: string;
}