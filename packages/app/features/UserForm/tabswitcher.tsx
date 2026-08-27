import React from 'react'
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native'

// Define the props type
interface TabSwitcherProps {
  tab: string // Current active tab
  setTab: (tab: string) => void // Function to set the current tab
}

const TabSwitcher: React.FC<TabSwitcherProps> = ({ tab, setTab }) => {
  return (
    <View style={styles.tabs}>
      <TouchableOpacity
        onPress={() => setTab('Personal')}
        style={tab === 'Personal' ? styles.activeTab : styles.tabs}
      >
        <Text
          style={tab === 'Personal' ? styles.activeTabText : styles.tabText}
        >
          Personal
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setTab('Contact')}
        style={tab === 'Contact' ? styles.activeTab : styles.tabs}
      >
        <Text style={tab === 'Contact' ? styles.activeTabText : styles.tabText}>
          Contact
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    
  },

  activeTab: {
    backgroundColor: '#000',
    paddingTop: 23,
    paddingBottom: 23,
    paddingLeft: 46,
    paddingRight: 46,
    borderRadius: 75,
  },
  tabText: {
    color: '#000',
    backgroundColor: '#DCDCDC',
    paddingTop: 23,
    paddingBottom: 23,
    paddingLeft: 46,
    paddingRight: 46,
    borderRadius: 75,
    fontSize: 16,
  },
  activeTabText: {
    color: '#fff',
    fontSize: 16,
  },
})

export default TabSwitcher
