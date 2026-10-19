import { describe, expect, it } from 'vitest'
import { ALL_ENDINGS, decideEnding } from './ending'

describe('ALL_ENDINGS', () => {
  it('結末番号は 1 から順に重複なく振られている', () => {
    const numbers = ALL_ENDINGS.map((e) => e.number)
    expect(numbers).toEqual(ALL_ENDINGS.map((_, i) => i + 1))
  })
})

describe('decideEnding', () => {
  it('返す結末は ALL_ENDINGS に含まれる', () => {
    expect(ALL_ENDINGS).toContain(decideEnding(['flashlight']))
  })

  it('何も買わなければ「何も届かなかった」結末になる', () => {
    expect(decideEnding([]).id).toBe('nothing')
  })

  it('懐中電灯を買えば「光」結末になる', () => {
    expect(decideEnding(['flashlight']).id).toBe('light')
  })

  it('栄養食と水を両方買えば「備え」結末になる', () => {
    expect(decideEnding(['ration', 'water']).id).toBe('prepared')
  })

  it('栄養食と水のどちらか一方だけでは「備え」結末にならない', () => {
    expect(decideEnding(['ration']).id).not.toBe('prepared')
    expect(decideEnding(['water']).id).not.toBe('prepared')
  })

  it('ロープを買うと他に何を買っていても「縄」結末になる', () => {
    expect(decideEnding(['rope']).id).toBe('rope')
    expect(decideEnding(['rope', 'ration', 'carrot']).id).toBe('rope')
  })

  it('にんじんだけ買うと「にんじん」結末になる', () => {
    expect(decideEnding(['carrot']).id).toBe('carrot')
  })

  it('懐中電灯とにんじんを両方買っても「光」結末が優先される', () => {
    expect(decideEnding(['flashlight', 'carrot']).id).toBe('light')
  })

  it('上のどれにも当てはまらない組み合わせは「暗闇」結末になる', () => {
    expect(decideEnding(['water']).id).toBe('dark')
    expect(decideEnding(['ration', 'carrot']).id).toBe('dark')
  })
})
