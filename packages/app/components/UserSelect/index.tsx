import client from '../../api/client'
import { SelectInput } from '../../design/SelectInput'
import { useEffect, useState } from 'react'
import { View } from 'react-native'

type User = {
  name: string
}

type ItemsProps = { label: string; value: string }
const UserSelect = (props: any) => {
  const [users, setUsers] = useState<ItemsProps[]>([])
  const [isFetching, setIsFetching] = useState<boolean>(false)

  const fetchUsers = async () => {
    setIsFetching(true)
    try {
      const result = await client.fetch(`*[_type == "user"]{
  name
        }`)

      let userList: ItemsProps[] = []
      result?.map((user: User) =>
        userList.push({ label: user.name, value: user.name }),
      )

      // console.log(' user Result:', result?.length, JSON.stringify(result))
      setIsFetching(false)
      if (userList.length > 0) {
        setUsers(userList)
      }
    } catch (error) {
      setIsFetching(false)

      console.error('Error fetching data:', error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <View>
      {/* <SelectInput
        items={users ?? []}
        onValueChange={props?.onValueChange}
        id="select-demo-2"
        native={false}
        selectLabel="Select User"
        // {...props}
      /> */}
    </View>
  )
}

export default UserSelect
