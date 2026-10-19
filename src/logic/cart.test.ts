import { describe, expect, it } from 'vitest'
import { INITIAL_POINTS } from '../data/products'
import { canCheckout, totalPrice } from './cart'

describe('totalPrice', () => {
  it('カートが空なら 0 になる', () => {
    expect(totalPrice([])).toBe(0)
  })

  it('カート内の商品の価格を合計する', () => {
    expect(totalPrice(['ration', 'rope', 'carrot'])).toBe(1000)
  })

  it('同じ商品が複数入っていればその数だけ加算する', () => {
    expect(totalPrice(['carrot', 'carrot'])).toBe(400)
  })
})

describe('canCheckout', () => {
  it('合計が所持ポイントちょうどなら購入できる', () => {
    expect(canCheckout(['ration', 'water'], INITIAL_POINTS)).toBe(true)
  })

  it('合計が所持ポイントを超えていれば購入できない', () => {
    expect(canCheckout(['flashlight', 'carrot'], INITIAL_POINTS)).toBe(false)
  })

  it('カートが空なら購入できない', () => {
    expect(canCheckout([], INITIAL_POINTS)).toBe(false)
  })
})
