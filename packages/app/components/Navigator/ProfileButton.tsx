import React, { useEffect, useState } from 'react'
import { View, Text } from 'react-native'
import { SolitoImage } from 'solito/image'
import DropdownMenu from '../DropdownMenu'
import { useRouter } from 'solito/router'
import { useAuth } from 'app/auth/firebase/use-auth'
import Usericon from '../../assets/user.png'
import { type User } from 'firebase/auth'
import Icon from 'app/design/Icon'
import { useToast } from '../../design/Toast'
const ProfileButton = () => {
  const { showToast } = useToast()
  const router = useRouter()
  const auth = useAuth() as User | null
  const [isAuthenticate, setIsAuthenticate] = useState(false)
  const handleSignOut = () => {
    showToast('LogOut Sucessfully', 'success', 'bottom-left')

    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.clear()
    }

    setTimeout(() => {
      window.location.reload()
    }, 5000)
    console.log('User signed out')
    // Add actual sign-out logic
  }

  useEffect(() => {
    if (localStorage.getItem('profile')) {
      setIsAuthenticate(true)
    }
  }, [])
  return (
    <View className="flex cursor-pointer flex-row items-center gap-2">
      <Text className="text-[20px] text-black">
        {auth?.displayName ?? auth?.email}
      </Text>
      <DropdownMenu
        trigger={
          isAuthenticate ? (
            <Icon />
          ) : (
            <SolitoImage src={Usericon} height={40} width={40} alt="user img" />
          )
        }
        options={[
          {
            label: 'Manage Profile',
            action: () => {
              router.push('/profile')
            },
            icon: (
              <>
                <SolitoImage
                  src={Usericon}
                  height={20}
                  width={20}
                  alt="user img"
                />
              </>
            ),
          },
          {
            label: 'Sing Out',
            action: () => {
              handleSignOut()
            },
          },
        ]}
      />
    </View>
  )
}

export default ProfileButton
