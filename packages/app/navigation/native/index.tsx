import { createNativeStackNavigator } from '@react-navigation/native-stack'
import DrawerNavigation from './DrawerNavigation'
import { ProfileButton } from 'app/features/profile'
import TaskBoard from 'app/features/tasks'
import { Calendar } from 'app/features/calendar'
// import { TaskDetailScreen } from '../../features/tasks'

const Stack = createNativeStackNavigator()

export function NativeNavigation() {
  return (
    <>
      <Stack.Navigator>
        <Stack.Screen
          name="DrawerNavigation"
          component={DrawerNavigation}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="calendar"
          component={Calendar}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="profile"
          component={ProfileButton}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="tasks"
          component={TaskBoard}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </>
  )
}
