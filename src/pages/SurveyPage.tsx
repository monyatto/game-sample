import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { MAX_TWIST_LEVEL, nextTwistLevel, twistSourcePoint } from '../logic/twist'
import { useGame } from '../state/GameContext'

const WIDTH = 460
const HEIGHT = 202
const STRENGTH_PER_LEVEL = 0.6

const CHOICES = [
  { label: '正解', isCorrect: true },
  { label: '不正解', isCorrect: false },
].map((choice, i) => ({ ...choice, x: 24, y: 96 + i * 44, w: WIDTH - 48, h: 36 }))

// 設問を DOM でなく canvas に描くのは、画素単位でうずまき状にねじるため
function drawQuestion(ctx: CanvasRenderingContext2D) {
  const font = getComputedStyle(document.documentElement).fontFamily
  ctx.fillStyle = '#fff'
  ctx.strokeStyle = '#d5d9d9'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.roundRect(0.5, 0.5, WIDTH - 1, HEIGHT - 1, 12)
  ctx.fill()
  ctx.stroke()

  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#0f1111'
  ctx.font = `bold 18px ${font}`
  ctx.fillText('こころのかたち診断', 24, 34)
  ctx.fillStyle = '#565959'
  ctx.font = `14px ${font}`
  ctx.fillText('Q1. 歪みサンプル', 24, 64)

  ctx.fillStyle = '#0f1111'
  for (const choice of CHOICES) {
    ctx.beginPath()
    ctx.roundRect(choice.x, choice.y, choice.w, choice.h, 8)
    ctx.stroke()
    ctx.fillText(choice.label, choice.x + 14, choice.y + choice.h / 2)
  }
}

export function SurveyPage() {
  const { goTo } = useGame()
  const [level, setLevel] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sourceRef = useRef<ImageData | null>(null)
  // 高解像度の画面でも文字がにじまないよう、画素数を画面の倍率に合わせる。上限は 1 画素ずつ計算する負荷を抑えるため
  const [scale] = useState(() => Math.min(window.devicePixelRatio || 1, 1.5))
  const pixelWidth = Math.round(WIDTH * scale)
  const pixelHeight = Math.round(HEIGHT * scale)
  const center = { x: pixelWidth / 2, y: pixelHeight / 2 }
  // 角までねじれが届くよう、半径は長辺より少し大きくする
  const radius = Math.max(pixelWidth, pixelHeight) * 0.62
  const strength = level * STRENGTH_PER_LEVEL

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return

    if (!sourceRef.current) {
      ctx.save()
      ctx.scale(scale, scale)
      drawQuestion(ctx)
      ctx.restore()
      sourceRef.current = ctx.getImageData(0, 0, pixelWidth, pixelHeight)
    }

    const src = sourceRef.current.data
    const out = ctx.createImageData(pixelWidth, pixelHeight)
    for (let y = 0; y < pixelHeight; y++) {
      for (let x = 0; x < pixelWidth; x++) {
        const from = twistSourcePoint({ x, y }, center, radius, strength)
        const sx = Math.floor(from.x)
        const sy = Math.floor(from.y)
        if (sx < 0 || sx >= pixelWidth || sy < 0 || sy >= pixelHeight) continue
        const i = (y * pixelWidth + x) * 4
        const j = (sy * pixelWidth + sx) * 4
        out.data.set(src.subarray(j, j + 4), i)
      }
    }
    ctx.putImageData(out, 0, 0)
  })

  const handleClick = (e: MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clicked = {
      x: ((e.clientX - rect.left) / rect.width) * pixelWidth,
      y: ((e.clientY - rect.top) / rect.height) * pixelHeight,
    }
    // ねじれた見た目のまま選択肢を押せるよう、クリック位置をねじる前の座標に戻してから判定する
    const from = twistSourcePoint(clicked, center, radius, strength)
    const x = from.x / scale
    const y = from.y / scale
    const hit = CHOICES.find((c) => x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h)
    if (hit) setLevel(nextTwistLevel(level, hit.isCorrect))
  }

  return (
    <main className="survey">
      <button type="button" className="link" onClick={() => goTo('menu')}>
        ← サンプルを選ぶ
      </button>
      <canvas
        ref={canvasRef}
        width={pixelWidth}
        height={pixelHeight}
        onClick={handleClick}
        role="img"
        aria-label="こころのかたち診断。Q1 歪みサンプル。選択肢は正解と不正解。"
      />
      <p className="twist-level">
        ねじれの強さ {level} / {MAX_TWIST_LEVEL}
      </p>
    </main>
  )
}
