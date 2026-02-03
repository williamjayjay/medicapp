import { StatusBar, View } from 'react-native'
import FlashMessage from 'react-native-flash-message'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { AppRoute } from '@/presentation/routes/route'
import { OfflineHeader } from '@/presentation/components/OfflineHeader/OfflineHeader'
import { useAppController } from '@/presentation/hooks/useAppController'

export default function App() {
  const {
    isHydrated,
    topOffset,
    onLayoutRootView,
  } = useAppController()


  if (!isHydrated) {
    return null
  }

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, }} onLayout={onLayoutRootView} >
        <OfflineHeader />

        <AppRoute />

        <FlashMessage
          position={{
            top: topOffset,
            left: 0,
            right: 0,
          }}
          floating
        />

        <StatusBar
          barStyle={'light-content'}
          backgroundColor="transparent"
          translucent
        />
      </View>
    </SafeAreaProvider>
  )
}
