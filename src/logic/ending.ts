import type { ProductId } from '../data/products'

interface Ending {
  id: 'nothing' | 'rope' | 'light' | 'prepared' | 'carrot' | 'dark'
  number: number
  title: string
  lines: string[]
}

// 結末一覧。number は画面に「ENDING n」として表示する通し番号
export const ALL_ENDINGS: Ending[] = [
  {
    id: 'light',
    number: 1,
    title: '光',
    lines: ['懐中電灯が届いた。', 'スイッチを入れると、部屋の隅にドアがあった。', '僕は外に出た。'],
  },
  {
    id: 'prepared',
    number: 2,
    title: '備え',
    lines: ['水と食料が届いた。', '暗闇の中で、僕は 3 日待った。', 'しかし、いつまで待っても誰も来なかった。'],
  },
  {
    id: 'carrot',
    number: 3,
    title: 'にんじん',
    lines: ['にんじんが届いた。', 'だけど部屋は暗かった。', '僕は死んだ。'],
  },
  {
    id: 'dark',
    number: 4,
    title: '暗闇',
    lines: ['荷物が届いた。', 'でも、それでは足りなかった。', '僕は死んだ。'],
  },
  {
    id: 'rope',
    number: 5,
    title: '縄',
    lines: ['ロープが届いた。', '使い道は、ひとつしか思いつかなかった。'],
  },
  {
    id: 'nothing',
    number: 6,
    title: '何も届かなかった',
    lines: ['注文はなかった。', '部屋は暗いままだった。', '僕は死んだ。'],
  },
]

function ending(id: Ending['id']): Ending {
  const found = ALL_ENDINGS.find((e) => e.id === id)
  if (!found) throw new Error(`unknown ending: ${id}`)
  return found
}

// 上から順に条件を評価し、最初に当てはまった結末を返す。
// ロープは他の商品より優先し、懐中電灯はにんじんより優先する
export function decideEnding(purchased: ProductId[]): Ending {
  const has = (id: ProductId) => purchased.includes(id)

  if (purchased.length === 0) return ending('nothing')
  if (has('rope')) return ending('rope')
  if (has('flashlight')) return ending('light')
  if (has('ration') && has('water')) return ending('prepared')
  if (purchased.length === 1 && has('carrot')) return ending('carrot')
  return ending('dark')
}
