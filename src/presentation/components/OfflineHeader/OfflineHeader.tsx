import { OFFLINE_HEADER_HEIGHT } from '@/core/constants/sizes'
import { useNetworkStatus } from '@/presentation/hooks/useNetworkStatus'
import { View, Text, StyleSheet, Platform } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
export function OfflineHeader() {
    const { isOffline } = useNetworkStatus()

    if (!isOffline) return null

    return (
        <View style={[styles.container, { paddingTop: Platform.OS === 'ios' ? 40 : 24 }]}>
            <View style={styles.content}>

                <MaterialIcons name="wifi-off" size={16} color="#fff" />

                <Text style={styles.text}>
                    Sem conexão com a internet
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: Platform.OS === 'ios' ? OFFLINE_HEADER_HEIGHT + 16 : OFFLINE_HEADER_HEIGHT,
        backgroundColor: '#d9534f',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 8,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    text: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
})
