import ProfileButton from 'app/components/Navigator/ProfileButton'
import React from 'react'
import { Pressable, View } from 'react-native'
import { SolitoImage } from 'solito/image'
import menuicon from '../../assets/menu.png'

// Define the props type
interface NavigationDrawerProps {
  toggle: () => void // Function to toggle the drawer
  isOpen: boolean // State indicating if the drawer is open
}

const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  toggle,
  isOpen,
}) => {
  return (
    <View className="flex w-full flex-row items-center justify-between px-[20px] py-[20px] ">
      <View>
        <Pressable onPress={toggle}>
          <SolitoImage src={menuicon} height={25} width={30} alt="menu icon" />
        </Pressable>
      </View>
      <ProfileButton />
    </View>
  )
}

export default NavigationDrawer
