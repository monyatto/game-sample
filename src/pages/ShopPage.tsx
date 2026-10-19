import { useState } from 'react'
import { findProduct, PRODUCTS, type ProductId } from '../data/products'
import { useGame } from '../state/GameContext'

export function ShopPage() {
  const { addToCart, goTo } = useGame()
  const [addedId, setAddedId] = useState<ProductId | null>(null)
  const [addSeq, setAddSeq] = useState(0)

  return (
    <main className="shop">
      {/* 追加のたびに key が変わってバナーが作り直されるので、連続で入れても出現の動きが毎回再生される */}
      {addedId && (
        <div key={addSeq} className="added-banner" role="status">
          <span className="added-check" aria-hidden="true">
            ✓
          </span>
          <span className="added-title">カートに入れました</span>
          <span className="added-item">{findProduct(addedId).name}</span>
          <button type="button" className="primary" onClick={() => goTo('cart')}>
            レジに進む
          </button>
          <button type="button" onClick={() => setAddedId(null)}>
            買い物を続ける
          </button>
        </div>
      )}
      <h2>本日のおすすめ</h2>
      <ul className="product-grid">
        {PRODUCTS.map((p) => (
          <li key={p.id} className="product-card">
            <img className="product-image" src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p className="price">¥{p.price.toLocaleString()}</p>
            <p className="description">{p.description}</p>
            <button
              type="button"
              className="primary"
              onClick={() => {
                addToCart(p.id)
                setAddedId(p.id)
                setAddSeq(addSeq + 1)
              }}
            >
              カートに入れる
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
