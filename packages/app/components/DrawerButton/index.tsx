import { Pressable, View } from 'react-native'
import { SolitoImage } from 'solito/image'
import Menuicon from '../../assets/menu.png'
import ProfileButton from '../Navigator/ProfileButton'

const DrawerButton = ({ navigation }: any) => {
  return (
    <View className="flex w-full flex-row items-center justify-between px-[20px] py-[20px]">
      <View>
        <Pressable onPress={() => navigation?.toggleDrawer()}>
          <SolitoImage src={Menuicon} height={25} width={30} alt="menu icon" />
        </Pressable>
      </View>
      <ProfileButton />
    </View>
  )
}

export default DrawerButton
