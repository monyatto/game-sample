import { describe, expect, it } from 'vitest'
import { matchesPasswordHash } from './password'

// 'abc' の SHA-256（FIPS 180-2 のテストベクタ）
const ABC_HASH = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'

describe('matchesPasswordHash', () => {
  it('入力の SHA-256 がハッシュ値と一致すれば true を返す', async () => {
    expect(await matchesPasswordHash('abc', ABC_HASH)).toBe(true)
  })

  it('入力の SHA-256 がハッシュ値と一致しなければ false を返す', async () => {
    expect(await matchesPasswordHash('abd', ABC_HASH)).toBe(false)
  })
})
