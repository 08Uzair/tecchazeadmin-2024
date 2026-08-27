import { Platform } from 'react-native'
import { createParam } from 'solito'
import NativeTaskBoard from './TaskBoard.native'
import WebTaskBoard from './TaskBoard.web'
import NativeTaskBoard2 from './TaskBoard2.native'

const { useParam } = createParam<{ id: string }>()
// import NativeTaskBoard2 from './TaskBoard.native.2'

// Check if running in a web (Next.js) environment

// export default isWeb ? <WebTaskBoard id={id} /> : <NativeTaskBoard2 id={id} />

export const TaskBoard = () => {
  const isWeb = Platform.OS === 'web'
  if (isWeb) {
    return <WebTaskBoard />
  }

  return <NativeTaskBoard project={[]} onClose={() => {}} />
}

export default TaskBoard
