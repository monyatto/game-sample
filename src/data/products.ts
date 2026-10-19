import carrotImg from '../assets/products/carrot.png'
import flashlightImg from '../assets/products/flashlight.png'
import rationImg from '../assets/products/ration.png'
import ropeImg from '../assets/products/rope.png'
import waterImg from '../assets/products/water.png'

export type ProductId = 'flashlight' | 'ration' | 'water' | 'rope' | 'carrot'

export interface Product {
  id: ProductId
  name: string
  image: string
  price: number
  description: string
}

// 会員登録時に付与されるポイント。1 ポイント = 1 円として商品を購入できる
export const INITIAL_POINTS = 1000

export const PRODUCTS: Product[] = [
  {
    id: 'flashlight',
    image: flashlightImg,
    name: 'LED 懐中電灯',
    price: 1000,
    description: '単三電池 2 本で 30 時間点灯。暗い部屋でも手元がはっきり見えます。',
  },
  {
    id: 'ration',
    image: rationImg,
    name: '非常用栄養食（3 日分）',
    price: 500,
    description: '水なしでも食べられるブロックタイプ。賞味期限 5 年。',
  },
  {
    id: 'water',
    image: waterImg,
    name: '保存水 2L × 3 本',
    price: 500,
    description: '長期保存に対応した軟水。そのまま飲めます。',
  },
  {
    id: 'rope',
    image: ropeImg,
    name: 'ナイロンロープ 10m',
    price: 300,
    description: '耐荷重 200kg。登山・キャンプ・荷物の固定に。',
  },
  {
    id: 'carrot',
    image: carrotImg,
    name: 'にんじん 1 本',
    price: 200,
    description: '国産。朝採れ。',
  },
]

export function findProduct(id: ProductId): Product {
  const product = PRODUCTS.find((p) => p.id === id)
  if (!product) throw new Error(`unknown product: ${id}`)
  return product
}
