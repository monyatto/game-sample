import { Header } from './components/Header'
import { WelcomeModal } from './components/WelcomeModal'
import { CartPage } from './pages/CartPage'
import { MenuPage } from './pages/MenuPage'
import { ResultPage } from './pages/ResultPage'
import { ShopPage } from './pages/ShopPage'
import { GameProvider, useGame } from './state/GameContext'
import './App.css'

function Screen() {
  const { screen, pointsReceived } = useGame()

  // メニューでは買い物ゲームのヘッダーとポイント受け取りのポップアップを出さない
  if (screen === 'menu') return <MenuPage />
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
