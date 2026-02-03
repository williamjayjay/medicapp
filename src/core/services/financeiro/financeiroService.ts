import { MedicoRepository } from "@/core/data/repositories/medico/medicoRepository";
import { Medico, ResumoFinanceiro } from "@/core/data/repositories/medico/types/medico.type";
import { ProducaoFilters } from "@/core/data/repositories/producao/interface/IProducoesRepository";
import { ProducoesRepository } from "@/core/data/repositories/producao/producoesRepository";
import { Producao } from "@/core/data/repositories/producao/types/producao.type";
import { RepasseFilters } from "@/core/data/repositories/repasse/interface/IRepassesRepository";
import { RepassesRepository } from "@/core/data/repositories/repasse/repassesRepository";
import { Repasse } from "@/core/data/repositories/repasse/types/repasse.type";
import { useFinanceiroStore } from "@/core/stores/financeiroStore";

class FinanceiroService {
    private medicoRepository: MedicoRepository;
    private producoesRepository: ProducoesRepository;
    private repassesRepository: RepassesRepository;

    constructor(
        medicoRepository: MedicoRepository,
        producoesRepository: ProducoesRepository,
        repassesRepository: RepassesRepository
    ) {
        this.medicoRepository = medicoRepository;
        this.producoesRepository = producoesRepository;
        this.repassesRepository = repassesRepository;
    }

    async getMedico(forceRefresh = false): Promise<Medico> {
        const store = useFinanceiroStore.getState();

        if (!forceRefresh && store.cachedMedico) {
            return store.cachedMedico;
        }

        try {
            const data = await this.medicoRepository.getMedico();
            store.setMedico(data);
            return data;
        } catch (error) {
            const cachedData = store.getMedicoFromStorage();
            if (cachedData) {
                return cachedData;
            }
            throw error;
        }
    }

    async getProducoes(filters?: ProducaoFilters, forceRefresh = false): Promise<Producao[]> {
        const store = useFinanceiroStore.getState();

        if (!forceRefresh && store.cachedProducoes && !filters) {
            return store.cachedProducoes;
        }

        try {
            const data = await this.producoesRepository.getProducoes(filters);
            if (!filters) {
                store.setProducoes(data);
            }
            return data;
        } catch (error) {
            const cachedData = store.getProducoesFromStorage();
            if (cachedData && !filters) {
                return cachedData;
            }
            throw error;
        }
    }

    async getRepasses(filters?: RepasseFilters, forceRefresh = false): Promise<Repasse[]> {
        const store = useFinanceiroStore.getState();

        if (!forceRefresh && store.cachedRepasses && !filters) {
            return store.cachedRepasses;
        }

        try {
            const data = await this.repassesRepository.getRepasses(filters);
            if (!filters) {
                store.setRepasses(data);
            }
            return data;
        } catch (error) {
            const cachedData = store.getRepassesFromStorage();
            if (cachedData && !filters) {
                return cachedData;
            }
            throw error;
        }
    }

    async getResumoFinanceiro(forceRefresh = false): Promise<ResumoFinanceiro> {
        try {
            const medico = await this.getMedico(forceRefresh);

            const resumo: ResumoFinanceiro = {
                totalProduzido: medico.totalProduzido,
                totalRepassado: medico.totalRepassado,
                saldoPendente: medico.totalProduzido - medico.totalRepassado,
                percentualRepassado: medico.totalProduzido > 0
                    ? (medico.totalRepassado / medico.totalProduzido) * 100
                    : 0,
            };

            return resumo;
        } catch (error) {
            throw error;
        }
    }

    async getHospitais(): Promise<string[]> {
        try {
            const producoes = await this.getProducoes();
            const hospitaisSet = new Set(producoes.map(p => p.hospital));
            return Array.from(hospitaisSet).sort();
        } catch (error) {
            throw error;
        }
    }
}

export { FinanceiroService };