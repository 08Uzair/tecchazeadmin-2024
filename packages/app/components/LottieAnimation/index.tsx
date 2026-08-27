import { useEffect, useState } from 'react'
import { Platform } from 'react-native'
// "splash": {
//   "image": "./logo.png",
//   "resizeMode": "contain",
//   "backgroundColor": "white"
// },

type LottieAnimationProps = {
  source: string
  loop?: boolean
  autoPlay?: boolean
  style?: {
    height?: number
    width?: number
  }
  onComplete?: () => void
}

const LottieAnimation = ({
  source,
  loop,
  autoPlay,
  style,
  onComplete,
}: LottieAnimationProps) => {
  const [Lottie, setLottie] = useState<any>(null)
  const [LottieView, setLottieView] = useState<any>(null)

  useEffect(() => {
    if (Platform.OS === 'web') {
      const lottie = require('lottie-react')
      setLottie(() => lottie.default) // Assign the default export to Lottie
    } else {
      const lottieView = require('lottie-react-native')
      setLottieView(() => lottieView.default) // Assign the default export to LottieView
    }
  }, [])

  if (Platform.OS === 'web') {
    if (!Lottie) {
      return null // or return a loading indicator if you prefer
    }

    return (
      <Lottie
        animationData={source}
        loop={loop}
        autoPlay={autoPlay}
        style={style}
        onComplete={onComplete}
      />
    )
  } else {
    if (!LottieView) {
      return null // or return a loading indicator if you prefer
    }

    return (
      <LottieView
        source={source}
        loop={loop}
        autoPlay={autoPlay}
        style={style}
        onAnimationFinish={onComplete}
      />
    )
  }
}

export default LottieAnimation
