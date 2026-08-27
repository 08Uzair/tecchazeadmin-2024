'use client'
import React, { useEffect, useState } from 'react'
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Platform,
  Text,
  TouchableOpacity,
  ImageBackground,
} from 'react-native'
import Bg from '../../assets/bg.png'
import Navigation from 'app/navigation/web/navigation'
import SplashScreenAnimation from '../../components/SplashScreen'
import { useToast } from '../../design/Toast'
// Check if running in a web (Next.js) environment
const isWeb = Platform.OS === 'web'

// Shared Logic for both Next.js (Web) and Expo (Mobile)
const useProfileForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    phone: '',
    email: '',
    role: '',
    referencedBy: '',
    instagram: '',
    linkedin: '',
  })
  const [errors, setErrors] = useState({
    email: '',
    phone: '',
  })

  const validate = () => {
    let isValid = true
    const newErrors = { email: '', phone: '' }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address'
      isValid = false
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleChange = (name: string, value: string) => {
    setFormData((prevData) => ({ ...prevData, [name]: value }))
  }

  const handleSubmit = () => {
    if (validate()) {
      console.log(formData) // Replace with actual submission logic
      return formData
    } else {
      console.log('Form has errors')
    }
  }

  const handleReset = () => {
    setFormData({
      name: '',
      dob: '',
      phone: '',
      email: '',
      role: '',
      referencedBy: '',
      instagram: '',
      linkedin: '',
    })
    setErrors({ email: '', phone: '' })
  }

  return {
    formData,
    handleChange,
    handleSubmit,
    handleReset,
    errors,
  }
}

// Define props for InputField
interface InputFieldProps {
  label: string
  value: string
  onChange: (name: string, value: string) => void
  name: string
  placeholder: string
  error?: string | null // Change here to allow string, null, or undefined
  type?: string
}

// Reusable Input Component for Web and Mobile
const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  name,
  placeholder,
  error = null, // Make error optional by providing a default value
  type = 'text',
}) => {
  if (isWeb) {
    return (
      <div>
        <label className="font-poppins text-base font-normal leading-normal">
          {label}
        </label>
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          className={`w-full border-b-2 bg-transparent py-2 ${error ? 'border-red-500' : 'border-black'}`}
          required
        />
        {error && <p className="text-red-500">{error}</p>}
      </div>
    )
  } else {
    return (
      <View style={{ marginBottom: 15 }}>
        <Text>{label}</Text>
        <TextInput
          value={value}
          placeholder={placeholder}
          onChangeText={(text) => onChange(name, text)}
        />
      </View>
    )
  }
}

