const COLORS = ['#ffd814', '#ff6f61', '#4fc3f7', '#81c784', '#ba68c8', '#ffb74d']
const COUNT = 60

// 画面全体に紙吹雪を舞い落とす装飾。親要素に position を指定して使う
export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: COLORS[i % COLORS.length],
            animationDelay: `${(i % 10) * 0.12}s`,
            animationDuration: `${2.4 + (i % 7) * 0.25}s`,
            transform: `rotate(${(i * 53) % 360}deg)`,
          }}
        />
      ))}
    </div>
  )
}
