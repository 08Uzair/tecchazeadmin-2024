import React, { useRef, useEffect, useState, ReactNode } from 'react'
import {
  View,
  Modal,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
} from 'react-native'
import { MenuOption } from './MenuOption'

interface DropdownMenuProps {
  trigger: any
  dropdownWidth?: number
  options: {
    label: string
    action: () => void
    icon?: any
  }[]
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({
  trigger,
  options,
  dropdownWidth = 180,
}) => {
  const triggerRef = useRef<View>(null)
  const [position, setPosition] = useState({ x: 0, y: 0, width: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (triggerRef.current && visible) {
      triggerRef.current.measure((fx, fy, width, height, px, py) => {
        setPosition({
          x: px - 70,
          y: py + height,
          width: width,
        })
      })
    }
  }, [visible])

  return (
    <View>
      <TouchableWithoutFeedback onPress={() => setVisible(!visible)}>
        <View ref={triggerRef}>{trigger}</View>
      </TouchableWithoutFeedback>
      {visible && (
        <Modal
          transparent={true}
          visible={visible}
          animationType="fade"
          onRequestClose={() => setVisible(false)}
        >
          <TouchableWithoutFeedback onPress={() => setVisible(false)}>
            <View style={styles.modalOverlay}>
              <View
                style={[
                  styles.menu,
                  {
                    top: position.y,
                    left: position.x + position.width / 2 - dropdownWidth / 2,
                    width: dropdownWidth,
                  },
                ]}
              >
                {options?.length > 0 &&
                  options.map((el, id: number) => {
                    return (
                      <View
                        key={id}
                        className="px-2 py-[3px] hover:bg-gray-200"
                      >
                        <MenuOption
                          onSelect={() => {
                            el?.action()
                            setVisible(false)
                          }}
                        >
                          <View className="flex flex-row items-center justify-between">
                            <Text className="w-auto text-left text-[16px]">
                              {el.label}
                            </Text>
                            {el?.icon && el?.icon}
                          </View>
                        </MenuOption>
                      </View>
                    )
                  })}

                {/* {children} */}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
  },
  menu: {
    position: 'absolute',
    width: 80,
    backgroundColor: 'white',
    borderRadius: 5,
    // padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  menuOption: {
    padding: 5,
  },
})

export default DropdownMenu
