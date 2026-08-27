import * as Font from 'expo-font'
import { useEffect, useState } from 'react'

export default function useFonts() {
  const [fontsLoaded, setFontsLoaded] = useState(false)

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        // 'Custom-Font': require('../assets/fonts/Custom-Font.ttf'), // Adjust the path to your font file
        'Poppins-Regular': require('../assets/Poppins-Regular.ttf'),
        // 'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
      })
      setFontsLoaded(true)
    }

    loadFonts()
  }, [])

  return fontsLoaded
}
