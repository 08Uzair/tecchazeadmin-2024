import { NavigationProp } from '@react-navigation/native'
import { useAuth } from 'app/auth/firebase/use-auth'
import CustomGridView from 'app/components/Carousel'
import Navigator from 'app/components/Navigator'
import { useState } from 'react'
import { View } from 'react-native'

type HomeScreenProps = {
  navigation: NavigationProp<any>
}

export function HomeScreen({ navigation }: HomeScreenProps) {
  const [splashLoaded, setSplashLoaded] = useState(false)
  const auth = useAuth()

  // if (!splashLoaded) {
  //   return (
  //     <SplashScreenAnimation
  //       onAnimationComplete={() => setSplashLoaded(true)}
  //     />
  //   )
  // }

  // if (!auth) {
  //   return <Text>Loading...</Text>
  // }

  return (
    <>
      <Navigator navigation={navigation} />
      <View className="font-poppins flex-1 px-[20px] lg:mt-10">
        <View style={{ flex: 1, borderRadius: 10, overflow: 'hidden' }}>
          <CustomGridView />
        </View>
      </View>
    </>
  )
}
