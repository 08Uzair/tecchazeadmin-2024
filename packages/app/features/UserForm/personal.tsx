import React from 'react'
import { View, Text, TextInput, StyleSheet } from 'react-native'

// Define the props type
interface PersonalFormProps {
  name: string
  setName: (value: string) => void
  dob: string
  setDob: (value: string) => void
  phone: string
  setPhone: (value: string) => void
  email: string
  setEmail: (value: string) => void
  role: string
  setRole: (value: string) => void
  referencedBy: string
  setReferencedBy: (value: string) => void
}

const PersonalForm: React.FC<PersonalFormProps> = ({
  name,
  setName,
  dob,
  setDob,
  phone,
  setPhone,
  email,
  setEmail,
  role,
  setRole,
  referencedBy,
  setReferencedBy,
}) => {
  return (
    <View style={styles.form}>
      <Text style={styles.label}>Name*</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={(text) => setName(text)}
        placeholder="Enter your name"
        placeholderTextColor="#888" // Adjust placeholder text color
      />

      <Text style={styles.label}>Date of Birth*</Text>
      <TextInput
        style={styles.input}
        value={dob}
        onChangeText={(text) => setDob(text)}
        placeholder="Enter your date of birth"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>Phone No*</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={(text) => setPhone(text)}
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>Email-id*</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={(text) => setEmail(text)}
        placeholder="Enter your email"
        keyboardType="email-address"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>Role*</Text>
      <TextInput
        style={styles.input}
        value={role}
        onChangeText={(text) => setRole(text)}
        placeholder="Enter your role"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>Referenced by</Text>
      <TextInput
        style={styles.input}
        value={referencedBy}
        onChangeText={(text) => setReferencedBy(text)}
        placeholder="Enter reference"
        placeholderTextColor="#888"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  form: {
    marginTop:20,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginVertical: 5,
    color: '#333', // Add consistent color for labels
  },
  input: {
    borderColor: '#000',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderBottomWidth: 2,
    fontSize: 16,
  },
})

export default PersonalForm
