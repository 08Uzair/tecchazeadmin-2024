import {
  Pressable,
  ScrollView,
  Text,
  View,
  Dimensions,
  Platform,
  RefreshControl,
} from 'react-native'
import { Link } from 'solito/link'
import moment from 'moment'
import { useRouter } from 'solito/router'
import Left_arrow from '../../assets/left_arrow.png'
import SearchIcon from '../../assets/search_icon.png'
import upperSvg from '../../assets/uppersvg.png'
import client from '../../api/client'
import BackgroundImage from '../../components/BackgroundImage'
import { TaskScrollView } from 'app/components/TaskList'
import { TaskDialog } from '../../design/Dialog/TaskDialog'
import { useCallback, useEffect, useState } from 'react'
import CustomCalendar from '../../components/CustomCalendar'
import { SolitoImage } from 'solito/image'

type Tasks = {
  _id: string
  title: string
  description: string
  status: string
}

export function Calendar() {
  const [tasks, setTasks] = useState<Tasks[]>([])
  const [refreshing, setRefreshing] = useState(false)
  const router = useRouter()
  const screenHeight = Dimensions.get('screen').height
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString())

  const fetchData = useCallback(async () => {
    setRefreshing(true)

    try {
      const result = await client.fetch(
        `*[_type == "task" && _createdAt >= $pastDate && _createdAt < $currentDate] {
          _id,
          title,
          description,
          status
        } | order(_createdAt desc)`,
        {
          currentDate: moment(selectedDate).endOf('day'),
          pastDate: moment(selectedDate).subtract(1, 'days').endOf('day'),
        },
      )

      setTasks(result)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setRefreshing(false)
    }
  }, [selectedDate])

  useEffect(() => {
    fetchData()
  }, [selectedDate, fetchData])

  const onRefresh = () => {
    fetchData()
  }

  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <BackgroundImage
        style={{ opacity: 0.4 }}
        source={upperSvg} // Correct usage for React Native
        resizeMode="cover"
      />
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingVertical: 20,
        }}
      >
        <Pressable
          onPress={() =>
            Platform.OS === 'web' ? router.push('/') : router.back()
          }
        >
          <SolitoImage
            src={Left_arrow}
            style={{ height: 40, width: 40 }}
            alt="menu icon"
          />
        </Pressable>
        <Link href="/profile">
          <SolitoImage
            src={SearchIcon}
            style={{ height: 30, width: 30 }}
            alt="search icon"
          />
        </Link>
      </View>

      {/* Calendar Month Date and Add Task Button */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <Text style={{ fontSize: 26 }}>
          {moment(selectedDate).format('MMM, YYYY')}
        </Text>
        <TaskDialog>
          <View
            style={{
              backgroundColor: '#262626',
              borderRadius: 20,
              paddingHorizontal: 18,
              paddingVertical: 12,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: 'white' }}>
              + Add Task
            </Text>
          </View>
        </TaskDialog>
      </View>

      {/* Calendar Carousel */}
      <CustomCalendar
        onSelectDate={(date) => setSelectedDate(new Date(date).toISOString())}
        selected={new Date()}
      />

      {/* Task List */}
      <Text style={{ fontSize: 28, fontWeight: '600' }}>Tasks</Text>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{
          paddingBottom: Platform.OS === 'web' ? 0 : screenHeight - 460,
        }}
      >
        <TaskScrollView tasks={tasks} />
      </ScrollView>
    </View>
  )
}
