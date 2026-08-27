import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native'
import { SolitoImage } from 'solito/image'
import Calendar from '../../assets/Calender1.png'
import { useDispatch } from 'react-redux'
import { createTask } from 'app/redux/actions/task'

const { width: screenWidth } = Dimensions.get('window')

type AddTaskProps = {
  addTaskToBoard: (newTask: any) => void
  onClose: () => void
}

const AddTask = ({ addTaskToBoard, onClose }: AddTaskProps) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Low',
    status: 'To Do',
    dueDate: '',
  })
  console.log(formData, 'This is Task form Data')
  const [showInput, setShowInput] = useState(false)
  const dispatch:any = useDispatch()
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAddTask = () => {
    if (formData.title.trim() === '') {
      Alert.alert('Error', 'Task title is required.')
      return
    }

    addTaskToBoard(formData)
    onClose()
  }

  const changePriority = () => {
    const priorities = ['Low', 'Medium', 'High']
    const currentIndex = priorities.indexOf(formData.priority)
    const nextPriority = priorities[(currentIndex + 1) % priorities.length]
    setFormData((prev) => ({ ...prev, priority: nextPriority }))
  }


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.top}>
        <Text style={styles.header}>Add a new task</Text>
        <TouchableOpacity onPress={onClose} style={styles.close}>
          <Text>X</Text>
        </TouchableOpacity>
      </View>

      {/* Task Title Input */}
      <TextInput
        style={styles.taskTitle}
        placeholder="Task title"
        value={formData.title}
        onChangeText={(text) => handleChange('title', text)}
      />

      {/* Priority Section */}
      <View style={styles.row}>
        <Text style={styles.label}>Priority:</Text>
        <TouchableOpacity style={styles.iconButton} onPress={changePriority}>
          <Text>{formData.priority}</Text>
        </TouchableOpacity>
      </View>

      {/* Assignees and Timeline */}
      <View style={styles.row}>
        <Text style={styles.label}>Expected timeline:</Text>
        <TouchableOpacity
          onPress={() => setShowInput(!showInput)}
          style={styles.iconButton}
        >
          <SolitoImage src={Calendar} alt="Calendar" style={styles.calendar} />
        </TouchableOpacity>
        {showInput && (
          <TextInput
            style={styles.input}
            placeholder="MM/DD/YYYY"
            value={formData.dueDate}
            onChangeText={(text) => handleChange('dueDate', text)}
            keyboardType="numeric"
          />
        )}
      </View>

      {/* Status Section */}
      <View style={styles.row}>
        <Text style={styles.label}>Status:</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Text>{formData.status}</Text>
        </TouchableOpacity>
      </View>

      {/* Description Input */}
      <TextInput
        style={styles.description}
        value={formData.description}
        onChangeText={(text) => handleChange('description', text)}
        multiline
        placeholder="Add a description..."
      />

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>Create </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F4F4',
    width: screenWidth * 0.9,
    alignSelf: 'center',
    borderRadius: 10,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  close: {
    padding: 5,
  },
  taskTitle: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderRadius: 8,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#777',
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: '#D1D9E2',
    marginLeft: 10,
    padding: 5,
    color: '#333',
  },
  description: {
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 8,
    textAlignVertical: 'top',
    height: 100,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 8,
  },
  createButton: {
    backgroundColor: '#262626',
    padding: 10,
    borderRadius: 8,
  },
  cancelButtonText: {
    color: '#777',
  },
  createButtonText: {
    color: '#FFF',
  },
  calendar: {
    width: 14,
    height: 14,
  },
})

export default AddTask
