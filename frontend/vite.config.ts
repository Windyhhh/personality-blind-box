import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [uni()],
  css: {
    preprocessorOptions: {
      scss: {
        // 全局注入设计令牌（仅变量/mixin，无输出）
        additionalData: '@import "@/styles/theme.scss";'
      }
    }
  },
  server: {
    port: 5173,
    proxy: {
      // H5 开发时代理到后端，避免跨域；小程序端走 uni.request 域名白名单
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})