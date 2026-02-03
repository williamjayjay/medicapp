import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useFinanceiroStore } from '@/core/stores/financeiroStore';
import { formatCurrency, formatDateTime } from '@/core/utils/format.helpers';
import { getProducaoStatusColor, getProducaoStatusLabel } from '@/core/utils/status.helpers';
import { Producao } from '@/core/data/repositories/producao/types/producao.type';
import { ProducoesStackParamList } from '@/presentation/routes/navigation.types';

type ProducaoDetailRouteProp = RouteProp<ProducoesStackParamList, 'Detail'>;

export const ProducaoDetailScreen = () => {
    const route = useRoute<ProducaoDetailRouteProp>();
    const { producaoId } = route.params;
    const [producao, setProducao] = useState<Producao | null>(null);
    const [loading, setLoading] = useState(true);
    const { cachedProducoes } = useFinanceiroStore();

    useEffect(() => {
        const loadProducao = () => {
            if (cachedProducoes) {
                const found = cachedProducoes.find((p) => p.id === producaoId);
                setProducao(found || null);
            }
            setLoading(false);
        };

        loadProducao();
    }, [producaoId, cachedProducoes]);

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#1E40AF" />
                <Text style={styles.loadingText}>Carregando detalhes...</Text>
            </View>
        );
    }

    if (!producao) {
        return (
            <View style={styles.centerContainer}>
                <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
                <Text style={styles.errorText}>Produção não encontrada</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            {/* Header com Status */}
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Ionicons name="medical" size={48} color="#1E40AF" />
                </View>
                <Text style={styles.procedimento}>{producao.procedimento}</Text>
                <View
                    style={[
                        styles.statusBadge,
                        { backgroundColor: getProducaoStatusColor(producao.status) },
                    ]}
                >
                    <Text style={styles.statusText}>
                        {getProducaoStatusLabel(producao.status)}
                    </Text>
                </View>
            </View>

            {/* Valor em Destaque */}
            <View style={styles.valorSection}>
                <Text style={styles.valorLabel}>Valor do Procedimento</Text>
                <Text style={styles.valorText}>{formatCurrency(producao.valor)}</Text>
            </View>

            {/* Informações da Produção */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Informações do Procedimento</Text>

                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="calendar" size={20} color="#1E40AF" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Data e Horário</Text>
                            <Text style={styles.infoValue}>{formatDateTime(producao.data)}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="business" size={20} color="#1E40AF" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Hospital</Text>
                            <Text style={styles.infoValue}>{producao.hospital}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="person" size={20} color="#1E40AF" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Paciente</Text>
                            <Text style={styles.infoValue}>{producao.paciente}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="finger-print" size={20} color="#1E40AF" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>ID da Produção</Text>
                            <Text style={styles.infoValue}>{producao.id}</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Status Card */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Status do Procedimento</Text>

                <View
                    style={[
                        styles.statusCard,
                        { borderLeftColor: getProducaoStatusColor(producao.status) },
                    ]}
                >
                    <View style={styles.statusCardHeader}>
                        <Ionicons
                            name={
                                producao.status === 'confirmada'
                                    ? 'checkmark-circle'
                                    : producao.status === 'pendente'
                                        ? 'time'
                                        : 'close-circle'
                            }
                            size={24}
                            color={getProducaoStatusColor(producao.status)}
                        />
                        <Text
                            style={[
                                styles.statusCardTitle,
                                { color: getProducaoStatusColor(producao.status) },
                            ]}
                        >
                            {getProducaoStatusLabel(producao.status)}
                        </Text>
                    </View>
                    <Text style={styles.statusCardDescription}>
                        {producao.status === 'confirmada' &&
                            'O procedimento foi confirmado e entrará no próximo repasse.'}
                        {producao.status === 'pendente' &&
                            'O procedimento está aguardando confirmação do hospital.'}
                        {producao.status === 'cancelada' &&
                            'O procedimento foi cancelado e não será incluído nos repasses.'}
                    </Text>
                </View>
            </View>

            {/* Informações Adicionais */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Informações Adicionais</Text>

                <View style={styles.additionalInfoCard}>
                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="information-circle-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            Esta produção será incluída no repasse mensal caso esteja confirmada.
                        </Text>
                    </View>

                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="cash-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            O valor exibido é o montante bruto antes de descontos e taxas.
                        </Text>
                    </View>

                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="calendar-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            Repasses são processados no dia 15 de cada mês.
                        </Text>
                    </View>
                </View>
            </View>

            {/* Espaçamento inferior */}
            <View style={{ height: 40 }} />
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
    header: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    procedimento: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
        textAlign: 'center',
        marginBottom: 12,
    },
    statusBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 16,
    },
    statusText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    valorSection: {
        backgroundColor: '#1E40AF',
        padding: 24,
        alignItems: 'center',
    },
    valorLabel: {
        fontSize: 14,
        color: '#BFDBFE',
        marginBottom: 8,
    },
    valorText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 12,
    },
    infoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    infoContent: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 16,
    },
    statusCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    statusCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    statusCardTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 8,
    },
    statusCardDescription: {
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },
    additionalInfoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    additionalInfoRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    additionalInfoText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },
});