import { useState, type FormEvent, type ReactNode } from 'react'
import { PASSWORD_HASH } from '../data/password'
import { matchesPasswordHash } from '../logic/password'

// タブを閉じるまでは再読み込みしても入力し直さなくて済むよう、sessionStorage に入力済みの印を残す
const UNLOCKED_KEY = 'password-gate-unlocked'

export function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(UNLOCKED_KEY) === '1')
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)

  if (unlocked) return children

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (await matchesPasswordHash(input, PASSWORD_HASH)) {
      sessionStorage.setItem(UNLOCKED_KEY, '1')
      setUnlocked(true)
    } else {
      setError(true)
    }
  }

  return (
    <main className="password-gate">
      <form onSubmit={handleSubmit}>
        <h1>パスワードを入力してください</h1>
        <input
          type="password"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="パスワード"
          autoFocus
        />
        {error && <p className="password-error">パスワードがちがいます</p>}
        <button type="submit" className="primary">
          入る
        </button>
      </form>
    </main>
  )
}
