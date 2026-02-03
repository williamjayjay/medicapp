import { Medico } from './types/medico.type';
import { IMedicoRepository } from './interface/IMedicoRepository';
import { createClientHttpWithUrl } from '@/core/services/client-http';
import { handleError } from '@/core/utils/handleError';

class MedicoRepository implements IMedicoRepository {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getMedico(): Promise<Medico> {
    try {
      const client = createClientHttpWithUrl(this.baseUrl);
      const response = await client.get<Medico>('/medico', {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  }
}

export { MedicoRepository };