import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import { useToast } from '../../design/Toast'
import Constants from 'expo-constants'
import { createProject, getProjects } from 'app/redux/actions/project'

interface CreateNewProjectScreenProps {
  onClose: () => void
}

export default function CreateNewProjectScreen({
  onClose,
}: CreateNewProjectScreenProps) {
  const [projectData, setProjectData] = useState({
    title: '',
    expectedTime: '',
    note: '',
    startDate: new Date().toISOString().split('T')[0],
    interest: [] as string[], // Array for UI interactions
  })

  // Store the full formatted data in mainData (interest as string)
  const [mainData, setMainData] = useState({
    title: '',
    expectedTime: '',
    note: '',
    startDate: new Date().toISOString().split('T')[0],
    interest: '', // Store as string in mainData
  })

  const dispatch: any = useDispatch()
  const { showToast } = useToast()
  const handleInterestToggle = (interest: string) => {
    setProjectData((prevData) => {
      const updatedInterest = prevData.interest.includes(interest)
        ? prevData.interest.filter((item) => item !== interest)
        : [...prevData.interest, interest]

      const formattedData = {
        ...prevData,
        interest: updatedInterest,
      }

      // Update mainData with interest as a string
      setMainData({
        ...formattedData,
        interest: updatedInterest.join(', '), // Convert array to string
      })

      return formattedData
    })
  }

  const handleInputChange = (
    field: keyof typeof projectData,
    value: string,
  ) => {
    setProjectData((prev) => {
      const updatedData = { ...prev, [field]: value }

      // Sync mainData with updated input fields
      setMainData({
        ...updatedData,
        interest: updatedData.interest.join(', '), // Convert array to string
      })

      return updatedData
    })
  }

  const handleCreateProject = async () => {
    try {
      await dispatch(createProject(mainData)) // Send mainData with interest as string
      showToast('Project Created Sucessfully', 'success', 'bottom-left')
      onClose()
      if (typeof window !== 'undefined' && window.localStorage) {
        window.location.reload()
      }

      // onClose
    } catch (error) {
      console.log(error)
    }
  }

  console.log('Main Data:', mainData)

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <Text style={styles.header}>Create new project</Text>
        <Text style={styles.subHeader}>
          Don’t worry - You can always customize this later in settings
        </Text>
      </View>

      <View>
        {/* Project Title Input */}
        <Text style={styles.label}>Project title</Text>
        <TextInput
          value={projectData.title}
          onChangeText={(text) => handleInputChange('title', text)}
          style={styles.input}
        />

        {/* Interested In Section */}
        <Text style={styles.label}>Interested in</Text>
        <View style={styles.interestContainer}>
          {[
            'Web Design',
            'Product Design',
            'UI/UX Design',
            'Digital Ad Design',
            'Logo Design',
          ].map((interest) => (
            <Pressable
              key={interest}
              onPress={() => handleInterestToggle(interest)}
              style={[
                styles.interestButton,
                projectData.interest.includes(interest)
                  ? styles.interestSelected
                  : styles.interestUnselected,
              ]}
            >
              <Text
                style={
                  projectData.interest.includes(interest)
                    ? styles.selectedText
                    : styles.unselectedText
                }
              >
                {interest}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Expected Timeline Input */}
        <Text style={styles.label}>Expected Time</Text>
        <TextInput
          value={projectData.expectedTime}
          placeholder="yyyy-mm-dd"
          keyboardType="numeric"
          onChangeText={(text) => handleInputChange('expectedTime', text)}
          style={styles.input}
        />

        {/* Note or Comments */}
        <Text style={styles.label}>Any note or comments</Text>
        <TextInput
          value={projectData.note}
          onChangeText={(text) => handleInputChange('note', text)}
          style={[styles.input, styles.noteInput]}
          multiline
        />
      </View>

      {/* Create Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={onClose}>
          <Text style={styles.buttonTextC}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleCreateProject}>
          <Text style={styles.buttonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

// Styles for the component
const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
    borderRadius: 10,
    height: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: !isNaN(Number(Constants?.statusBarHeight))
      ? Number(Constants?.statusBarHeight) + 10
      : 20,
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  subHeader: {
    color: 'gray',
    fontSize: 14,
    fontWeight: '400',
  },
  label: {
    color: 'gray',
    marginTop: 20,
    fontWeight: '400',
    fontSize: 16,
    marginBottom: 2,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  interestContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 10,
  },
  interestButton: {
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
    marginBottom: 10,
  },
  interestSelected: {
    backgroundColor: '#d1e7ff',
    borderColor: '#007bff',
    borderWidth: 1,
  },
  interestUnselected: {
    borderWidth: 1,
    borderColor: '#E1E5E5',
  },
  selectedText: {
    color: '#007bff',
  },
  unselectedText: {
    color: '#000',
  },
  noteInput: {
    height: 100,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 100,
  },
  button: {
    alignSelf: 'center',
    margin: 20,
    textAlign: 'center',
  },
  buttonText: {
    width: 104,
    height: 44,
    backgroundColor: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    borderRadius: 20,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextC: {
    width: 104,
    height: 44,
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6E6E73',
    borderRadius: 20,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
})
