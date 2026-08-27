import React, { useState, useRef, useCallback, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native'
import {
  GestureHandlerRootView,
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated'

interface TaskItem {
  id: string
  label: string
  date: string
}

interface Box {
  id: string
  boxName: string
  items: TaskItem[]
}

interface Props {
  onClose: () => void
}

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const BOX_WIDTH = 300
const SPRING_CONFIG = {
  damping: 20,
  stiffness: 200,
}

const NativeTaskBoard2: React.FC<Props> = ({ onClose }) => {
  const [isFormVisible, setFormVisible] = useState<boolean>(false)
  const [taskTitle, setTaskTitle] = useState<string>('')
  const [dateData, setDateData] = useState<string>('')
  const [boxes, setBoxes] = useState<Box[]>([
    { id: '1', boxName: 'To Do', items: [] },
    { id: '2', boxName: 'In Progress', items: [] },
    { id: '3', boxName: 'Review', items: [] },
    { id: '4', boxName: 'Completed', items: [] },
  ])

  const [draggingTask, setDraggingTask] = useState<TaskItem | null>(null)
  const [draggingBoxIndex, setDraggingBoxIndex] = useState<number | null>(null)

  const translateX = useSharedValue(0)
  const translateY = useSharedValue(0)
  const scrollViewRef = useRef<ScrollView>(null)

  const toggleForm = (): void => {
    setFormVisible(!isFormVisible)
  }

  const handleSubmit = (): void => {
    if (taskTitle.trim() === '') return

    const newItem: TaskItem = {
      id: Date.now().toString(),
      label: taskTitle,
      date: dateData,
    }

    setBoxes((prevBoxes) => {
      const updatedItems = [...prevBoxes[0].items, newItem]
      return [{ ...prevBoxes[0], items: updatedItems }, ...prevBoxes.slice(1)]
    })

    setTaskTitle('')
    setDateData('')
    setFormVisible(false)
  }

  const moveTask = useCallback(
    (fromBoxIndex: number, toBoxIndex: number, task: TaskItem) => {
      setBoxes((prevBoxes) => {
        const newBoxes = [...prevBoxes]

        // Ensure both fromBoxIndex and toBoxIndex are valid
        if (
          fromBoxIndex < 0 ||
          fromBoxIndex >= newBoxes.length ||
          toBoxIndex < 0 ||
          toBoxIndex >= newBoxes.length
        ) {
          return prevBoxes
        }

        const fromBox = newBoxes[fromBoxIndex]
        const toBox = newBoxes[toBoxIndex]

        // Remove the task from the source box
        fromBox.items = fromBox.items.filter((item) => item.id !== task.id)

        // Add the task to the destination box
        toBox.items = [...toBox.items, task]

        return newBoxes
      })
    },
    [],
  )
  const getTargetBoxIndex = () => {
    // (x: number): number => {
    // if (!scrollViewRef.current || boxes.length === 0) {
    //   return 0
    // }
    console.log('scrollOffSet', scrollViewRef)

    // const scrollOffset = scrollViewRef?.current?.contentOffset?.x ?? 0\\\\
    // const adjustedX = Math.max(0, x + scrollOffset)
    // const boxIndex = Math.floor(adjustedX / BOX_WIDTH)
    // return Math.min(boxIndex, boxes.length - 1)
    return 0
  }

  const [scrollX, setScrollX] = useState(0) // State to store the horizontal scroll position

  const createGestureHandler = useCallback(
    (item: TaskItem, boxIndex: number) => {
      return Gesture.Pan()
        .onStart(() => {
          runOnJS(setDraggingTask)(item)
          runOnJS(setDraggingBoxIndex)(boxIndex)
        })
        .onUpdate((event) => {
          translateX.value = event.translationX
          translateY.value = event.translationY
        })
        .onEnd((event) => {
          const targetBoxIndex = 1
          console.log(
            '===drag end ',
            draggingTask,
            draggingBoxIndex,
            // targetBoxIndex,
            scrollViewRef?.current,
            event?.absoluteX,
          )

          if (draggingTask && draggingBoxIndex) {
            if (event?.absoluteX > 150) {
              runOnJS(moveTask)(draggingBoxIndex, targetBoxIndex, draggingTask)
            }
          }
          translateX.value = withSpring(0, SPRING_CONFIG)
          translateY.value = withSpring(0, SPRING_CONFIG)
          runOnJS(setDraggingTask)(null)
          runOnJS(setDraggingBoxIndex)(null)
        })
    },
    [draggingTask, draggingBoxIndex, getTargetBoxIndex, moveTask],
  )

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    zIndex: draggingTask ? 1000 : 1,
  }))

  const renderTask = useCallback(
    (item: TaskItem, boxIndex: number) => (
      <GestureDetector
        gesture={createGestureHandler(item, boxIndex)}
        key={item.id}
      >
        <Animated.View
          style={[
            styles.taskCard,
            item.id === draggingTask?.id && animatedStyle,
            item.id === draggingTask?.id && styles.draggingTask,
          ]}
        >
          <Text style={styles.taskTitle}>{item.label}</Text>
          <Text style={styles.taskDate}>{item.date}</Text>
        </Animated.View>
      </GestureDetector>
    ),
    [createGestureHandler, draggingTask, animatedStyle],
  )

  useEffect(() => {
    return () => {
      setDraggingTask(null)
      setDraggingBoxIndex(null)
    }
  }, [])

  return (
    <GestureHandlerRootView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.companyDetails}>
            <Text style={styles.companyName}>Techchaze Inc</Text>
            <Text style={styles.dateText}>Started on: 00 March, 2023</Text>
            <Text style={styles.dateText}>Due Date: 00 March, 2023</Text>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.projectDetailButton}>
              <Text style={styles.buttonText}>Project Detail</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dashboardButton} onPress={onClose}>
              <Text style={styles.buttonTextD}>Back to Dashboard</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          horizontal
          style={styles.taskColumnsContainer}
          ref={scrollViewRef}
          onScroll={(e) => {
            console.log(e?.nativeEvent?.contentOffset?.x)
          }}
        >
          {boxes.map((box, boxIndex) => (
            <View key={box.id} style={styles.taskColumn}>
              <View style={styles.Navbar}>
                <View style={styles.taskRow}>
                  <Text style={styles.columnTitle}>{box.boxName}</Text>
                  <View style={styles.count}>
                    <Text style={styles.taskCountText}>{box.items.length}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={toggleForm}>
                  <Text style={styles.addB}>+</Text>
                </TouchableOpacity>
              </View>
              {box.items.map((item) => renderTask(item, boxIndex))}
            </View>
          ))}
        </ScrollView>

        {isFormVisible && (
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add a new task</Text>
              <TextInput
                style={styles.input}
                value={taskTitle}
                onChangeText={setTaskTitle}
                placeholder="Task title"
              />
              <TextInput
                style={styles.input}
                value={dateData}
                onChangeText={setDateData}
                placeholder="Due date (YYYY-MM-DD)"
              />
              <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Create</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={toggleForm}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
  },
  header: {
    backgroundColor: '#262626',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  companyDetails: {
    marginBottom: 10,
  },
  companyName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  dateText: {
    color: '#fff',
    fontSize: 14,
  },
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  projectDetailButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
  },
  dashboardButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: '#111',
    fontWeight: '600',
  },
  buttonTextD: {
    color: '#111',
    fontWeight: '600',
  },
  taskColumnsContainer: {
    flexDirection: 'row',
  },
  taskColumn: {
    backgroundColor: '#fff',
    width: BOX_WIDTH,
    marginRight: 10,
    borderRadius: 16,
    padding: 10,
    minHeight: 300,
  },
  Navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  columnTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6e6e73',
  },
  count: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    marginLeft: 5,
  },
  taskCountText: {
    fontSize: 12,
    color: '#333',
    padding: 2,
  },
  addB: {
    fontSize: 24,
    color: '#aaa',
  },
  taskCard: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e7ebeb',
    marginBottom: 10,
  },
  draggingTask: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  taskDate: {
    fontSize: 12,
    color: '#6E6E73',
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#262626',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  cancelButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  cancelText: {
    color: 'red',
  },
})

export default NativeTaskBoard2
