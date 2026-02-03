import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    ActivityIndicator,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MedicoRepository } from '@/core/data/repositories/medico/medicoRepository';
import { ResumoFinanceiro } from '@/core/data/repositories/medico/types/medico.type';
import { formatCurrency, formatPercentage } from '@/core/utils/format.helpers';
import { FinanceiroService } from '@/core/services/financeiro/financeiroService';
import { ProducoesRepository } from '@/core/data/repositories/producao/producoesRepository';
import { RepassesRepository } from '@/core/data/repositories/repasse/repassesRepository';

const EXPO_PUBLIC_API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

console.log('---EXPO_PUBLIC_API_BASE_URL', EXPO_PUBLIC_API_BASE_URL)

export const DashboardScreen = () => {
    const [resumo, setResumo] = useState<ResumoFinanceiro | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const financeiroService = new FinanceiroService(
        new MedicoRepository(EXPO_PUBLIC_API_BASE_URL),
        new ProducoesRepository(EXPO_PUBLIC_API_BASE_URL),
        new RepassesRepository(EXPO_PUBLIC_API_BASE_URL)
    );

    const loadData = async (forceRefresh = false) => {
        try {
            setError(null);
            const data = await financeiroService.getResumoFinanceiro(forceRefresh);
            setResumo(data);
        } catch (err) {
            setError('Erro ao carregar resumo financeiro');
            console.error(err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadData(true);
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#1E40AF" />
                <Text style={styles.loadingText}>Carregando...</Text>
            </View>
        );
    }

    if (error && !resumo) {
        return (
            <View style={styles.centerContainer}>
                <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={() => loadData(true)}>
                    <Text style={styles.retryButtonText}>Tentar Novamente</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            {/* Header com informações do médico */}
            <View style={styles.header}>
                <Ionicons name="person-circle-outline" size={48} color="#1E40AF" />
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>Bem-vindo!</Text>
                    <Text style={styles.headerSubtitle}>Seu painel financeiro</Text>
                </View>
            </View>

            {/* Cards de resumo */}
            {resumo && (
                <View style={styles.cardsContainer}>
                    {/* Total Produzido */}
                    <View style={[styles.card, styles.cardProduced]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="trending-up" size={24} color="#FFFFFF" />
                            <Text style={styles.cardLabel}>Total Produzido</Text>
                        </View>
                        <Text style={styles.cardValue}>
                            {formatCurrency(resumo.totalProduzido)}
                        </Text>
                    </View>

                    {/* Total Repassado */}
                    <View style={[styles.card, styles.cardTransferred]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="cash" size={24} color="#FFFFFF" />
                            <Text style={styles.cardLabel}>Total Repassado</Text>
                        </View>
                        <Text style={styles.cardValue}>
                            {formatCurrency(resumo.totalRepassado)}
                        </Text>
                    </View>

                    {/* Saldo Pendente */}
                    <View style={[styles.card, styles.cardPending]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="time" size={24} color="#FFFFFF" />
                            <Text style={styles.cardLabel}>Saldo Pendente</Text>
                        </View>
                        <Text style={styles.cardValue}>
                            {formatCurrency(resumo.saldoPendente)}
                        </Text>
                    </View>

                    {/* Percentual Repassado */}
                    <View style={[styles.card, styles.cardPercentage]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="pie-chart" size={24} color="#FFFFFF" />
                            <Text style={styles.cardLabel}>Percentual Repassado</Text>
                        </View>
                        <Text style={styles.cardValue}>
                            {formatPercentage(resumo.percentualRepassado)}
                        </Text>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${resumo.percentualRepassado}%` },
                                ]}
                            />
                        </View>
                    </View>
                </View>
            )}

            {/* Info Footer */}
            <View style={styles.footer}>
                <Ionicons name="information-circle-outline" size={20} color="#6B7280" />
                <Text style={styles.footerText}>
                    Arraste para baixo para atualizar os dados
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        padding: 20,
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#6B7280',
    },
    errorText: {
        marginTop: 12,
        fontSize: 16,
        color: '#EF4444',
        textAlign: 'center',
    },
    retryButton: {
        marginTop: 20,
        backgroundColor: '#1E40AF',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    headerInfo: {
        marginLeft: 12,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    cardsContainer: {
        padding: 16,
    },
    card: {
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardProduced: {
        backgroundColor: '#1E40AF',
    },
    cardTransferred: {
        backgroundColor: '#10B981',
    },
    cardPending: {
        backgroundColor: '#F59E0B',
    },
    cardPercentage: {
        backgroundColor: '#8B5CF6',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    cardLabel: {
        fontSize: 14,
        color: '#FFFFFF',
        marginLeft: 8,
        fontWeight: '600',
    },
    cardValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    progressBar: {
        marginTop: 12,
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        marginBottom: 20,
    },
    footerText: {
        marginLeft: 8,
        fontSize: 14,
        color: '#6B7280',
    },
});