import { signInWithGoogle } from 'app/auth/firebase'
import BackgroundImage from 'app/components/BackgroundImage'
import { useToast } from 'app/design/Toast'
import { useEffect, useState } from 'react'
import {
  Keyboard,
  Platform,
  Pressable,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { SolitoImage } from 'solito/image'
import GoogleIcon from '../../assets/GoogleIcon.png'
import logo from '../../assets/logo.png'
import bgImage from '../../assets/uppersvg.png'
import { SignInComp } from './SignIn'
import { SignUpComp } from './SignUp'
import { useAuth } from './use-auth'

export function AuthGate({
  children,
}: {
  children: React.ReactNode | ((user: { uid: string }) => React.ReactNode)
}) {
  const auth = useAuth()
  const { showToast } = useToast()
  const [userState, setUserState] = useState('signIn')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (auth !== undefined) {
      setTimeout(() => setLoading(false), 3000)
    }
  }, [auth])
  // console.log('-----loading', loading, auth)

  if (loading) {
    // Show some loading state (could be a spinner, or nothing)
    return (
      <View className="flex h-full w-full items-center justify-center">
        <Text className="text-white">.</Text>
      </View>
    )
  }

  if (!auth) {
    return (
      <View className="h-full w-full">
        <View
          style={{
            flex: 1,
            backgroundColor: 'black',
            justifyContent: 'center',
          }}
        >
          <BackgroundImage
            src={bgImage}
            resizeMode="cover"
            alt="task-card-icon"
          />
          <TouchableWithoutFeedback
            onPress={Platform.OS === 'web' ? () => {} : Keyboard.dismiss}
          >
            <View className="relative flex h-full w-full items-center justify-center p-5">
              <SolitoImage
                src={logo}
                style={{ height: 100, width: 100, marginBottom: 70 }}
                alt="logo"
              />
              {userState === 'signIn' ? (
                <SignInComp />
              ) : (
                <SignUpComp setUserState={setUserState} />
              )}

              <Text className="text-white">
                {userState === 'signIn'
                  ? ' Not a member?'
                  : 'Already a member?'}

                <Pressable
                  onPress={() => {
                    setUserState((prev) =>
                      prev === 'signIn' ? 'signUp' : 'signIn',
                    )
                  }}
                >
                  <Text className="ml-2 text-blue-400">
                    {userState === 'signIn' ? 'Sign Up' : 'Sign In'}
                  </Text>
                </Pressable>
              </Text>

              <View className="mt-6 flex flex-row">
                <Pressable
                  onPress={() => {
                    signInWithGoogle()
                      ?.then((res: { user: { uid: any } }) => {
                        console.log('signed in with google', res)
                        showToast(
                          `Successfully Logged In - uid - ${res?.user?.uid}`,
                          'success',
                          'bottom-right',
                        )
                      })
                      .catch((err: any) => {
                        showToast(
                          `google sign in error - ${err}`,
                          'error',
                          'bottom-right',
                        )
                        console.log('google auth error', err)
                      })
                  }}
                >
                  <SolitoImage
                    src={GoogleIcon}
                    style={{
                      height: 50,
                      width: 50,
                      marginBottom: 70,
                      cursor: 'pointer',
                    }}
                    alt="Google Icon"
                  />
                </Pressable>
              </View>
              <Text className="mt-8 text-xs text-gray-500">
                By Login, you are agreeing to our Terms of Service
              </Text>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    )
  }

  return <>{typeof children === 'function' ? children(auth) : children}</>
}
