import { Producao } from './types/producao.type';
import { IProducoesRepository, ProducaoFilters } from './interface/IProducoesRepository';
import { createClientHttpWithUrl } from '@/core/services/client-http';
import { handleError } from '@/core/utils/handleError';

class ProducoesRepository implements IProducoesRepository {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getProducoes(filters?: ProducaoFilters): Promise<Producao[]> {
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
      const url = queryString ? `/producoes?${queryString}` : '/producoes';

      const response = await client.get<Producao[]>(url, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      let data = response.data;

      // Filtros de data (client-side para json-server simples)
      if (filters?.dataInicio || filters?.dataFim) {
        data = data.filter(producao => {
          const producaoDate = new Date(producao.data);
          if (filters.dataInicio && producaoDate < new Date(filters.dataInicio)) {
            return false;
          }
          if (filters.dataFim && producaoDate > new Date(filters.dataFim)) {
            return false;
          }
          return true;
        });
      }

      return data;
    } catch (error) {
      throw handleError(error);
    }
  }
}

export { ProducoesRepository };