import { useState } from 'react'
import { Confetti } from '../components/Confetti'
import { Typewriter } from '../components/Typewriter'
import { Header } from '../components/Header'
import { findProduct } from '../data/products'
import { decideEnding } from '../logic/ending'
import { useGame } from '../state/GameContext'
import { ShopPage } from './ShopPage'

const CLOSE_MS = 350

export function ResultPage() {
  const { purchased, reset } = useGame()
  const [confirmed, setConfirmed] = useState(false)
  const [closing, setClosing] = useState(false)
  const [typed, setTyped] = useState(false)
  const ending = decideEnding(purchased)

  // 閉じるアニメーションを再生してから結末の画面に切り替える
  const handleClose = () => {
    if (closing) return
    setClosing(true)
    window.setTimeout(() => setConfirmed(true), CLOSE_MS)
  }

  // 注文完了の案内は商品一覧の上に重ねて表示し、閉じると結末の画面に切り替わる
  if (!confirmed) {
    return (
      <>
        <Header />
        <ShopPage />
        <div className={`modal-backdrop${closing ? ' closing' : ''}`}>
          <Confetti />
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-badge" aria-hidden="true">
              📦
            </div>
            <h1>ご注文ありがとうございました</h1>
            <p>
              <strong className="ordered-items">
                {purchased.map((id) => findProduct(id).name).join('、')}
              </strong>
              を発送しました。
            </p>
            <button type="button" className="primary" onClick={handleClose}>
              商品を受け取る
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <main className="ending-screen">
      <Typewriter
        lines={[...ending.lines, '', `ENDING ${ending.number}  ${ending.title}`]}
        startMs={1500}
        onDone={() => setTyped(true)}
      />
      {typed && (
        <button type="button" onClick={reset}>
          最初から
        </button>
      )}
    </main>
  )
}
