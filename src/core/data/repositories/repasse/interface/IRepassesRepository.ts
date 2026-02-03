import { Repasse } from '../types/repasse.type';

export interface IRepassesRepository {
    getRepasses(filters?: RepasseFilters): Promise<Repasse[]>;
}

export interface RepasseFilters {
    hospital?: string;
    dataInicio?: string;
    dataFim?: string;
    status?: string;
}