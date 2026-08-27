import { Text, View, StyleSheet, Pressable } from 'react-native'
import { AnimatePresence, MotiView } from 'moti'
import { useState } from 'react'
import { useRouter } from 'solito/router'
import { TaskDialog } from '../../design/Dialog/TaskDialog'

export default function ActionMenu() {
  const [expanded, setExpanded] = useState(false)
  return (
    <>
      <Pressable
        onPress={() => setExpanded(!expanded)}
        style={[
          styles.initialButton,
          {
            backgroundColor: expanded ? '#2F4EB2' : '#10243E',
            borderColor: '#2F4EB2',
          },
        ]}
      >
        <MotiView
          style={{ position: 'absolute' }}
          className="z-50"
          animate={{ scale: expanded ? 1.5 : 1 }}
          transition={{
            duration: 150,
            type: 'timing',
          }}
        >
          <Text>⚡</Text>
        </MotiView>
      </Pressable>
      <AnimatePresence>
        {expanded && (
          <View
            style={{ position: 'absolute', bottom: 0, right: 20 }}
            className="z-50"
          >
            <MotiView
              transition={{ delay: 1 * 100, damping: 15, mass: 1 }}
              from={{
                opacity: 0,
                translateY: 0,
              }}
              animate={{
                opacity: 1,
                translateY: -65 * (1 + 1),
              }}
              exit={{
                opacity: 0,
                translateY: 0,
              }}
            >
              <TaskDialog>
                <View className="bg-black px-4 py-2">
                  <Text className="text-white">Add New Task 🎯</Text>
                </View>
              </TaskDialog>
            </MotiView>
            {/* {actions.map((action, i) => (
              <ActionButton key={i.toString()} action={action} index={i} />
            ))} */}
          </View>
        )}
      </AnimatePresence>
    </>
  )
}

function ActionButton({ action, index }: any) {
  const router = useRouter()
  return (
    <MotiView
      transition={{ delay: index * 100, damping: 15, mass: 1 }}
      from={{
        opacity: 0,
        translateY: 0,
      }}
      animate={{
        opacity: 1,
        translateY: -65 * (index + 1),
      }}
      exit={{
        opacity: 0,
        translateY: 0,
      }}
    >
      <Pressable
        onPress={() => {
          if (action.path) {
            router.push(action.path)
          }
        }}
        style={[
          styles.button,
          {
            backgroundColor: action.color,
            shadowColor: action.color,
            borderColor: action.border,
          },
        ]}
      >
        <View className="flex flex-row gap-3">
          <Text style={{ fontSize: 18 }}>{action.emoji}</Text>
          <Text style={{ fontSize: 18, color: 'white' }}>{action.title}</Text>
        </View>
      </Pressable>
    </MotiView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#111',
    padding: 8,
    zIndex: 100,
  },
  initialButton: {
    borderRadius: 100,
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 50,
    right: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    borderWidth: 2,
    zIndex: 100,
  },
  button: {
    borderRadius: 100,
    width: 155,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 50,
    right: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    borderWidth: 2,
    zIndex: 100,
  },
})

const actions = [
  {
    type: 'Add Task',
    color: '#341A34',
    emoji: '📋',
    title: 'Add Task',
    border: '#692D6F',
    path: '/add-task',
  },
  // {
  //   type: 'Scan',
  //   color: '#16301D',
  //   emoji: '📸',
  //   border: '#2F6E3B',
  // },

  // {
  //   type: 'Activity',
  //   color: '#3B1813',
  //   emoji: '🌊',
  //   border: '#7F2315',
  // },
]
