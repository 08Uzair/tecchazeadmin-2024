import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Platform,
  ViewStyle,
  Dimensions,
} from 'react-native'

type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'middle-center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

type ToastMessage = {
  message: string
  type: 'success' | 'error' | 'info'
  position: ToastPosition
}

type ToastContextType = {
  showToast: (
    message: string,
    type: ToastMessage['type'],
    position: ToastPosition,
  ) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const fadeAnims = useRef<{ [key: string]: Animated.Value }>({}).current
  const { width, height } = Dimensions.get('window')
  const showToast = useCallback(
    (message: string, type: ToastMessage['type'], position: ToastPosition) => {
      const id = Date.now().toString()
      setToasts((prev) => [...prev, { message, type, position }])
      fadeAnims[id] = new Animated.Value(0)

      Animated.timing(fadeAnims[id], {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start()

      setTimeout(() => {
        Animated.timing(fadeAnims[id], {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          setToasts((prev) => prev.filter((toast) => toast.message !== message))
          delete fadeAnims[id]
        })
      }, 3000)
    },
    [],
  )

  const getPositionStyle = (position: ToastPosition): ViewStyle => {
    const baseStyle: ViewStyle = {
      position: 'absolute',
      maxWidth: 400,
      minWidth: 200,
    }

    switch (position) {
      case 'top-left':
        return { ...baseStyle, top: 20, left: 20 }
      case 'top-center':
        return {
          ...baseStyle,
          top: 20,
          left: '50%',
          transform: [{ translateX: -(width / 2 - 100) }],
        }
      case 'top-right':
        return { ...baseStyle, top: 20, right: 20 }
      case 'middle-left':
        return {
          ...baseStyle,
          top: '50%',
          left: 20,
          transform: [{ translateY: -25 }],
        }
      case 'middle-center':
        return {
          ...baseStyle,
          top: '50%',
          left: '50%',
          transform: [{ translateX: -(width / 2 - 100) }, { translateY: -25 }],
        }
      case 'middle-right':
        return {
          ...baseStyle,
          top: '50%',
          right: 20,
          transform: [{ translateY: -25 }],
        }
      case 'bottom-left':
        return { ...baseStyle, bottom: 20, left: 20 }
      case 'bottom-center':
        return {
          ...baseStyle,
          bottom: 20,
          left: '50%',
          transform: [{ translateX: -(width / 2 - 100) }],
        }
      case 'bottom-right':
        return { ...baseStyle, bottom: 20, right: 20 }
      default:
        return baseStyle
    }
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.map((toast, index) => (
        <Animated.View
          key={index}
          style={[
            styles.toastContainer,
            getPositionStyle(toast.position),
            { opacity: fadeAnims[Date.now().toString()] },
            toast.type === 'success' && styles.successToast,
            toast.type === 'error' && styles.errorToast,
            toast.type === 'info' && styles.infoToast,
          ]}
          accessibilityLiveRegion="polite"
        >
          <Text style={styles.toastText}>{toast.message}</Text>
          <TouchableOpacity
            onPress={() =>
              setToasts((prev) => prev.filter((_, i) => i !== index))
            }
            accessibilityLabel="Close toast"
            accessibilityRole="button"
          >
            <Text style={styles.closeButton}>×</Text>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </ToastContext.Provider>
  )
}

// Example usage component
export default function Component() {
  const { showToast } = useToast()

  const positions: ToastPosition[] = [
    'top-left',
    'top-center',
    'top-right',
    'middle-left',
    'middle-center',
    'middle-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
  ]

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Multi-Position Toast Example</Text>
      {positions.map((position) => (
        <TouchableOpacity
          key={position}
          style={styles.button}
          onPress={() => showToast(`${position} toast!`, 'info', position)}
        >
          <Text style={styles.buttonText}>{`Show ${position} Toast`}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  toastContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Platform.select({
      web: {
        maxWidth: 400,
        minWidth: 200,
      },
    }),
  },
  successToast: {
    backgroundColor: 'rgba(46, 204, 113, 0.9)',
  },
  errorToast: {
    backgroundColor: 'rgba(231, 76, 60, 0.9)',
  },
  infoToast: {
    backgroundColor: 'rgba(52, 152, 219, 0.9)',
  },
  toastText: {
    color: 'white',
    fontSize: 16,
    flex: 1,
  },
  closeButton: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
  },
})
