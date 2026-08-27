import { useState, useEffect } from 'react'
import {
  Dimensions,
  Text,
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Modal,
  SafeAreaView,
} from 'react-native'
import { useToast } from '../../design/Toast'
import Profile1 from '../../assets/female.png'
import Profile2 from '../../assets/male.png'
import { SolitoImage } from 'solito/image'
import AddProject from './addProject'
import TaskBoard from 'app/features/tasks'
import icon from '../../assets/desk-icon.png'
import DropdownMenu from '../DropdownMenu'
import { useRouter } from 'solito/router'
import { useDispatch, useSelector } from 'react-redux'
import { deleteProject, getProjects } from 'app/redux/actions/project'
function CustomGridView() {
  const route = useRouter()
  const { showToast } = useToast()
  const [isHorizontalScroll, setIsHorizontalScroll] = useState(false)
  const [modalVisible, setModalVisible] = useState(false) // Add Project modal

  const [data, setData] = useState()
  const dispatch: any = useDispatch()

  const projects = useSelector((state: any) => state.projectReducer.data)
  console.log(projects, 'Projects')

  useEffect(() => {
    dispatch(getProjects())
  }, [dispatch])
  useEffect(() => {
    setData(projects)
  }, [projects])
  // console.log(projects.length, 'Projects Length')

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = Dimensions.get('window').width
      setIsHorizontalScroll(screenWidth <= 600)
    }

    // Initial setup
    handleResize()

    // Add event listener
    const subscription = Dimensions.addEventListener('change', handleResize)

    // Cleanup on unmount
    return () => {
      subscription?.remove()
    }
  }, [])

  const handleDelete = async (id: any) => {
    try {
      await dispatch(deleteProject(id)) // Send mainData with interest as string
      showToast('Project Deleted Sucessfully', 'success', 'bottom-left')
      if (typeof window !== 'undefined' && window.localStorage) {
        window.location.reload()
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleNavigate = (id: any) => {
    route.push(`/tasks/${id}`)
  }

  interface Project {
    id: number
    name: string
    progress: number
    label?: string
  }

  const getProgressBarColor = (progress: number): string => {
    if (progress === 45) return '#FFBE18'
    if (progress === 100) return '#31A55C'
    return '#000'
  }

  // const totalProjects = data.length
  // const completedProjects = data.filter((item) => item.progress === 100).length
  // const projectsInProgress = data.filter(
  //   (item) => item.progress > 0 && item.progress < 100,
  // ).length

  interface Project {
    documentId: number
    title: string
    label?: string
  }

  interface CarouselItem {
    documentId: number
    title: string
    label?: string
    isStarred?: boolean
  }

  const renderItem = ({ item }: { item: CarouselItem }) => {
    const isNew = item?.label === 'New'
    const textColor = isNew ? '#fff' : '#000'
    const featureTextColor = isNew ? '#fff' : '#000'
    const isStarFilled = item?.isStarred

    return (
      <TouchableOpacity
        onPress={() => route.push(`/tasks/${item?.documentId}`)}
      >
        <View
          style={[styles.card, { backgroundColor: isNew ? '#262626' : '#fff' }]}
        >
          <View style={styles.cardHeader}>
            <Text style={[styles.projectTitle, { color: textColor }]}>
              {item?.title}
            </Text>
            {item?.label == 'New' ? (
              <></>
            ) : (
              <SolitoImage width={10} height={10} src={icon} alt="icon" />
            )}

            {item?.label && (
              <Text
                style={[
                  styles.status,
                  { color: isNew ? '#88ff88' : '#31A55C' },
                ]}
              >
                {item.label}
              </Text>
            )}
          </View>
          <View style={styles.features}>
            <Text style={[styles.featureItem, { color: featureTextColor }]}>
              - Wireframes
            </Text>
            <Text style={[styles.featureItem, { color: featureTextColor }]}>
              - Prototypes
            </Text>
            <Text style={[styles.featureItem, { color: featureTextColor }]}>
              - Mockups
            </Text>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.profileImages}>
              <SolitoImage
                src={Profile1}
                style={styles.profileImage}
                alt="Profile of team member 1"
              />
              <SolitoImage
                src={Profile2}
                style={styles.profileImage2}
                alt="Profile of team member 2"
              />
            </View>
            <View style={styles.progressHeader}>
              <View style={styles.header}>
                <Text style={[styles.progressText, { color: textColor }]}>
                  Progress
                </Text>
                <Text style={[styles.progressPercentage, { color: textColor }]}>
                  {/* {item?.progress}% */}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      // width: `${item?.progress}%`,
                      // backgroundColor: getProgressBarColor(item?.progress),
                    },
                  ]}
                />
              </View>
            </View>
          </View>
          <View style={styles.footer}>
            <Text style={[styles.activeRecently, { color: featureTextColor }]}>
              Active recently
            </Text>
            <View style={styles.footerIcons}>
              <TouchableOpacity
              // onPress={() => handleStarClick(item.id)}
              >
                <Text
                  style={[
                    styles.icon,
                    { color: isStarFilled ? '#000' : textColor },
                  ]}
                >
                  {isStarFilled ? '★' : '☆'}
                </Text>
              </TouchableOpacity>
              <DropdownMenu
                trigger={
                  <Text style={[styles.icon, { color: textColor }]}>⋮</Text>
                }
                options={[
                  {
                    label: 'View more Details',
                    action: () => handleNavigate(item.documentId),
                  },
                  {
                    label: 'Delete',
                    action: () => handleDelete(item.documentId),
                  },
                ]}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  console.log('isHorizontalScroll', isHorizontalScroll)

  return (
    <SafeAreaView style={styles.container}>
      {/* Project Summary */}
      <View className="my-10 flex w-full flex-col md:mb-6 md:mt-0 md:flex-row md:flex-wrap lg:flex-nowrap">
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.summaryScrollView}
          className="mb-10 w-full md:mb-0"
          //  style={styles.projectSummary}
        >
          <View className="mr-5 flex min-w-[150px] flex-col items-center justify-center gap-2 rounded-[10px] bg-white px-[20px] py-[16px] md:min-w-[230px] md:flex-row md:justify-between md:rounded-[30px]">
            <Text style={styles.FontColor}>Total Projects</Text>
            <Text>{projects?.length || 0}</Text>
          </View>
          <View className="mr-5 flex min-w-[150px] flex-col items-center justify-center gap-2 rounded-[10px] bg-white px-[20px] py-[16px] md:min-w-[230px] md:flex-row md:justify-between md:rounded-[30px]">
            <Text style={styles.FontColor}>Completed Projects</Text>
            <Text>Completed Projects</Text>
          </View>
          <View className="mr-5 flex min-w-[150px] flex-col items-center justify-center gap-2 rounded-[10px] bg-white px-[20px] py-[16px] md:min-w-[230px] md:flex-row md:justify-between md:rounded-[30px]">
            <Text style={styles.FontColor}>In Progress</Text>
            <Text>Projects InProgress</Text>
          </View>
        </ScrollView>
        {/* Add Project Button for mobile view */}
        <View>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Text className="mb-10 rounded-[30px] bg-black px-[30px] py-[15px] text-center text-white">
              Add Project +
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Grid of projects */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal={isHorizontalScroll} // Enable horizontal scrolling for mobile
        // numColumns={isHorizontalScroll ? 1 : numColumns}
        showsHorizontalScrollIndicator={false} // Hide the horizontal scroll bar for a cleaner UI
        contentContainerStyle={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          // justifyContent: 'center',
          marginBottom: 50,
        }}
        className="w-full "
      />

      {/* Modal for Add Project */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)} // To handle closing modal on Android's back button
      >
        <View style={styles.modalContainer}>
          <AddProject
            onClose={() => setModalVisible(false)}
            // onAddProject={addNewProject}
          />
        </View>
      </Modal>

      {/* TaskBoard Modal */}
      {/* <Modal
        visible={taskBoardVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <TaskBoard
            // project={selectedProject}
            onClose={() => setTaskBoardVisible(false)}
          />
        </View>
      </Modal> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 310, // Adjust card width to take up most of the screen for single column
    height: 310,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'space-between',
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.8,
    // shadowRadius: 4,
    // elevation: 5,
    margin: 10,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginBottom: 20,
    marginLeft: 80,
    marginRight: 80,
  },
  projectSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    textAlign: 'center',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: '#fff',
    borderRadius: 30,
    marginLeft: 10,
    marginRight: 10,
    width: 230,
  },
  addProjectButton: {
    marginTop: 0,
  },
  addProjectText: {
    paddingTop: 15,
    paddingBottom: 15,
    paddingLeft: 30,
    paddingRight: 30,
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: 30,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  features: {
    marginTop: 12,
  },
  featureItem: {
    fontSize: 14,
    marginBottom: 6,
    marginTop: 6,
  },
  progressContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    alignContent: 'center',
    alignItems: 'center',
  },
  profileImages: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#000',
    zIndex: 10,
  },
  profileImage2: {
    width: 36,
    height: 36,
    borderRadius: 15,
    marginLeft: -4,
    borderWidth: 2,
    borderColor: '#000',
  },
  progressHeader: {
    marginTop: 5,
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: 36,
    alignSelf: 'stretch',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
  },
  progressText: {
    fontWeight: 'normal',
    fontSize: 14,
  },
  progressPercentage: {
    fontWeight: 'normal',
    fontSize: 14,
  },
  progressBar: {
    width: 150,
    height: 8,
    backgroundColor: '#e0e0df',
    borderRadius: 2,
    marginTop: 5,
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  footer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'center',
  },
  activeRecently: {
    fontWeight: 'normal',
    fontSize: 14,
  },
  footerIcons: {
    flexDirection: 'row',
  },
  icon: {
    fontSize: 24,
    height: 32,
    width: 32,
    marginLeft: 10,
  },
  summaryScrollView: {
    alignItems: 'center',
  },
  summaryM: {
    flexDirection: 'row',
  },
  summaryTextM: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    width: 149,
    height: 106,
    marginLeft: 10,
    gap: 20,
    fontSize: 16,
  },
  FontColor: {
    color: '#6e6e73',
  },
  addProjectButtonM: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  addProjectTextM: {
    width: 350,
    height: 54,
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: 30,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: { backgroundColor: '#f4f4f4', height: '100%' },
})

export default CustomGridView
