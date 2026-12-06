import { describe, expect, it } from 'vitest'
import { MAX_TWIST_LEVEL, nextTwistLevel, twistSourcePoint } from './twist'

describe('nextTwistLevel', () => {
  it('不正解なら 1 段強くなる', () => {
    expect(nextTwistLevel(3, false)).toBe(4)
  })

  it('最大の段からは強くならない', () => {
    expect(nextTwistLevel(MAX_TWIST_LEVEL, false)).toBe(MAX_TWIST_LEVEL)
  })

  it('正解なら 0 に戻る', () => {
    expect(nextTwistLevel(5, true)).toBe(0)
  })
})

describe('twistSourcePoint', () => {
  const center = { x: 0, y: 0 }

  it('半径の外の点は動かさない', () => {
    expect(twistSourcePoint({ x: 3, y: 0 }, center, 2, Math.PI)).toEqual({ x: 3, y: 0 })
  })

  it('中心からの距離に応じた角度だけ回した位置を返す', () => {
    // 半径 2 の中で距離 1 の点は (1 - 1/2)^2 = 1/4 の重みになり、強さ 2π なら 90 度回る
    const p = twistSourcePoint({ x: 1, y: 0 }, center, 2, 2 * Math.PI)
    expect(p.x).toBeCloseTo(0)
    expect(p.y).toBeCloseTo(1)
  })
})
