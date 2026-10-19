import { findProduct, type ProductId } from '../data/products'

export function totalPrice(cart: ProductId[]): number {
  return cart.reduce((sum, id) => sum + findProduct(id).price, 0)
}

export function canCheckout(cart: ProductId[], points: number): boolean {
  return cart.length > 0 && totalPrice(cart) <= points
}
