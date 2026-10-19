import { useEffect, useState } from 'react'
import { INITIAL_POINTS } from '../data/products'
import { useGame } from '../state/GameContext'
import { Confetti } from './Confetti'

const COUNT_UP_MS = 900
const CLOSE_MS = 350

export function WelcomeModal() {
  const { receivePoints } = useGame()
  const [shown, setShown] = useState(0)
  const [closing, setClosing] = useState(false)

  // ポイント数を 0 から INITIAL_POINTS まで数え上げる
  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min((now - start) / COUNT_UP_MS, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setShown(Math.round(INITIAL_POINTS * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  // 閉じるアニメーションを再生してからポイントを付与し、ポップアップを外す
  const handleReceive = () => {
    if (closing) return
    setClosing(true)
    window.setTimeout(receivePoints, CLOSE_MS)
  }

  return (
    <div className={`modal-backdrop${closing ? ' closing' : ''}`}>
      <Confetti />
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-badge" aria-hidden="true">
          🎉
        </div>
        <h1>会員登録ありがとうございます</h1>
        <p>
          お買い物に使える
          <strong className="points-counter">{shown.toLocaleString()} 円分</strong>
          のポイントをプレゼント！
        </p>
        <button type="button" className="primary pulse" onClick={handleReceive}>
          受け取る
        </button>
      </div>
    </div>
  )
}
