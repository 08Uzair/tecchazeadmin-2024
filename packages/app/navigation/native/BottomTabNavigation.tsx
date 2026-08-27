import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Calendar } from '../../features/calendar'
import { HomeScreen } from '../../features/home'
import Search from '../../features/search'
import { Ionicons } from '@expo/vector-icons'
import Notifcationbar from '../../features/notification'
import { ProfileButton } from 'app/features/profile'
import { Animated, Text } from 'react-native'

const Tab = createBottomTabNavigator()

const BottomTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: {
          backgroundColor: '#000',
          paddingBottom: 15,

          height: 80,
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          fontFamily: 'poppins',
        },
        tabBarShowLabel: true, // Enable labels globally
        tabBarIcon: ({ color, focused }) => {
          let iconName
          switch (route.name) {
            case 'Profile':
              iconName = 'person-circle-outline'
              break
            case 'Projects':
              iconName = 'file-tray-full'
              break
            case 'Notification':
              iconName = 'mail-unread'
              break
            case 'Calendar':
              iconName = 'calendar-clear'
              break
            case 'Inbox':
              iconName = 'chatbubbles'
              break
          }

          return (
            <Ionicons
              name={iconName}
              color={focused ? '#000' : color}
              size={24} // Set icon size to 24x24
              style={{
                overflow: 'hidden',
                height: 45,
                width: 45,
                paddingTop: focused ? 9 : 0,
                textAlign: 'center',
                borderWidth: focused ? 1 : 0, // Black border on focused icon
                borderColor: focused ? '#000' : 'red',
                borderRadius: 30,
                backgroundColor: focused ? '#fff' : 'transparent',
                marginTop: focused ? -5 : 15,
                transform: [{ scale: focused ? 1.5 : 1 }],
              }}
            />
          )
        },
        tabBarLabel: ({ focused, color }) =>
          focused ? null : (
            <Text style={{ color, fontSize: 14 }}>{route.name}</Text>
          ),
      })}
    >
      <Tab.Screen
        name="Projects"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      {/* <Tab.Screen
        name="Profile"
        component={ProfileButton}
        options={{
          headerShown: false,
        }}
      /> */}
      <Tab.Screen
        name="Calendar"
        component={Calendar}
        options={{
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Notification"
        component={Notifcationbar}
        options={{
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Inbox"
        component={Search}
        options={{
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  )
}

export default BottomTabNavigation
