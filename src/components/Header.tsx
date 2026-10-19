import { useGame } from '../state/GameContext'

export function Header() {
  const { points, cart, goTo } = useGame()

  return (
    <header className="site-header">
      <button type="button" className="logo" onClick={() => goTo('shop')}>
        kaimono
      </button>
      <span className="points">{points.toLocaleString()} pt</span>
      <button type="button" className="cart-link" onClick={() => goTo('cart')}>
        カート（{cart.length}）
      </button>
    </header>
  )
}
