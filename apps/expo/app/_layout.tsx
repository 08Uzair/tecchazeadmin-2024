import { Provider } from 'app/provider'
import { Stack } from 'expo-router'
// Import your global CSS file
import '../global.css'

export default function Root() {
  return (
    <Provider>
      <Stack />
    </Provider>
  )
}
