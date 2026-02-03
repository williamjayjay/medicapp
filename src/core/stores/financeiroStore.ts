import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createMMKV } from 'react-native-mmkv';
import { Medico } from '@/core/data/repositories/medico/types/medico.type';
import { Producao } from '../data/repositories/producao/types/producao.type';
import { Repasse } from '../data/repositories/repasse/types/repasse.type';

export const storage = createMMKV();

const zustandStorage = {
    setItem: (name: string, value: string) => {
        return storage.set(name, value);
    },
    getItem: (name: string) => {
        const value = storage.getString(name);
        return value ?? null;
    },
    removeItem: (name: string) => {
        return storage.remove(name);
    },
};

interface FinanceiroStore {
    cachedMedico: Medico | null;
    cachedProducoes: Producao[] | null;
    cachedRepasses: Repasse[] | null;
    lastUpdated: number | null;

    setMedico: (data: Medico) => void;
    setProducoes: (data: Producao[]) => void;
    setRepasses: (data: Repasse[]) => void;

    getMedicoFromStorage: () => Medico | null;
    getProducoesFromStorage: () => Producao[] | null;
    getRepassesFromStorage: () => Repasse[] | null;

    clearCache: () => void;
}

const sortByDate = <T extends { data: string }>(items: T[]): T[] => {
    return [...items].sort((a, b) => {
        const dateA = new Date(a.data).getTime();
        const dateB = new Date(b.data).getTime();
        return dateB - dateA;
    });
};

export const useFinanceiroStore = create<FinanceiroStore>()(
    persist(
        (set, get) => ({
            cachedMedico: null,
            cachedProducoes: null,
            cachedRepasses: null,
            lastUpdated: null,

            setMedico: (data) => {
                set({
                    cachedMedico: data,
                    lastUpdated: Date.now(),
                });
            },

            setProducoes: (data) => {
                const sortedData = sortByDate(data);
                set({
                    cachedProducoes: sortedData,
                    lastUpdated: Date.now(),
                });
            },

            setRepasses: (data) => {
                const sortedData = sortByDate(data);
                set({
                    cachedRepasses: sortedData,
                    lastUpdated: Date.now(),
                });
            },

            getMedicoFromStorage: () => {
                return get().cachedMedico;
            },

            getProducoesFromStorage: () => {
                const producoes = get().cachedProducoes;
                if (!producoes) return null;
                return sortByDate(producoes);
            },

            getRepassesFromStorage: () => {
                const repasses = get().cachedRepasses;
                if (!repasses) return null;
                return sortByDate(repasses);
            },

            clearCache: () => {
                set({
                    cachedMedico: null,
                    cachedProducoes: null,
                    cachedRepasses: null,
                    lastUpdated: null,
                });
            },
        }),
        {
            name: 'financeiro-storage',
            storage: createJSONStorage(() => zustandStorage),
        }
    )
);