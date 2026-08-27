import { View } from 'react-native'
import LottieAnimation from '../LottieAnimation'

const SplashScreenAnimation = ({
  onAnimationComplete,
}: {
  onAnimationComplete: () => void
}) => {
  return (
    <View
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
      }}
    >
      <LottieAnimation
        source={require('../../assets/loadingAnimation.json')} // Replace with your image URL or require a local image
        autoPlay={true}
        style={{
          height: 300,
          width: 300,
        }}
        loop={false}
        onComplete={onAnimationComplete}
      />
    </View>
  )
}

export default SplashScreenAnimation
