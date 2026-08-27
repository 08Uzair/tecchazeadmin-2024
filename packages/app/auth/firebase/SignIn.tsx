import { Pressable, Text, TextInput, View } from 'react-native'
import { Formik } from 'formik'
import { useToast } from '../../design/Toast'
import { useState } from 'react'
import { authSignIn } from 'app/redux/actions/auth'
import { useDispatch } from 'react-redux'

export function SignInComp() {
  const { showToast } = useToast()
  const dispatch: any = useDispatch()
  const [signInData, setSignInData] = useState({
    identifier: '',
    password: '',
  })

  const handleSignIn = async () => {
    try {
      await dispatch(authSignIn(signInData))
      showToast("SignIn Sucessfully",'success',"bottom-left")
    } catch (error) {
      console.log(error)
      showToast("SignIn Failled",'error',"bottom-left")

    }
    // window.location.reload();
  }

  return (
    <Formik initialValues={signInData} onSubmit={() => handleSignIn()}>
      {({ handleChange, handleBlur, handleSubmit, values }) => (
        <View className="flex w-full max-w-[500px] flex-col items-center justify-center px-5">
          <TextInput
            placeholder="Email"
            textContentType="emailAddress"
            id="login-email"
            onChangeText={(text) => {
              handleChange('identifier')(text)
              setSignInData((prev) => ({ ...prev, identifier: text }))
            }}
            onBlur={handleBlur('identifier')}
            value={values.identifier}
            className="mb-12 w-full border-b-2 border-white bg-transparent text-[15px] text-white outline-none"
          />
          <TextInput
            placeholder="Password"
            secureTextEntry
            id="login-password"
            onChangeText={(text) => {
              handleChange('password')(text)
              setSignInData((prev) => ({ ...prev, password: text }))
            }}
            onBlur={handleBlur('password')}
            value={values.password}
            className="mb-12 w-full border-b-2 border-white bg-transparent text-[15px] text-white outline-none"
          />

          <Pressable onPress={() => handleSignIn()}>
            <Text className="mb-[14px] w-auto rounded-lg bg-[#35343B] px-6 py-2 text-white">
              Login
            </Text>
          </Pressable>
        </View>
      )}
    </Formik>
  )
}
