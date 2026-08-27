import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Button,
  Dimensions,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from 'react-native'
import client from '../../api/client'
import { TaskCard } from '../../design/Card'
import CustomCarousel from '../Carousel'

type Tasks = {
  _id: string
  title: string
  description: string
  status: string
}

export function TaskScrollView({ tasks }: { tasks: Tasks[] }) {
  return (
    <View style={styles.taskScrollView}>
      {tasks?.length > 0 ? (
        tasks.map((task, index) => <TaskCard {...task} key={index} />)
      ) : (
        <View style={styles.noTaskView}>
          <Text style={styles.noTaskText}>No Task Found!</Text>
        </View>
      )}
    </View>
  )
}

const TaskList = () => {
  const [activeTab, setActiveTab] = useState('todo')
  const [tasks, setTasks] = useState<Tasks[]>([])
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = () => {
    fetchData()
  }

  const fetchData = async () => {
    setRefreshing(true)
    try {
      const result = await client.fetch(
        `*[_type == "task"]{_id, title, description, status} | order(_createdAt desc)`,
      )
      setTasks(result)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const screenHeight = Dimensions.get('screen').height
  const filteredTasks = tasks.filter((task) => task.status === activeTab)

  return (
    <View style={styles.container}>
      {/* Tab Buttons */}
      <View style={styles.tabs}>
        {['todo', 'inprogress', 'completed'].map((status) => (
          <Button
            key={status}
            title={status.charAt(0).toUpperCase() + status.slice(1)}
            onPress={() => setActiveTab(status)}
            color={activeTab === status ? '#000' : '#666'}
          />
        ))}
        {Platform.OS === 'web' && (
          <Button title="↺" onPress={fetchData} color="#000" />
        )}
      </View>

      {/* Carousel */}
      <View style={styles.carousel}>
        <CustomCarousel />
      </View>

      {/* Task List */}
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={{
            height: Platform.OS === 'web' ? 500 : screenHeight - 680,
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <TaskScrollView tasks={filteredTasks} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  carousel: {
    height: 240,
    marginVertical: 20,
  },
  safeArea: {
    flex: 1,
  },
  taskScrollView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  noTaskView: {
    marginTop: '10%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noTaskText: {
    fontSize: 30,
    color: 'gray',
  },
})

export default TaskList
