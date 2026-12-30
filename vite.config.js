import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 GitHub Pages 子路径（如 https://用户名.github.io/仓库名/）时，
// 使用相对 base，构建产物中的资源路径不依赖具体仓库名。
// 若部署到自定义域名根路径，可改为 base: '/'。
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
