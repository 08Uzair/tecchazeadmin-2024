import { Platform } from 'react-native'
import NativeTaskBoard from './TaskBoard.native'
import WebTaskBoard from './TaskBoard.web'
import NativeTaskBoard2 from './TaskBoard2.native'
import { createParam } from 'solito'
import { Link } from 'solito/link'

const { useParam } = createParam<{ id: string }>()
// import NativeTaskBoard2 from './TaskBoard.native.2'

// Check if running in a web (Next.js) environment

// export default isWeb ? <WebTaskBoard id={id} /> : <NativeTaskBoard2 id={id} />

export const TaskBoard = () => {
  const isWeb = Platform.OS === 'web'
  const [id] = useParam('id')
  if (isWeb) {
    return <WebTaskBoard id={id} />
  }

  return <NativeTaskBoard2 id={id} />
}
