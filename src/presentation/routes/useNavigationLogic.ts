import { useEffect, useState } from 'react';
import { useFinanceiroStore } from '@/core/stores/financeiroStore';

export const useNavigationLogic = () => {
    const [tabBarStyle] = useState({ display: 'flex' as const });
    const { cachedProducoes, cachedRepasses } = useFinanceiroStore();

    const getTabIcon = (routeName: string, focused: boolean): any => {
        let iconName: any;

        if (routeName === 'Dashboard') {
            iconName = focused ? 'bar-chart' : 'bar-chart-outline';
        } else if (routeName === 'ProducoesList') {
            iconName = focused ? 'medical' : 'medical-outline';
        } else if (routeName === 'RepassesList') {
            iconName = focused ? 'cash' : 'cash-outline';
        }

        return iconName;
    };

    const getProducoesBadge = (): number | undefined => {
        if (!cachedProducoes) return undefined;
        const pendentes = cachedProducoes.filter(p => p.status === 'pendente').length;
        return pendentes > 0 ? pendentes : undefined;
    };

    const getRepassesBadge = (): number | undefined => {
        if (!cachedRepasses) return undefined;
        const pendentes = cachedRepasses.filter(r => r.status === 'pendente' || r.status === 'processando').length;
        return pendentes > 0 ? pendentes : undefined;
    };

    return {
        tabBarStyle,
        getTabIcon,
        getProducoesBadge,
        getRepassesBadge,
    };
};