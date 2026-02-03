import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    RefreshControl,
    ActivityIndicator,
    TouchableOpacity,
    Modal,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MedicoRepository } from '@/core/data/repositories/medico/medicoRepository';
import { ProducoesRepository } from '@/core/data/repositories/producao/producoesRepository';
import { RepasseFilters } from '@/core/data/repositories/repasse/interface/IRepassesRepository';
import { RepassesRepository } from '@/core/data/repositories/repasse/repassesRepository';
import { Repasse } from '@/core/data/repositories/repasse/types/repasse.type';
import { FinanceiroService } from '@/core/services/financeiro/financeiroService';
import { formatDate, formatCurrency } from '@/core/utils/format.helpers';
import { getRepasseStatusColor, getRepasseStatusLabel } from '@/core/utils/status.helpers';
import { RepassesStackParamList } from '@/presentation/routes/navigation.types';


const EXPO_PUBLIC_API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

type NavigationProp = NativeStackNavigationProp<RepassesStackParamList, 'List'>;

export const RepassesScreen = () => {
    const navigation = useNavigation<NavigationProp>();
    const [repasses, setRepasses] = useState<Repasse[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showFilters, setShowFilters] = useState(false);
    const [hospitais, setHospitais] = useState<string[]>([]);

    // Filtros
    const [selectedHospital, setSelectedHospital] = useState<string>('');
    const [selectedStatus, setSelectedStatus] = useState<string>('');
    const [dataInicio, setDataInicio] = useState<string>('');
    const [dataFim, setDataFim] = useState<string>('');

    const financeiroService = new FinanceiroService(
        new MedicoRepository(EXPO_PUBLIC_API_BASE_URL),
        new ProducoesRepository(EXPO_PUBLIC_API_BASE_URL),
        new RepassesRepository(EXPO_PUBLIC_API_BASE_URL)
    );

    const loadData = async (forceRefresh = false) => {
        try {
            setError(null);

            const filters: RepasseFilters = {};
            if (selectedHospital) filters.hospital = selectedHospital;
            if (selectedStatus) filters.status = selectedStatus;
            if (dataInicio) filters.dataInicio = dataInicio;
            if (dataFim) filters.dataFim = dataFim;

            const hasFilters = Object.keys(filters).length > 0;
            const data = await financeiroService.getRepasses(hasFilters ? filters : undefined, forceRefresh);
            setRepasses(data);

            // Carregar lista de hospitais para o filtro
            if (!hasFilters) {
                const hospitaisList = await financeiroService.getHospitais();
                setHospitais(hospitaisList);
            }
        } catch (err) {
            setError('Erro ao carregar repasses');
            console.error(err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        if (!loading) {
            loadData();
        }
    }, [selectedHospital, selectedStatus, dataInicio, dataFim]);

    const onRefresh = () => {
        setRefreshing(true);
        loadData(true);
    };

    const clearFilters = () => {
        setSelectedHospital('');
        setSelectedStatus('');
        setDataInicio('');
        setDataFim('');
    };

    const hasActiveFilters = selectedHospital || selectedStatus || dataInicio || dataFim;

    const calcularTotalRepasses = () => {
        return repasses.reduce((total, repasse) => total + repasse.valor, 0);
    };

    const renderRepasseItem = ({ item }: { item: Repasse }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { repasseId: item.id })}
        >
            <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                    <Ionicons name="cash" size={24} color="#10B981" />
                    <View style={styles.cardHeaderText}>
                        <Text style={styles.periodo}>{item.periodo}</Text>
                        <Text style={styles.hospital}>{item.hospital}</Text>
                    </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getRepasseStatusColor(item.status) }]}>
                    <Text style={styles.statusText}>{getRepasseStatusLabel(item.status)}</Text>
                </View>
            </View>

            <View style={styles.cardBody}>
                <View style={styles.infoRow}>
                    <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                    <Text style={styles.infoText}>Data: {formatDate(item.data)}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Ionicons name="document-text-outline" size={16} color="#6B7280" />
                    <Text style={styles.infoText}>{item.numeroProcedimentos} procedimentos</Text>
                </View>
            </View>

            <View style={styles.cardFooter}>
                <Text style={styles.valor}>{formatCurrency(item.valor)}</Text>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </View>
        </TouchableOpacity>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Ionicons name="wallet-outline" size={64} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Nenhum repasse encontrado</Text>
            {hasActiveFilters && (
                <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
                    <Text style={styles.clearFiltersText}>Limpar Filtros</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    const renderFiltersModal = () => (
        <Modal
            visible={showFilters}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setShowFilters(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Filtros</Text>
                        <TouchableOpacity onPress={() => setShowFilters(false)}>
                            <Ionicons name="close" size={24} color="#1F2937" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.modalBody}>
                        {/* Filtro de Hospital */}
                        <View style={styles.filterSection}>
                            <Text style={styles.filterLabel}>Hospital</Text>
                            <TouchableOpacity
                                style={styles.filterButton}
                                onPress={() => setSelectedHospital('')}
                            >
                                <Text style={!selectedHospital ? styles.filterButtonTextActive : styles.filterButtonText}>
                                    Todos
                                </Text>
                            </TouchableOpacity>
                            {hospitais.map((hospital) => (
                                <TouchableOpacity
                                    key={hospital}
                                    style={styles.filterButton}
                                    onPress={() => setSelectedHospital(hospital)}
                                >
                                    <Text style={selectedHospital === hospital ? styles.filterButtonTextActive : styles.filterButtonText}>
                                        {hospital}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Filtro de Status */}
                        <View style={styles.filterSection}>
                            <Text style={styles.filterLabel}>Status</Text>
                            {['', 'pago', 'processando', 'pendente', 'cancelado'].map((status) => (
                                <TouchableOpacity
                                    key={status}
                                    style={styles.filterButton}
                                    onPress={() => setSelectedStatus(status)}
                                >
                                    <Text style={selectedStatus === status ? styles.filterButtonTextActive : styles.filterButtonText}>
                                        {status ? getRepasseStatusLabel(status as any) : 'Todos'}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    <View style={styles.modalFooter}>
                        {hasActiveFilters && (
                            <TouchableOpacity
                                style={styles.clearButton}
                                onPress={() => {
                                    clearFilters();
                                    setShowFilters(false);
                                }}
                            >
                                <Text style={styles.clearButtonText}>Limpar Filtros</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            style={styles.applyButton}
                            onPress={() => setShowFilters(false)}
                        >
                            <Text style={styles.applyButtonText}>Aplicar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#1E40AF" />
                <Text style={styles.loadingText}>Carregando repasses...</Text>
            </View>
        );
    }

    if (error && repasses.length === 0) {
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
        <View style={styles.container}>
            {/* Header com filtros */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Text style={styles.headerTitle}>Repasses</Text>
                    <Text style={styles.headerSubtitle}>
                        {repasses.length} repasses • {formatCurrency(calcularTotalRepasses())}
                    </Text>
                </View>
                <TouchableOpacity
                    style={[styles.filterIconButton, hasActiveFilters && styles.filterIconButtonActive]}
                    onPress={() => setShowFilters(true)}
                >
                    <Ionicons name="filter" size={24} color={hasActiveFilters ? "#FFFFFF" : "#10B981"} />
                    {hasActiveFilters && <View style={styles.filterBadge} />}
                </TouchableOpacity>
            </View>

            {/* Lista de repasses */}
            <FlatList
                data={repasses}
                renderItem={renderRepasseItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={renderEmptyState}
            />

            {/* Modal de filtros */}
            {renderFiltersModal()}
        </View>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    headerLeft: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    filterIconButton: {
        padding: 8,
        borderRadius: 8,
        backgroundColor: '#ECFDF5',
        position: 'relative',
    },
    filterIconButtonActive: {
        backgroundColor: '#10B981',
    },
    filterBadge: {
        position: 'absolute',
        top: 4,
        right: 4,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    cardHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 1,
    },
    cardHeaderText: {
        marginLeft: 12,
        flex: 1,
    },
    periodo: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
    hospital: {
        fontSize: 14,
        color: '#6B7280',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    cardBody: {
        marginBottom: 12,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    infoText: {
        marginLeft: 8,
        fontSize: 14,
        color: '#6B7280',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    valor: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#10B981',
    },
    emptyContainer: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyTitle: {
        marginTop: 16,
        fontSize: 18,
        fontWeight: '600',
        color: '#6B7280',
    },
    clearFiltersButton: {
        marginTop: 16,
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#10B981',
        borderRadius: 8,
    },
    clearFiltersText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '80%',
        paddingBottom: 48
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    modalBody: {
        padding: 20,
    },
    filterSection: {
        marginBottom: 24,
    },
    filterLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 12,
    },
    filterButton: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        marginBottom: 8,
    },
    filterButtonText: {
        fontSize: 14,
        color: '#6B7280',
    },
    filterButtonTextActive: {
        fontSize: 14,
        color: '#10B981',
        fontWeight: '600',
    },
    modalFooter: {
        flexDirection: 'row',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        gap: 12,
    },
    clearButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#10B981',
        alignItems: 'center',
    },
    clearButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#10B981',
    },
    applyButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        backgroundColor: '#10B981',
        alignItems: 'center',
    },
    applyButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});