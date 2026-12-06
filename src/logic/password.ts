// 公開リポジトリにパスワードそのものを残さないため、SHA-256 のハッシュ値どうしで比べる
export async function matchesPasswordHash(input: string, expectedHash: string): Promise<boolean> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
  return hex === expectedHash
}
