import { Header } from './components/Header'
import { WelcomeModal } from './components/WelcomeModal'
import { CartPage } from './pages/CartPage'
import { ResultPage } from './pages/ResultPage'
import { ShopPage } from './pages/ShopPage'
import { GameProvider, useGame } from './state/GameContext'
import './App.css'

function Screen() {
  const { screen, pointsReceived } = useGame()

  if (screen === 'result') return <ResultPage />

  return (
    <>
      <Header />
      {screen === 'cart' ? <CartPage /> : <ShopPage />}
      {!pointsReceived && <WelcomeModal />}
    </>
  )
}

function App() {
  return (
    <GameProvider>
      <Screen />
    </GameProvider>
  )
}

export default App
