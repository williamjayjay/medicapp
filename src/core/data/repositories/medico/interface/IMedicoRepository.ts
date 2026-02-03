import { Medico } from '../types/medico.type';

export interface IMedicoRepository {
    getMedico(): Promise<Medico>;
}