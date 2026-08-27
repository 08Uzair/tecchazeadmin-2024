import { View } from 'react-native'

interface NavigationProviderProps {
  isOpen: boolean
  toggle: () => void
  children: React.ReactNode
}

export const NavigationProvider: React.FC<NavigationProviderProps> = ({
  isOpen,
  toggle,
  children,
}) => {
  return (
    <View
      style={{
        height: '100%',
        width: '100%',
        backgroundColor: '#F4F4F4',
      }}
    >
      {children}
    </View>
  )
}
