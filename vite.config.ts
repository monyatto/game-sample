import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages では https://<user>.github.io/game-sample/ 配下で配信されるため、
  // アセットのパスをリポジトリ名のサブパスに合わせる
  base: '/game-sample/',
  plugins: [react()],
})
