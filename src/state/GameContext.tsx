import { createContext, useContext, useState, type ReactNode } from 'react'
import { INITIAL_POINTS, type ProductId } from '../data/products'

// URL を使わず、表示中の画面を state で切り替える
// menu はサンプルを選ぶ入口の画面で、買い物ゲームの外側にある。survey はアンケートゲームの画面
type Screen = 'menu' | 'shop' | 'cart' | 'result' | 'survey'

interface GameState {
  screen: Screen
  pointsReceived: boolean
  points: number
  cart: ProductId[]
  purchased: ProductId[]
  goTo: (screen: Screen) => void
  receivePoints: () => void
  addToCart: (id: ProductId) => void
  removeFromCart: (index: number) => void
  clearCart: () => void
  checkout: () => void
  reset: () => void
}

const GameContext = createContext<GameState | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>('menu')
  const [points, setPoints] = useState(0)
  const [cart, setCart] = useState<ProductId[]>([])
  const [purchased, setPurchased] = useState<ProductId[]>([])

  const value: GameState = {
    screen,
    pointsReceived: points > 0,
    points,
    cart,
    purchased,
    goTo: setScreen,
    receivePoints: () => setPoints(INITIAL_POINTS),
    addToCart: (id) => setCart([...cart, id]),
    // 同じ商品が複数入っていても 1 件だけ消せるように、商品 ID でなく位置で指定する
    removeFromCart: (index) => setCart(cart.filter((_, i) => i !== index)),
    clearCart: () => setCart([]),
    checkout: () => {
      setPurchased(cart)
      setCart([])
      setScreen('result')
    },
    reset: () => {
      setPoints(0)
      setCart([])
      setPurchased([])
      setScreen('shop')
    },
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame(): GameState {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}
