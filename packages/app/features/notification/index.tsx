// import { H1, Text } from 'app/design/typography'
import { View, Text } from 'react-native'

const Notificationbar = ({ navigation }: any) => {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Notifcation</Text>
      <View>
        <Text>this is Notification tab</Text>
      </View>
    </View>
  )
}

export default Notificationbar
