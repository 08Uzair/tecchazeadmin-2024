import moment, { Moment } from 'moment'
import { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import DatePicker from './Date'

type CustomCalendarProps = {
  onSelectDate: (date: string) => void
  selected?: Date
}

const CustomCalendar = ({ onSelectDate, selected }: CustomCalendarProps) => {
  const [dates, setDates] = useState<Moment[]>([])
  const [selectedDate, setSelectedDate] = useState<any>()

  // get the dates from today to 10 days from now, format them as strings and store them in state
  const getDates = () => {
    const _dates: Moment[] = []
    const fututreDaysToInclude = 100
    const pastDaysToInclude = 3
    for (let i = -pastDaysToInclude; i <= fututreDaysToInclude; i++) {
      const date = moment().add(i, 'days')
      _dates.push(date)
    }
    setDates(_dates)
  }

  useEffect(() => {
    getDates()
  }, [])

  return (
    <>
      <View style={styles.dateSection}>
        <View style={styles.scroll}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {dates.map((date, index) => (
              <DatePicker
                key={index}
                date={date}
                onSelectDate={(e) => {
                  setSelectedDate(e)
                  onSelectDate(e)
                }}
                selected={selectedDate || selected}
              />
            ))}
          </ScrollView>
        </View>
      </View>
    </>
  )
}

export default CustomCalendar

const styles = StyleSheet.create({
  dateSection: {
    width: '100%',
    paddingTop: 16,
  },
  scroll: {
    height: 150,
  },
})
