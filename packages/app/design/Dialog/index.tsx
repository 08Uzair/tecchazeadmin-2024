import React from 'react'
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native'

type DialogProps = {
  title: string
  description?: string
  isOpen: boolean
  onClose: () => void
  onSubmit: () => void
  content: React.ReactNode
  isModal?: boolean
  customActions?: React.ReactNode
}

export function DialogInstance({
  title,
  description,
  isOpen,
  onClose,
  onSubmit,
  content,
  isModal = true,
  customActions,
}: DialogProps) {
  return (
    <Modal
      visible={isOpen}
      onRequestClose={onClose}
      transparent={true}
      animationType="fade"
    >
      <View className="flex-1 items-center justify-center bg-black bg-opacity-50">
        <View className="w-11/12 max-w-md rounded-lg bg-white p-6">
          <TouchableOpacity
            onPress={onClose}
            className="absolute right-2 top-2 p-2"
          >
            <Text>SomeIcon</Text>
            {/* <XIcon size={24} color="#000000" /> */}
          </TouchableOpacity>

          <Text className="mb-2 text-xl font-bold">{title}</Text>
          {description && (
            <Text className="mb-4 text-gray-600">{description}</Text>
          )}

          {/* <ScrollView className="mb-4 max-h-96">{content}</ScrollView> */}

          <View className="flex-row justify-end space-x-4">
            {/* {customActions ? (
              customActions
            ) : (
              <>
                <TouchableOpacity
                  onPress={onClose}
                  className="rounded bg-gray-200 px-4 py-2"
                >
                  <Text>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onSubmit}
                  className="rounded bg-blue-500 px-4 py-2"
                >
                  <Text className="text-white">Submit</Text>
                </TouchableOpacity>
              </>
            )} */}
          </View>
        </View>
      </View>
    </Modal>
  )
}
