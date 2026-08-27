// import SplashScreenAnimation from 'app/components/SplashScreen'
import { NativeNavigation } from '../../packages/app/navigation/native'
import { Provider } from '../../packages/app/provider'
// import * as SplashScreen from 'expo-splash-screen'
// import { useCallback, useEffect, useState } from 'react'
import { View } from 'react-native'
import useFonts from 'app/hooks/useFont'
// Keep the splash screen visible while we fetch resources
// SplashScreen.preventAutoHideAsync()
import './global.css'

export default function App() {
  const fontsLoaded = useFonts()
  // const [appIsReady, setAppIsReady] = useState(false)

  // useEffect(() => {
  //   async function prepare() {
  //     try {
  //       // Pre-load fonts, make any API calls you need to do here
  //       // Artificially delay for two seconds to simulate a slow loading
  //       // experience. Please remove this if you copy and paste the code!
  //       await new Promise((resolve) => setTimeout(resolve, 2000))
  //     } catch (e) {
  //       console.warn(e)
  //     } finally {
  //       // Tell the application to render
  //       setAppIsReady(true)
  //     }
  //   }

  //   prepare()
  // }, [])

  // const onLayoutRootView = useCallback(async () => {
  //   if (appIsReady) {
  //     // This tells the splash screen to hide immediately! If we call this after
  //     // `setAppIsReady`, then we may see a blank screen while the app is
  //     // loading its initial state and rendering its first pixels. So instead,
  //     // we hide the splash screen once we know the root view has already
  //     // performed layout.
  //     await SplashScreen.hideAsync()
  //   }
  // }, [appIsReady])

  // if (!appIsReady) {
  //   return (
  //     <View
  //       style={{
  //         display: 'flex',
  //         justifyContent: 'center',
  //         alignItems: 'center',
  //         width: 'auto',
  //         height: 'auto',
  //       }}
  //     >
  //       {/* <SplashScreenAnimation /> */}
  //     </View>
  //   )
  // }

  if (!fontsLoaded) {
    return null // Optionally, return a loading screen here
  }

  return (
    <Provider>
      <NativeNavigation />
    </Provider>
  )
}
