import { useEffect, useState } from 'react'

interface Props {
  lines: string[]
  // 表示を始めるまでの待ち時間（ミリ秒）。カーソルだけを点滅させて間を作る
  startMs?: number
  onDone?: () => void
}

const CHAR_MS = 70
const LINE_MS = 700

// 文章を 1 文字ずつ表示する。表示中の行末にはカーソルを置く
export function Typewriter({ lines, startMs = 0, onDone }: Props) {
  const [started, setStarted] = useState(startMs === 0)
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const done = lineIndex >= lines.length

  useEffect(() => {
    if (started) return
    const timer = window.setTimeout(() => setStarted(true), startMs)
    return () => window.clearTimeout(timer)
  }, [started, startMs])

  useEffect(() => {
    if (!started) return
    if (done) {
      onDone?.()
      return
    }
    const line = lines[lineIndex]
    const atLineEnd = charIndex >= line.length
    const timer = window.setTimeout(
      () => {
        if (atLineEnd) {
          setLineIndex(lineIndex + 1)
          setCharIndex(0)
        } else {
          setCharIndex(charIndex + 1)
        }
      },
      atLineEnd ? LINE_MS : CHAR_MS,
    )
    return () => window.clearTimeout(timer)
  }, [started, lines, lineIndex, charIndex, done, onDone])

  return (
    <div className="typewriter">
      {lines.slice(0, Math.min(lineIndex + 1, lines.length)).map((line, i) => (
        <p key={i} className={i === lines.length - 1 ? 'last' : undefined}>
          {i < lineIndex ? line : line.slice(0, charIndex)}
          {i === lineIndex && <span className="cursor" aria-hidden="true" />}
        </p>
      ))}
      {done && <p><span className="cursor" aria-hidden="true" /></p>}
    </div>
  )
}
