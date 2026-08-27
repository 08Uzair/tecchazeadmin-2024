import { FontAwesome5 } from '@expo/vector-icons'
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerNavigationProp,
} from '@react-navigation/drawer'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MyProfile from '../../components/MyProfile/profile'
import BottomTabNavigation from './BottomTabNavigation'

// Define your navigation types
export type DrawerParamList = {
  home: undefined
  'my-profile': undefined
  'my-task': undefined
  'my-team': undefined
  'my-clients': undefined
  'my-projects': undefined
  BottomNavigation: undefined
}

const Drawer = createDrawerNavigator<DrawerParamList>()

const CustomDrawerContent = ({ navigation }: DrawerContentComponentProps) => {
  // Function to navigate back to the home screen
  const goBack = () => {
    navigation?.closeDrawer()
  }

  // Handle navigation to specific screens
  const handleNavigation = (screen: keyof DrawerParamList) => {
    console.log(`Attempting to navigate to: ${screen}`)
    if (screen) {
      navigation.navigate(screen)
    } else {
      console.error('Invalid screen for navigation:', screen)
    }
  }

  // Menu items for the drawer
  const menuItems = [
    { name: 'My Profile', icon: 'user', screen: 'my-profile' },
    { name: 'My Task', icon: 'calendar-week', screen: 'my-task' },
    { name: 'My Team', icon: 'users', screen: 'my-team' },
    { name: 'My Clients', icon: 'user-secret', screen: 'my-clients' },
    { name: 'My Projects', icon: 'award', screen: 'my-projects' },
  ]

  return (
    <View className="bg-[#262626]">
      {/* Go Back button */}
      <TouchableOpacity
        onPress={goBack}
        className="absolute left-5 top-20 z-50 h-10 w-16"
      >
        <FontAwesome5 name="arrow-left" size={30} color="white" />
      </TouchableOpacity>

      <SafeAreaView>
        <View className="flex h-full flex-col justify-center">
          {/* Menu items list */}
          <View className="flex gap-2 p-3">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() =>
                  handleNavigation(item.screen as keyof DrawerParamList)
                }
                className={`flex-row items-center rounded-lg bg-white p-4`}
              >
                <FontAwesome5 name={item.icon} size={20} color="black" />
                <Text className="ml-4 text-lg text-black">{item.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </View>
  )
}

// Drawer navigation setup
const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      initialRouteName="home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="home"
        component={BottomTabNavigation}
        options={{
          headerShown: false,
          title: 'Home',
        }}
      />
      <Drawer.Screen
        name="my-profile"
        component={MyProfile}
        options={{
          headerShown: true,
          title: 'My Profile',
        }}
      />
      {/* <Drawer.Screen
        name="my-task"
        component={TaskBoard}
        options={{
          headerShown: true,
          title: 'My Task',
        }}
      /> */}
      {/* Add other screens as needed */}
    </Drawer.Navigator>
  )
}

export default DrawerNavigation