// For Web (Next.js)
const NextProfileForm = ({ navigation }: any) => {
  const [selected, setSelected] = useState<number | null>(null)
  const [isSplashScreenLoaded, setIsSplashScreenLoaded] = useState(false)
  const [localData, setLocalData] = useState<any>(null)
  const { showToast } = useToast()
  const dispatch: any = useDispatch()

  // Form state to store user input data
  const [userData, setUserData] = useState<Record<string, string>>({})
  // console.log(userData, 'this is user data')

  // Handle form field changes
  const handleChangeUserData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setUserData((prevData) => {
      const updatedData = { ...prevData }

      if (value.length > 0) {
        updatedData[name] = value // Add/update the field if it has a value
      } else {
        delete updatedData[name] // Remove the field if empty
      }

      return updatedData
    })
  }

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('profile') || '{}')
    setLocalData(data?.user || {})
  }, [])

  const handleUpdateProfile = async () => {
    try {
      if (localData?.id) {
        const updatedProfile = { ...localData, ...userData } // Merge new + old data

        await dispatch(updateUser(localData.id, updatedProfile))

        localStorage.setItem(
          'profile',
          JSON.stringify({ user: updatedProfile }),
        ) // Save updated profile

        setLocalData(updatedProfile) // Update state to reflect changes

        showToast('Profile Updated Successfully', 'success', 'bottom-left')
      }
    } catch (error) {
      console.log(error)
    }
  }

  if (!isSplashScreenLoaded) {
    return (
      <SplashScreenAnimation
        onAnimationComplete={() => setIsSplashScreenLoaded(true)}
      />
    )
  }

  const data = [
    { day: 'Mon', date: '1' },
    { day: 'Tue', date: '2' },
    { day: 'Wed', date: '3' },
    { day: 'Thu', date: '4' },
    { day: 'Fri', date: '5' },
    { day: 'Sat', date: '6' },
    { day: 'Sun', date: '7' },
    { day: 'Mon', date: '8' },
    { day: 'Tue', date: '9' },
    { day: 'Wed', date: '10' },
  ]

  return (
    <>
      <div className="mb-[4rem] flex w-full items-center justify-center bg-[#F4F4F4]">
        <div className="mx-4 w-full max-w-screen-xl p-6">
          {/* Header */}
          <div className="mb-8 flex justify-start">
            <button className="h-[70px] w-[200px] rounded-[80px] bg-[#262626] text-[16px] font-semibold text-white">
              Personal Details
            </button>
          </div>

          <div className="flex items-center justify-around">
            {/* Left Column */}
            <div className="mr-[130px] w-full">
              {/* Name */}
              <div className="mb-8">
                <label className="mb-2 block text-sm">Name*</label>
                <input
                  type="text"
                  value={localData?.username || ''}
                  className="w-full border-b-[2px] border-gray-600 bg-[#F4F4F4] pb-2 text-lg font-bold focus:outline-none"
                  disabled
                />
              </div>

              {/* Phone Number */}
              <div className="mb-8">
                <label className="mb-2 block text-sm">Phone No*</label>
                <input
                  type="number"
                  name="phone"
                  value={userData.phone || ''||localData.phone}
                  onChange={handleChangeUserData}
                  className="w-full border-b-[2px] border-gray-600 bg-[#F4F4F4] pb-2 text-lg font-bold focus:outline-none"
                />
              </div>

              {/* Change Password */}
              <div>
                <label className="mb-2 block text-sm">Change Password</label>
                <input
                  type="password"
                  name="password"
                  value={userData.password || ''||localData.password}
                  onChange={handleChangeUserData}
                  className="w-full border-b-[2px] border-gray-600 bg-[#F4F4F4] pb-2 text-lg focus:outline-none"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="ml-[130px] w-full">
              {/* Date of Birth */}
              <div className="mb-8">
                <label className="mb-2 block text-sm">Date of Birth*</label>
                <input
                  type="date"
                  name="DOB"
                  value={userData.DOB || ''||localData.DOB}
                  onChange={handleChangeUserData}
                  className="w-full border-b-[2px] border-gray-600 bg-[#F4F4F4] pb-2 text-lg font-bold focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="mb-8">
                <label className="mb-2 block text-sm">Email-id*</label>
                <input
                  type="email"
                  value={localData?.email || ''}
                  disabled
                  className="w-full border-b-[2px] border-gray-600 bg-[#F4F4F4] pb-2 text-lg font-bold focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-12 flex items-center gap-6">
            <button
              type="button"
              className="rounded-full border border-b-[2px] border-black px-8 py-3 transition hover:bg-gray-100"
              onClick={() => setUserData({})}
            >
              Reset
            </button>
            <button
              type="button"
              className="rounded-full bg-[#262626] px-8 py-3 text-white transition hover:bg-gray-800"
              onClick={handleUpdateProfile}
            >
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Attendance Section */}
      <div className="flex items-center justify-center">
        <div className="max-w-7xl rounded-lg">
          <h1 className="mb-6 ml-[3.5rem] text-xl font-semibold text-gray-800">
            Attendance Detail
          </h1>

          <div className="flex flex-wrap items-center justify-center">
            {data.map((item, index) => (
              <div
                key={index}
                onClick={() => setSelected(index)}
                className={`m-2 flex cursor-pointer flex-col items-center justify-center rounded-[25px] ${
                  selected === index
                    ? 'bg-[#262626] text-[#fff]'
                    : 'bg-gray-100'
                }`}
              >
                <div className="flex h-[50px] w-[55px] items-center justify-center text-center">
                  <h1>{item.day}</h1>
                </div>
                <div className="flex h-[50px] w-[55px] items-center justify-center text-center">
                  <h2>{item.date}</h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// For Mobile (Expo)
import AppBg from '../../assets/AppBg.png'
import PersonalForm from '../../features/UserForm/personal'
import TabSwitcher from '../../features/UserForm/tabswitcher'
import ContactForm from '../../features/UserForm/contactform'
import Navigator from '../Navigator'
import { updateUser } from 'app/redux/actions/auth'
import { useDispatch } from 'react-redux'

const ExpoProfileForm = () => {
  const [tab, setTab] = useState('Personal')
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [referencedBy, setReferencedBy] = useState('')
  const [instagram, setInstagram] = useState('')
  const [linkedin, setLinkedin] = useState('')
  const handleSave = () => {
    const details = {
      name,
      dob,
      phone,
      email,
      role,
      referencedBy,
      instagram,
      linkedin,
    }
    console.log(details)
    Alert.alert('Profile Saved', JSON.stringify(details))
  }

  return (
    <ImageBackground source={AppBg} style={styles.container}>
      <TabSwitcher tab={tab} setTab={setTab} />
      {tab === 'Personal' && (
        <PersonalForm
          name={name}
          setName={setName}
          dob={dob}
          setDob={setDob}
          phone={phone}
          setPhone={setPhone}
          email={email}
          setEmail={setEmail}
          role={role}
          setRole={setRole}
          referencedBy={referencedBy}
          setReferencedBy={setReferencedBy}
        />
      )}
      {tab === 'Contact' && (
        <ContactForm
          phone={phone}
          setPhone={setPhone}
          email={email}
          setEmail={setEmail}
          instagram={instagram}
          setInstagram={setInstagram}
          linkedin={linkedin}
          setLinkedin={setLinkedin}
        />
      )}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </ImageBackground>
  )
}

// Export based on the environment
export default isWeb ? NextProfileForm : ExpoProfileForm

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  },
  saveText: {
    backgroundColor: '#000',
    borderRadius: 75,
    color: '#fff',
    paddingTop: 23,
    paddingBottom: 23,
    paddingLeft: 46,
    paddingRight: 46,
    textAlign: 'center',
  },
})

