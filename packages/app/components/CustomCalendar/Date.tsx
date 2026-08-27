import moment, { Moment } from 'moment'
import { Pressable, Text, View } from 'react-native'

type DatePickerProps = {
  date: Date | Moment
  onSelectDate?: (date: string) => void
  selected?: Date
}

const DatePicker = ({ date, onSelectDate, selected }: DatePickerProps) => {
  /**
   * use moment to compare the date to today
   * if today, show 'Today'
   * if not today, show day of the week e.g 'Mon', 'Tue', 'Wed'
   */
  const day = moment(date).format('dd')
  // get the day number e.g 1, 2, 3, 4, 5, 6, 7
  const dayNumber = moment(date).format('D')

  // get the full date e.g 2021-01-01 - we'll use this to compare the date to the selected date
  const fullDate = moment(date).startOf('day')
  const selectedDate = moment(selected).startOf('day')
  const isSelected = fullDate.isSame(selectedDate)

  return (
    <Pressable
      onPress={() =>
        onSelectDate && onSelectDate(moment(fullDate).format('YYYY-MM-DD'))
      }
    >
      <View
        className={`flex h-[100px] flex-col items-center justify-around rounded-[50px] py-[20px] ${isSelected ? 'bg-[#262626]' : 'bg-transparent'} px-4 hover:bg-[#25252538] lg:mx-4`}
      >
        <Text
          className={`${isSelected ? 'text-white' : 'text-black'} text-[12px] font-bold  lg:text-[18px]`}
        >
          {day}
        </Text>
        <View />
        <Text
          className={`${isSelected ? 'text-white' : 'text-black'} text-[12px] font-bold lg:text-[18px]`}
        >
          {dayNumber}
        </Text>
      </View>
    </Pressable>
  )
}

export default DatePicker
