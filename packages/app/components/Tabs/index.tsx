import { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

const TabComponent = () => {
  const [activeTab, setActiveTab] = useState('mytask')

  const renderContent = () => {
    switch (activeTab) {
      case 'mytask':
        return (
          <View className="mt-10 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              This is some placeholder content for the{' '}
              <Text className="font-medium text-gray-800 dark:text-white">
                Profile tab's associated content
              </Text>
              . Clicking another tab will toggle the visibility of this one for
              the next. The tab JavaScript swaps classes to control the content
              visibility and styling.
            </Text>
          </View>
        )
      case 'in-progress':
        return (
          <View className="mt-10 rounded-lg bg-green-900 p-4 dark:bg-gray-800">
            <Text className="text-sm text-white">
              This is some placeholder content for the{' '}
              <Text className="font-medium text-gray-800 dark:text-white">
                Dashboard tab's associated content
              </Text>
              . Clicking another tab will toggle the visibility of this one for
              the next. The tab JavaScript swaps classes to control the content
              visibility and styling.
            </Text>
          </View>
        )
      case 'completed':
        return (
          <View className="mt-10 rounded-lg bg-black  p-4">
            <Text className="text-sm text-white ">
              This is some placeholder content for the{' '}
              <Text className="font-medium text-white dark:text-white">
                Completed tab's associated content
              </Text>
              . Clicking another tab will toggle the visibility of this one for
              the next. The tab JavaScript swaps classes to control the content
              visibility and styling.
            </Text>
          </View>
        )
      default:
        return null
    }
  }

  return (
    <View className=" ">
      <View className="flex flex-row flex-wrap  justify-center gap-6 text-center text-sm font-medium">
        <TouchableOpacity
          className={`   rounded-3xl px-4  py-3 ${
            activeTab === 'mytask' ? 'bg-white' : 'bg-[#E3E3E3]'
          }`}
          onPress={() => setActiveTab('mytask')}
        >
          <Text className={` ${activeTab ? 'text-black ' : 'text-white'}`}>
            My Tasks
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`   rounded-3xl px-4  py-3 ${
            activeTab === 'in-progress' ? 'bg-white' : 'bg-[#E3E3E3]'
          }`}
          onPress={() => setActiveTab('in-progress')}
        >
          <Text className={` ${activeTab ? 'text-black ' : 'text-white'}`}>
            In-progress
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`   rounded-3xl px-4  py-3 ${
            activeTab === 'completed' ? 'bg-white' : 'bg-[#E3E3E3]'
          }`}
          onPress={() => setActiveTab('completed')}
        >
          <Text className={` ${activeTab ? 'text-black ' : 'text-white'}`}>
            Completed
          </Text>
        </TouchableOpacity>
      </View>
      <View id="default-tab-content ">{renderContent()}</View>
    </View>
  )
}

export default TabComponent
