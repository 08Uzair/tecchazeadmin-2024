import { useEffect, useState } from 'react'

import {
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SolitoImage } from 'solito/image'
import Profile1 from '../../assets/female.png'
import Profile2 from '../../assets/male.png'
import AddTask from './addtask'
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
type Task = {
  title: string
  dueDate: string
  status: string // Optional if status needs to be managed separately
}

type TaskColumn = {
  status: string
  tasks: Task[]
}

type TaskBoardProps = {
  project: any // Replace `any` with your project type
  onClose: () => void
}
// For Native
const NativeTaskBoard = ({ project, onClose }: TaskBoardProps) => {
  const [taskData, setTaskData] = useState<TaskColumn[]>([
    {
      status: 'To Do',
      tasks: [
        {
          title: 'Research on Target Audience',
          dueDate: 'Sat, Mar 18',
          status: 'To Do',
        },
      ],
    },
    {
      status: 'In Progress',
      tasks: [
        {
          title: 'Develop Wireframes',
          dueDate: 'Sat, Mar 18',
          status: 'In Progress',
        },
      ],
    },
    {
      status: 'Review',
      tasks: [
        { title: 'Team Review', dueDate: 'Fri, Mar 17', status: 'Review' },
      ],
    },
    {
      status: 'Completed',
      tasks: [
        {
          title: 'Submit Proposal',
          dueDate: 'Sat, Mar 18',
          status: 'Completed',
        },
      ],
    },
  ])

  const [isModalVisible, setModalVisible] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState<string>('')
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  console.log(selectedStatus)

  useEffect(() => {
    const updateScreenSize = () => {
      const screenWidth = Dimensions.get('window').width
      setIsSmallScreen(screenWidth <= 600)
    }

    // Initial check and event listener
    updateScreenSize()
    const subscription = Dimensions.addEventListener('change', updateScreenSize)

    return () => subscription.remove()
  }, [])

  const openAddTaskModal = (status: string) => {
    setSelectedStatus(status)
    setModalVisible(true)
  }

  const addTaskToBoard = (newTask: Task) => {
    const updatedTaskData = taskData.map((column) => {
      if (column.status === newTask.status) {
        return { ...column, tasks: [...column.tasks, newTask] }
      }
      return column
    })
    setTaskData(updatedTaskData)
    setModalVisible(false)
  }

  const handleDrag = (status: string, updatedTasks: any) => {
    setTaskData((prevTaskData) =>
      prevTaskData.map((column) =>
        column.status === status ? { ...column, tasks: updatedTasks } : column,
      ),
    )
  }

  const statusFlow = ['To Do', 'In Progress', 'Review', 'Completed']

  const handleMoveForward = (task: Task) => {
    setTaskData((prevTaskData) => {
      const currentIndex = statusFlow.indexOf(task.status)
      const nextStatus = statusFlow[currentIndex + 1]

      if (!nextStatus) {
        console.log('Task is already in the last column.')
        return prevTaskData
      }

      const updatedColumns = prevTaskData.map((column) => {
        if (column.status === task.status) {
          return {
            ...column,
            tasks: column.tasks.filter((t) => t.title !== task.title),
          }
        }

        if (column.status === nextStatus) {
          return {
            ...column,
            tasks: [...column.tasks, { ...task, status: nextStatus }],
          }
        }

        return column
      })

      return updatedColumns
    })
  }

  const handleMoveBackward = (task: Task) => {
    setTaskData((prevTaskData) => {
      const currentIndex = statusFlow.indexOf(task.status)
      const previousStatus = statusFlow[currentIndex - 1]

      if (!previousStatus) {
        console.log('Task is already in the first column.')
        return prevTaskData
      }

      const updatedColumns = prevTaskData.map((column) => {
        if (column.status === task.status) {
          return {
            ...column,
            tasks: column.tasks.filter((t) => t.title !== task.title),
          }
        }

        if (column.status === previousStatus) {
          return {
            ...column,
            tasks: [...column.tasks, { ...task, status: previousStatus }],
          }
        }

        return column
      })

      return updatedColumns
    })
  }

  const renderItem = ({
    item,
    drag,
    isActive,
  }: {
    item: any
    drag: any
    isActive: boolean
  }) => {
    const { title, dueDate, status } = item
    return (
      <Pressable
        // key={taskIndex}
        style={{
          backgroundColor: isActive ? 'red' : '#FFF',
          paddingVertical: 12,
          paddingHorizontal: 20,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: '#e7ebeb',
          marginBottom: 10,
          marginHorizontal: 9,
          minHeight: 146,
          gap: 12,
        }}
        onLongPress={drag}
        // className={`${isActive ? 'bg-gray-200' : ''}`}
      >
        <Text style={styles.taskTitle}>{title}</Text>
        <View className="flex flex-row justify-between ">
          {status !== 'To Do' && (
            <Pressable
              className="h-10 w-20 bg-red-400"
              onPress={() => handleMoveBackward(item)}
            >
              <Text className="h-10 w-full text-black">Back</Text>
            </Pressable>
          )}
          {status !== 'Completed' && (
            <Pressable
              className="h-10 w-20 bg-red-400"
              onPress={() => handleMoveForward(item)}
            >
              <Text className="h-10 w-full text-black">Fowrward</Text>
            </Pressable>
          )}
        </View>
        <View style={styles.date}>
          <View style={styles.taskDateBox}>
            <Text style={styles.taskDate}>{dueDate}</Text>
          </View>
          <View style={styles.taskDateBox}>
            <View style={styles.due}>
              <View>{/* <GoClock className="text-[20px]" /> */}</View>
              <Text style={styles.taskDate}>2 Days</Text>
            </View>
          </View>
        </View>
        <View style={styles.profileImages}>
          <SolitoImage
            src={Profile1}
            width={34}
            height={34}
            style={styles.profileImage}
            alt="Profile of team member 1"
          />
          <SolitoImage
            src={Profile2}
            width={34}
            height={34}
            style={styles.profileImage2}
            alt="Profile of team member 2"
          />
        </View>
      </Pressable>
    )
  }

  return (
    <View style={styles.container}>
      {isSmallScreen ? (
        <View style={styles.mobileHeader}>
          <View style={styles.adP}>
            <TouchableOpacity style={styles.button} onPress={onClose}>
              <Text style={styles.buttonTextD}>Back to Dashboard</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.headerM}>
            <View style={styles.Hp}>
              <View>
                <SolitoImage
                  src={Profile2}
                  style={styles.avatarH}
                  width={53}
                  height={53}
                  alt="Profile of team member 1"
                />
              </View>
              <View style={styles.companyDetails}>
                <Text style={styles.companyName}>Techchaze Inc</Text>
                <View style={styles.dates}>
                  <Text style={styles.dateText}>
                    Started On: 00 March, 2023
                  </Text>
                  <Text style={styles.dateText}>Due Date: 00 March, 2023</Text>
                </View>
              </View>
            </View>
            <View style={styles.adP}>
              <TouchableOpacity
                style={styles.projectDetailButton}
                onPress={() => {}}
              >
                <Text style={styles.buttonText}>Project Detail</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.header}>
          <View style={styles.Hp}>
            <View>
              <SolitoImage
                src={Profile2}
                style={styles.avatarH}
                width={53}
                height={53}
                alt="Profile of team member 1"
              />
            </View>
            <View style={styles.companyDetails}>
              <Text style={styles.companyName}>Techchaze Inc</Text>
              <View style={styles.dates}>
                <Text style={styles.dateText}>Started On: 00 March, 2023</Text>
                <Text style={styles.dateText}>Due Date: 00 March, 2023</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerButton}>
            <TouchableOpacity
              style={styles.projectDetailButton}
              onPress={() => {}}
            >
              <Text style={styles.buttonText}>Project Detail</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dashboardButton} onPress={onClose}>
              <Text style={styles.buttonTextD}>Back to Dashboard</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <ScrollView
        horizontal={true}
        // className="w-full"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.taskColumnsContainer}
      >
        {taskData.map((column, index) => (
          <View style={styles.taskColumn} key={index}>
            <View style={styles.Navbar}>
              <View style={styles.taskRow}>
                <Text style={styles.columnTitle}>{column.status}</Text>
                <View style={styles.count}>
                  <Text style={styles.taskCountText}>
                    {column.tasks.length}
                  </Text>
                </View>
              </View>
              <View style={styles.taskRow}>
                <TouchableOpacity>
                  {/* <CiCircleChevUp className="text-[20px]" /> */}
                  <Text style={styles.addB}></Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => openAddTaskModal(column.status)}
                  style={styles.iconButton}
                >
                  {/* <IoAddCircleOutline className="text-[20px]" /> */}
                  <Text style={styles.addB}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            <GestureHandlerRootView>
              <DraggableFlatList
                data={column?.tasks}
                // onDragEnd={({ data }) => console.log(data)}
                onDragEnd={({ data }) => handleDrag(column.status, data)}
                keyExtractor={(item) => item.title}
                renderItem={renderItem}
              />
            </GestureHandlerRootView>
          </View>
        ))}
      </ScrollView>
      {/* AddTask Modal */}
      <Modal
        visible={isModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <AddTask
            addTaskToBoard={addTaskToBoard}
            onClose={() => setModalVisible(false)}
          />
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
    alignItems: 'center',
  },
  adP: {
    width: '100%',
    flexDirection: 'row',
  },
  button: {
    paddingHorizontal: 15,
    paddingVertical: 7.5,
    borderRadius: 20,
    borderWidth: 1,
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#aaa',
  },
  addB: {
    color: '#aaa',
  },
  headerM: {
    flexDirection: 'column',
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    borderBottomWidth: 1,
    gap: 20,
    justifyContent: 'space-between',
    alignSelf: 'flex-start',
    backgroundColor: '#000',
    width: '100%',
    height: 'auto',
  },
  tasksContainer: {
    flexGrow: 1,
    maxHeight: 400, // Set an appropriate height for your design
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F4F4',
    width: 560,
    height: 800,
    alignSelf: 'center',
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  cancelButton: { marginTop: 10 },
  cancelText: { color: 'red' },
  Hp: {
    flexDirection: 'row',
    gap: 20,
  },
  mobileHeader: {
    flexDirection: 'column',
    width: '100%',
  },
  header: {
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    backgroundColor: '#000',
    width: '100%',
    height: 116,
  },
  headerButton: {
    flexDirection: 'row',
  },
  companyDetails: {
    flexDirection: 'column',
    textAlign: 'left',
  },
  companyName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  projectDetailButton: {
    marginLeft: 10,
    marginRight: 10,
    paddingTop: 7.5,
    paddingBottom: 7.5,
    paddingLeft: 15,
    paddingRight: 15,
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 37.5,
  },
  dashboardButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff',
    flexDirection: 'row',
    paddingTop: 7.5,
    paddingBottom: 7.5,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 37.5,
    gap: 7.5,
    marginLeft: 10,
    marginRight: 10,
  },
  buttonText: {
    color: '#000',
    fontSize: 15,
    fontWeight: 600,
  },
  buttonTextD: {
    color: '#000',
    fontSize: 15,
    fontWeight: 600,
  },
  date: {
    flexDirection: 'row',
    gap: 8,
  },
  dates: {
    flexDirection: 'column',
    gap: 5,
  },
  due: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  dateText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  taskColumns: {
    flexDirection: 'row',
    marginTop: 20,
    alignSelf: 'center',
    width: 1283,
  },
  taskColumn: {
    backgroundColor: '#fff',
    width: 306,
    marginRight: 10,
    marginLeft: 10,
    borderRadius: 16,
    borderColor: '#e7ebeb',
    borderWidth: 1,
    paddingBottom: 10,
    minHeight: 150,
  },
  Navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
  },
  taskRow: {
    flexDirection: 'row',
    gap: 12,
    alignSelf: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  columnTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6e6e73',
  },
  taskCountText: {
    fontSize: 14,
    color: '#333',
    fontWeight: 600,
    paddingLeft: 7.5,
    paddingRight: 7.5,
    paddingVertical: 3.5,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  count: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderWidth: 0.75,
    borderColor: '#E5E5E5',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  taskTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: 600,
  },
  taskDateBox: {
    backgroundColor: '#F4F5F6',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    width: 91,
  },
  taskDate: {
    fontSize: 12,
    color: '#6E6E73',
    fontWeight: 400,
    fontFamily: 'Poppins',
  },
  taskDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 5,
  },
  avatarH: {
    width: 53,
    height: 53,
    borderRadius: 26.5,
  },
  members: {
    fontSize: 12,
    color: '#333',
    fontWeight: 500,
    marginLeft: 5,
    marginRight: 10,
  },
  comments: {
    fontSize: 12,
    color: '#6e6e73',
    fontWeight: 500,
    marginLeft: 5,
  },
  input: {
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 5,
  },
  addTaskButton: {
    backgroundColor: '#fff',
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
    justifyContent: 'center',
    borderColor: '#C0C0C0',
    borderStyle: 'dashed',
    borderWidth: 1,
    alignSelf: 'center',
    height: 38,
    margin: 20,
  },
  addTaskText: {
    color: '#6E6E73',
    fontWeight: 500,
  },

  profileImages: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  profileImage: {
    width: 34,
    height: 34,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#fff',
    zIndex: 10,
  },
  profileImage2: {
    width: 34,
    height: 34,
    borderRadius: 100,
    marginLeft: -4,
    borderWidth: 2,
    borderColor: '#fff',
  },
  taskColumnsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 16,
    borderColor: '#e7ebeb',
    borderWidth: 1,
    padding: 10,
    height: '100%',
  },
})

export default NativeTaskBoard
