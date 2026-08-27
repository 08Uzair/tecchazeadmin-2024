import { HomeScreen } from 'app/features/home'
import { Provider } from 'app/provider'
import '../global.css'

export default function Home() {
  return (
    <Provider>
      <HomeScreen />
    </Provider>
  )
}
