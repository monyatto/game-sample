import { useGame } from '../state/GameContext'

export function MenuPage() {
  const { goTo } = useGame()

  return (
    <main className="menu">
      <h1>サンプルを選ぶ</h1>
      <ul className="menu-list">
        <li>
          <button type="button" className="menu-item" onClick={() => goTo('shop')}>
            <span className="menu-item-icon" aria-hidden="true">
              🛒
            </span>
            <span className="menu-item-title">買い物ゲーム</span>
          </button>
        </li>
        <li>
          <button type="button" className="menu-item" onClick={() => goTo('survey')}>
            <span className="menu-item-icon" aria-hidden="true">
              📋
            </span>
            <span className="menu-item-title">アンケートゲーム</span>
          </button>
        </li>
      </ul>
    </main>
  )
}
