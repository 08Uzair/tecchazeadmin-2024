import { signOut } from 'app/auth/firebase'
import { useAuth } from 'app/auth/firebase/use-auth'
import BackgroundImage from 'app/components/BackgroundImage'
import { useToast } from 'app/design/Toast'
import { Platform, Pressable } from 'react-native'
import { SolitoImage } from 'solito/image'
import { Text, View } from 'react-native'
import { useRouter } from 'solito/router'
import left_arrow from '../../assets/left_arrow.png'
import upperSvg from '../../assets/uppersvg.png'

export function ProfileButton() {
  const { showToast } = useToast()
  const auth = useAuth()
  const router = useRouter()

  return (
    <>
      <View className="flex-1 px-[20px]">
        <BackgroundImage
          style={{
            opacity: 0.4,
          }}
          src={upperSvg}
          fill
          resizeMode="cover"
          alt="task-card-icon"
        />
        {/* Header */}
        <View className="flex w-full flex-row items-center justify-between py-[20px] ">
          <Pressable
            onPress={() =>
              Platform.OS === 'web' ? router.push('/') : router.back()
            }
            backgroundColor={'transparent'}
            padding={0}
            margin={0}
            borderWidth={0}
            pressStyle={{ backgroundColor: 'transparent' }}
            hoverStyle={{ backgroundColor: 'transparent' }}
          >
            <SolitoImage
              src={left_arrow}
              height={40}
              width={40}
              alt="menu icon"
            />
          </Pressable>
        </View>

        <View className="flex flex-col items-center justify-between">
          <Text>Email - {(auth as unknown as { email: string })?.email}</Text>
          <Pressable
            onPress={() => {
              showToast(`Logged Out`, 'success', 'bottom-right')

              setTimeout(() => {
                signOut()
              }, 3000)
            }}
          >
            <Text>Logout</Text>
          </Pressable>
        </View>
      </View>
    </>
  )
}
