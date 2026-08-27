import React from 'react'
import { View, Text, TextInput, StyleSheet } from 'react-native'

// Define the props type
interface ContactFormProps {
  phone: string
  setPhone: (value: string) => void
  email: string
  setEmail: (value: string) => void
  instagram: string
  setInstagram: (value: string) => void
  linkedin: string
  setLinkedin: (value: string) => void
}

const ContactForm: React.FC<ContactFormProps> = ({
  phone,
  setPhone,
  email,
  setEmail,
  instagram,
  setInstagram,
  linkedin,
  setLinkedin,
}) => {
  return (
    <View style={styles.form}>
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

      <Text style={styles.label}>Instagram</Text>
      <TextInput
        style={styles.input}
        value={instagram}
        onChangeText={(text) => setInstagram(text)}
        placeholder="Enter your Instagram username"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>LinkedIn</Text>
      <TextInput
        style={styles.input}
        value={linkedin}
        onChangeText={(text) => setLinkedin(text)}
        placeholder="Enter your LinkedIn profile"
        placeholderTextColor="#888"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  form: {
    marginTop: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginVertical: 5,
    color: '#333',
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

export default ContactForm
