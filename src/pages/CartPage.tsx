import { findProduct } from '../data/products'
import { canCheckout, totalPrice } from '../logic/cart'
import { useGame } from '../state/GameContext'

export function CartPage() {
  const { points, cart, removeFromCart, clearCart, checkout, goTo } = useGame()
  const total = totalPrice(cart)
  const affordable = canCheckout(cart, points)
  // ポイントで払える分までを「ポイント利用」とし、超過分はお支払い金額として表示する
  const pointsUsed = Math.min(total, points)
  const shortage = total - pointsUsed

  return (
    <main className="cart">
      <h2>ショッピングカート</h2>
      {cart.length === 0 ? (
        <p>
          カートは空です。
          <button type="button" className="link" onClick={() => goTo('shop')}>
            買い物を続ける
          </button>
        </p>
      ) : (
        <ul className="cart-list">
          {cart.map((id, index) => {
            const p = findProduct(id)
            return (
              <li key={index}>
                <span>{p.name}</span>
                <span>¥{p.price.toLocaleString()}</span>
                <button type="button" onClick={() => removeFromCart(index)}>
                  削除
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {cart.length > 0 && (
        <button type="button" className="clear-cart" onClick={clearCart}>
          カートを空にする
        </button>
      )}
      <dl className="summary">
        <dt>合計</dt>
        <dd>¥{total.toLocaleString()}</dd>
        <dt>ポイント利用</dt>
        <dd>-¥{pointsUsed.toLocaleString()}</dd>
        <dt>お支払い金額</dt>
        <dd className={shortage > 0 ? 'shortage' : undefined}>¥{shortage.toLocaleString()}</dd>
        <dt>残りポイント</dt>
        <dd>{(points - pointsUsed).toLocaleString()} pt</dd>
      </dl>
      {/* 空のカートは不足が 0 円なので、不足の案内は出さずボタンだけ無効にする */}
      {!affordable && shortage > 0 && (
        <p className="checkout-error" role="alert">
          ポイントが ¥{shortage.toLocaleString()} 足りません。商品を減らしてください。
        </p>
      )}
      <button
        type="button"
        className="primary"
        disabled={!affordable}
        onClick={checkout}
      >
        注文を確定する
      </button>
    </main>
  )
}