{
  /*   <div
      style={{
        backgroundImage: `url(${Bg.src})`,
        backgroundSize: 'cover',
        height: 'full',
      }}
    >
      <div className="relative min-h-screen w-full">
        <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center">
          <form
            className="my-10 flex w-full items-start justify-between space-x-8 px-20"
            onSubmit={(e) => {
              e.preventDefault()
              handleSubmit()
            }}
          >
            <div className="w-1/2 space-y-6 pr-8">
              <h2 className="font-poppins mb-20 flex h-[70px] w-[156px] items-center justify-center rounded-full bg-[#262626] text-center text-[16px] font-semibold text-white">
                Personal
              </h2>
              <InputField
                label="Name*"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
              />
              <InputField
                label="Date of Birth*"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                placeholder="Select your date of birth" // Add placeholder
              />
              <InputField
                label="Phone No*"
                name="phone"
                placeholder="Enter your mobile Number"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <InputField
                label="Email-Id*"
                name="email"
                type="email"
                placeholder="Enter Your Email Id"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                label="Role*"
                name="role"
                placeholder="Role"
                value={formData.role}
                onChange={handleChange}
              />
              <InputField
                label="Referred By*"
                name="referencedBy"
                placeholder="Enter Name"
                value={formData.referencedBy}
                onChange={handleChange}
              />
            </div>

            <div className="h-screen w-0 border-l-2 border-black"></div>

            <div className="w-1/2 space-y-6 pl-8">
              <h2 className="font-poppins mb-20 flex h-[70px] w-[156px] items-center justify-center rounded-full bg-[#262626] text-center text-[16px] font-semibold text-white">
                Contact
              </h2>
              <InputField
                label="Phone No*"
                name="phone"
                placeholder="Enter your mobile Number"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <InputField
                label="Email-Id*"
                name="email"
                type="email"
                placeholder="Enter Your Email Id"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                label="Instagram"
                name="instagram"
                placeholder="Instagram username"
                value={formData.instagram}
                onChange={handleChange}
              />
              <InputField
                label="LinkedIn"
                name="linkedin"
                placeholder="LinkedIn Account"
                value={formData.linkedin}
                onChange={handleChange}
              />
            </div>
          </form>

          <div className="w-full px-5">
            <div className="mb-5 mt-10 flex justify-end space-x-5">
              <button
                type="button"
                onClick={handleReset}
                className="flex h-[56px] w-[106px] justify-center rounded-[80px] border-2 border-black bg-black px-[30px] py-[15px] text-white hover:bg-white hover:text-black"
              >
                Reset
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                className="flex h-[56px] w-[106px] justify-center rounded-[80px] border-2 border-black bg-black px-[30px] py-[15px] text-white hover:bg-white hover:text-black"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div> */
}
