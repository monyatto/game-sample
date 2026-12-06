export const MAX_TWIST_LEVEL = 10

export interface Point {
  x: number
  y: number
}

export function nextTwistLevel(level: number, isCorrect: boolean): number {
  return isCorrect ? 0 : Math.min(level + 1, MAX_TWIST_LEVEL)
}

// うずまき状にねじった画面で、表示先の点 point に元画面のどの点が映るかを返す。
// 中心に近いほど大きく回し、半径 radius の縁で回転が 0 になるよう (1 - 距離/半径)^2 で重み付けする。
// 描画では表示先の画素ごとに元画像の色を拾い、クリック判定ではクリック位置を元画面の座標に戻すのに使う。
export function twistSourcePoint(point: Point, center: Point, radius: number, strength: number): Point {
  const dx = point.x - center.x
  const dy = point.y - center.y
  const distance = Math.hypot(dx, dy)
  if (distance >= radius) return point

  const weight = 1 - distance / radius
  const angle = strength * weight * weight
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x: center.x + dx * cos - dy * sin, y: center.y + dx * sin + dy * cos }
}
