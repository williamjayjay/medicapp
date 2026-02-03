import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Repasse } from '@/core/data/repositories/repasse/types/repasse.type';
import { useFinanceiroStore } from '@/core/stores/financeiroStore';
import { formatCurrency, formatDate } from '@/core/utils/format.helpers';
import { getRepasseStatusColor, getRepasseStatusLabel } from '@/core/utils/status.helpers';
import { RepassesStackParamList } from '@/presentation/routes/navigation.types';

type RepasseDetailRouteProp = RouteProp<RepassesStackParamList, 'Detail'>;

export const RepasseDetailScreen = () => {
    const route = useRoute<RepasseDetailRouteProp>();
    const { repasseId } = route.params;
    const [repasse, setRepasse] = useState<Repasse | null>(null);
    const [loading, setLoading] = useState(true);
    const { cachedRepasses } = useFinanceiroStore();

    useEffect(() => {
        const loadRepasse = () => {
            if (cachedRepasses) {
                const found = cachedRepasses.find((r) => r.id === repasseId);
                setRepasse(found || null);
            }
            setLoading(false);
        };

        loadRepasse();
    }, [repasseId, cachedRepasses]);

    const calcularValorMedioProcedimento = () => {
        if (!repasse || repasse.numeroProcedimentos === 0) return 0;
        return repasse.valor / repasse.numeroProcedimentos;
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#1E40AF" />
                <Text style={styles.loadingText}>Carregando detalhes...</Text>
            </View>
        );
    }

    if (!repasse) {
        return (
            <View style={styles.centerContainer}>
                <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
                <Text style={styles.errorText}>Repasse não encontrado</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            {/* Header com Status */}
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Ionicons name="cash" size={48} color="#10B981" />
                </View>
                <Text style={styles.periodo}>{repasse.periodo}</Text>
                <Text style={styles.hospital}>{repasse.hospital}</Text>
                <View
                    style={[
                        styles.statusBadge,
                        { backgroundColor: getRepasseStatusColor(repasse.status) },
                    ]}
                >
                    <Text style={styles.statusText}>
                        {getRepasseStatusLabel(repasse.status)}
                    </Text>
                </View>
            </View>

            {/* Valor em Destaque */}
            <View style={styles.valorSection}>
                <Text style={styles.valorLabel}>Valor do Repasse</Text>
                <Text style={styles.valorText}>{formatCurrency(repasse.valor)}</Text>
            </View>

            {/* Cards de Estatísticas */}
            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Ionicons name="document-text" size={32} color="#3B82F6" />
                    <Text style={styles.statValue}>{repasse.numeroProcedimentos}</Text>
                    <Text style={styles.statLabel}>Procedimentos</Text>
                </View>

                <View style={styles.statCard}>
                    <Ionicons name="calculator" size={32} color="#8B5CF6" />
                    <Text style={styles.statValue}>
                        {formatCurrency(calcularValorMedioProcedimento())}
                    </Text>
                    <Text style={styles.statLabel}>Valor Médio</Text>
                </View>
            </View>

            {/* Informações do Repasse */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Informações do Repasse</Text>

                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="calendar" size={20} color="#10B981" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Data do Repasse</Text>
                            <Text style={styles.infoValue}>{formatDate(repasse.data)}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="time" size={20} color="#10B981" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Período de Referência</Text>
                            <Text style={styles.infoValue}>{repasse.periodo}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="business" size={20} color="#10B981" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Hospital</Text>
                            <Text style={styles.infoValue}>{repasse.hospital}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Ionicons name="finger-print" size={20} color="#10B981" />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>ID do Repasse</Text>
                            <Text style={styles.infoValue}>{repasse.id}</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Status Card */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Status do Repasse</Text>

                <View
                    style={[
                        styles.statusCard,
                        { borderLeftColor: getRepasseStatusColor(repasse.status) },
                    ]}
                >
                    <View style={styles.statusCardHeader}>
                        <Ionicons
                            name={
                                repasse.status === 'pago'
                                    ? 'checkmark-circle'
                                    : repasse.status === 'processando'
                                        ? 'sync'
                                        : repasse.status === 'pendente'
                                            ? 'time'
                                            : 'close-circle'
                            }
                            size={24}
                            color={getRepasseStatusColor(repasse.status)}
                        />
                        <Text
                            style={[
                                styles.statusCardTitle,
                                { color: getRepasseStatusColor(repasse.status) },
                            ]}
                        >
                            {getRepasseStatusLabel(repasse.status)}
                        </Text>
                    </View>
                    <Text style={styles.statusCardDescription}>
                        {repasse.status === 'pago' &&
                            'O repasse foi processado e o valor está disponível em sua conta.'}
                        {repasse.status === 'processando' &&
                            'O repasse está sendo processado e será creditado em breve.'}
                        {repasse.status === 'pendente' &&
                            'O repasse está pendente de aprovação e será processado no próximo ciclo.'}
                        {repasse.status === 'cancelado' &&
                            'O repasse foi cancelado. Entre em contato para mais informações.'}
                    </Text>
                </View>
            </View>

            {/* Composição do Repasse */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Composição do Repasse</Text>

                <View style={styles.composicaoCard}>
                    <View style={styles.composicaoRow}>
                        <Text style={styles.composicaoLabel}>Procedimentos Incluídos</Text>
                        <Text style={styles.composicaoValue}>{repasse.numeroProcedimentos}</Text>
                    </View>

                    <View style={styles.composicaoDivider} />

                    <View style={styles.composicaoRow}>
                        <Text style={styles.composicaoLabel}>Valor Bruto</Text>
                        <Text style={styles.composicaoValue}>{formatCurrency(repasse.valor)}</Text>
                    </View>

                    <View style={styles.composicaoDivider} />

                    <View style={styles.composicaoRow}>
                        <Text style={styles.composicaoLabel}>Valor Médio/Procedimento</Text>
                        <Text style={styles.composicaoValue}>
                            {formatCurrency(calcularValorMedioProcedimento())}
                        </Text>
                    </View>

                    <View style={styles.composicaoHighlight}>
                        <Text style={styles.composicaoHighlightLabel}>Total a Receber</Text>
                        <Text style={styles.composicaoHighlightValue}>
                            {formatCurrency(repasse.valor)}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Informações Adicionais */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Informações Adicionais</Text>

                <View style={styles.additionalInfoCard}>
                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="information-circle-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            Este repasse inclui todos os procedimentos confirmados do período referência.
                        </Text>
                    </View>

                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="shield-checkmark-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            Os valores são auditados e validados antes do processamento.
                        </Text>
                    </View>

                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="calendar-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            Repasses são realizados mensalmente no dia 15 de cada mês.
                        </Text>
                    </View>

                    <View style={styles.additionalInfoRow}>
                        <Ionicons name="help-circle-outline" size={20} color="#6B7280" />
                        <Text style={styles.additionalInfoText}>
                            Em caso de dúvidas, entre em contato com o departamento financeiro do hospital.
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
        backgroundColor: '#ECFDF5',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    periodo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
        textAlign: 'center',
        marginBottom: 4,
    },
    hospital: {
        fontSize: 16,
        color: '#6B7280',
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
        backgroundColor: '#10B981',
        padding: 24,
        alignItems: 'center',
    },
    valorLabel: {
        fontSize: 14,
        color: '#D1FAE5',
        marginBottom: 8,
    },
    valorText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    statsContainer: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
        marginTop: 8,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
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
        backgroundColor: '#ECFDF5',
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
    composicaoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    composicaoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    composicaoLabel: {
        fontSize: 14,
        color: '#6B7280',
    },
    composicaoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937',
    },
    composicaoDivider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 12,
    },
    composicaoHighlight: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 2,
        borderTopColor: '#10B981',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    composicaoHighlightLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
    },
    composicaoHighlightValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#10B981',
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