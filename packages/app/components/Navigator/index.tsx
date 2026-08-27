import NavigationDrawer from 'app/navigation/web/NavigationDrawer'
import { useState } from 'react'
import { Platform } from 'react-native'
import DrawerButton from '../DrawerButton'
import NavigationMenu from 'app/navigation/web/NavigationMenu'

const Navigator = ({ navigation }: any) => {
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Conditional rendering based on the platform */}
      {Platform.OS === 'web' ? (
        <>
          <NavigationDrawer isOpen={isOpen} toggle={toggleMenu} />
          <NavigationMenu isOpen={isOpen} toggle={toggleMenu} />
        </>
      ) : (
        <DrawerButton navigation={navigation} />
      )}
    </>
  )
}

export default Navigator
