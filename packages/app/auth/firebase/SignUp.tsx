import { useState } from 'react'
import { Pressable, Text, TextInput, View } from 'react-native'
import { Formik } from 'formik'
import { useToast } from '../../design/Toast'
import { useDispatch } from 'react-redux'
import { authSignUp } from 'app/redux/actions/auth'

export function SignUpComp(setUserState: any) {
  const { showToast } = useToast()
  const dispatch: any = useDispatch()

  const handleSignUp = async (formValues: {
    username: string
    email: string
    password: string
    confirmPassword: string
  }) => {
    try {
      if (formValues.password !== formValues.confirmPassword) {
        showToast('Passwords do not match!', 'success', 'bottom-right')
        return
      }

      const signUpData = {
        username: formValues.username,
        email: formValues.email,
        password: formValues.password,
      }

      await dispatch(authSignUp(signUpData))
      showToast('Register Sucessfully', 'success', 'bottom-right')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Formik
      initialValues={{
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      }}
      onSubmit={(values) => handleSignUp(values)}
    >
      {({ handleChange, handleBlur, handleSubmit, values }) => (
        <View className="flex w-full max-w-[500px] flex-col items-center justify-center px-5">
          <TextInput
            placeholder="Username"
            textContentType="emailAddress"
            id="signup-login-email"
            onChangeText={handleChange('username')}
            onBlur={handleBlur('username')}
            value={values.username}
            className="mb-12 w-full border-b-2 border-white bg-transparent text-sm text-white"
          />
          <TextInput
            placeholder="Email"
            textContentType="emailAddress"
            id="signup-login-email"
            onChangeText={handleChange('email')}
            onBlur={handleBlur('email')}
            value={values.email}
            className="mb-12 w-full border-b-2 border-white bg-transparent text-sm text-white"
          />
          <TextInput
            placeholder="Password"
            secureTextEntry
            id="signup-login-password"
            onChangeText={handleChange('password')}
            onBlur={handleBlur('password')}
            value={values.password}
            className="mb-12 w-full border-b-2 border-white bg-transparent text-sm text-white"
          />
          <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            id="signup-confirm-login-password"
            onChangeText={handleChange('confirmPassword')}
            onBlur={handleBlur('confirmPassword')}
            value={values.confirmPassword}
            className="mb-12 w-full border-b-2 border-white bg-transparent text-sm text-white"
          />

          <Pressable  onPress={handleSubmit}>
            <Text className="mb-[14px] w-auto rounded-lg bg-[#35343B] px-6 py-2 text-white">
              Sign Up
            </Text>
          </Pressable>
        </View>
      )}
    </Formik>
  )
}
