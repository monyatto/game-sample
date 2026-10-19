import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages では https://<user>.github.io/kaimono-game/ 配下で配信されるため、
  // アセットのパスをリポジトリ名のサブパスに合わせる
  base: '/kaimono-game/',
  plugins: [react()],
})
