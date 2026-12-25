import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': new URL('./src', import.meta.url).pathname },
  },
  // 手机通过局域网访问开发服务器；沙箱/容器文件系统下用轮询确保 HMR 能感知外部写入
  server: {
    host: true,
    port: 5173,
    watch: { usePolling: true, interval: 400 },
  },
  build: { target: 'es2022' },
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
})
