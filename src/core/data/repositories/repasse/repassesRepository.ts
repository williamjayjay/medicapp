import { Repasse } from './types/repasse.type';
import { IRepassesRepository, RepasseFilters } from './interface/IRepassesRepository';
import { createClientHttpWithUrl } from '@/core/services/client-http';
import { handleError } from '@/core/utils/handleError';

class RepassesRepository implements IRepassesRepository {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getRepasses(filters?: RepasseFilters): Promise<Repasse[]> {
    try {
      const client = createClientHttpWithUrl(this.baseUrl);

      // Construir query params para filtros
      const params = new URLSearchParams();
      if (filters?.hospital) {
        params.append('hospital', filters.hospital);
      }
      if (filters?.status) {
        params.append('status', filters.status);
      }

      const queryString = params.toString();
      const url = queryString ? `/repasses?${queryString}` : '/repasses';

      const response = await client.get<Repasse[]>(url, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      let data = response.data;

      // Filtros de data (client-side)
      if (filters?.dataInicio || filters?.dataFim) {
        data = data.filter(repasse => {
          const repasseDate = new Date(repasse.data);
          if (filters.dataInicio && repasseDate < new Date(filters.dataInicio)) {
            return false;
          }
          if (filters.dataFim && repasseDate > new Date(filters.dataFim)) {
            return false;
          }
          return true;
        });
      }

      return data;
    } catch (error) {
      console.log('error--', error)
      throw handleError(error);
    }
  }
}

export { RepassesRepository };