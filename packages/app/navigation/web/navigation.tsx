import { SolitoImage} from 'solito/image'
import { Link } from 'solito/link'
import { useState } from 'react'
import { View , Text} from 'react-native'
import { MotiPressable } from 'moti/interactions'


import calender from '../../assets/calender.png'
import human from '../../assets/human.png'
import inbox from '../../assets/inbox.png'
import notification from '../../assets/notification.png'
import projects from '../../assets/projects.png'
import logo from '../../assets/logo.png'
import leftArrow from '../../assets/short_left.png'
import home from '../../assets/homeicon.png'
import whiteLogo from '../../assets/white-logo.png'
import Signout from '../../assets/Signout.png'
import menuicon from '../../assets/menu.png'
import usericon from '../../assets/user.png'

const menuItems = [
  { name: 'My Profile', path: 'profile' },
  { name: 'All Projects', path: '' },
  { name: 'Notifications', path: 'notifications' },
  { name: 'Calendar', path: 'calendar' },
  { name: 'Inbox', path: 'inbox' },
]

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <>
      {/* Navigation Drawer (Toggle Button and User Icon) */}
      <View className="flex w-full flex-row items-center justify-between px-[20px] py-[20px]">
        <MotiPressable onPress={toggleMenu}>
          <SolitoImage src={menuicon} height={25} width={25} alt="menu icon" />
        </MotiPressable>
        <Link href="/profile">
          <SolitoImage src={usericon} height={28} width={28} alt="user img" />
        </Link>
      </View>

      {/* Overlay Background when Menu is Open */}
      {isOpen && (
        <View
          className="fixed inset-0 z-10 bg-black opacity-50"
          onClick={toggleMenu}
        ></View>
      )}

      {/* Navigation Menu */}
      <View
        className={`fixed left-0 top-0 flex h-full w-[75%] transform flex-col justify-between px-[40px] py-[58px] text-white transition-transform duration-300 sm:w-[314px] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } z-20`}
        style={{ backgroundColor: '#262626' }}
      >
        {/* Close Menu Button */}
        <View className="mb-[79px]">
          <MotiPressable onPress={toggleMenu}>
            <SolitoImage
              src={leftArrow}
              height={44}
              width={44}
              alt="close menu icon"
            />
          </MotiPressable>
        </View>

        {/* Menu Items */}
        <View className="mb-[36px] flex flex-col gap-y-[50px] text-lg font-semibold">
          {menuItems.map((item) => (
            <Link href={`/${item.path}`} key={item.name}>
              <View
                onClick={toggleMenu}
                className="hover flex flex-row items-center gap-[30px] brightness-75 hover:brightness-100"
              >
                <SolitoImage src={human} height={30} width={30} alt="menu icon" />
                <Text className="flex items-center gap-[10px] text-lg font-semibold text-white">
                  {item.name}
                </Text>
              </View>
            </Link>
          ))}
        </View>

        {/* Footer (Logo and Signout Button) */}
        <View className="flex flex-row items-center justify-between">
          <SolitoImage src={whiteLogo} height={42} width={46} alt="logo" />
          <MotiPressable>
            <SolitoImage src={Signout} height={54} width={127} alt="Signout Button" />
          </MotiPressable>
        </View>
      </View>
    </>
  )
}

export default Navigation
