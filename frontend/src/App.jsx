import { CurrencyProvider } from './context/CurrencyContext'
import Home from './pages/Home'

export default function App() {
  return (
    <CurrencyProvider>
      <Home />
    </CurrencyProvider>
  )
}
