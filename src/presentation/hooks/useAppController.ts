import * as React from 'react'
import { Platform } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { OFFLINE_HEADER_HEIGHT } from '@/core/constants/sizes'
import { useNetworkStatus } from '@/presentation/hooks/useNetworkStatus'
import { useFinanceiroStore } from '@/core/stores/financeiroStore'

SplashScreen.preventAutoHideAsync()

const HYDRATION_TIMEOUT = 3000

export function useAppController() {
    const { isOffline } = useNetworkStatus()
    const [isHydrated, setIsHydrated] = React.useState(false)

    React.useEffect(() => {
        let isMounted = true
        let hasCompleted = false

        const completeHydration = (reason: string) => {
            if (hasCompleted) return
            hasCompleted = true

            if (isMounted) {
                setIsHydrated(true)
            }
        }

        const safetyTimeout = setTimeout(() => {
            completeHydration('TIMEOUT')
        }, HYDRATION_TIMEOUT)

        try {
            const hasAlreadyHydrated = useFinanceiroStore.persist?.hasHydrated?.()

            if (hasAlreadyHydrated) {
                completeHydration('ALREADY_HYDRATED')
                clearTimeout(safetyTimeout)
                return
            }


            const unsubscribe = useFinanceiroStore.persist?.onFinishHydration?.(() => {
                completeHydration('HYDRATED')
                clearTimeout(safetyTimeout)
            })

            return () => {
                clearTimeout(safetyTimeout)
                unsubscribe?.()
            }
        } catch (error) {
            completeHydration('ERROR')
            clearTimeout(safetyTimeout)
        }

        return () => {
            isMounted = false
            clearTimeout(safetyTimeout)
        }
    }, [])

    const onLayoutRootView = React.useCallback(async () => {
        if (isHydrated) {
            try {
                await SplashScreen.hideAsync()
            } catch (error) {
            }
        }
    }, [isHydrated])

    const topOffset =
        Platform.OS === 'android'
            ? isOffline
                ? OFFLINE_HEADER_HEIGHT
                : 16
            : isOffline
                ? OFFLINE_HEADER_HEIGHT + 16
                : 35

    return {
        isHydrated,
        topOffset,
        onLayoutRootView,
    }
}