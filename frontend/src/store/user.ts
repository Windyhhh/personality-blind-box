import { defineStore } from 'pinia'
import { userApi } from '@/api'
import type { User } from '@/api/types'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: uni.getStorageSync('token') || '',
    user: null as User | null,
    loading: false
  }),

  getters: {
    isLogin: (state) => !!state.token
  },

  actions: {
    /** 小程序：wx.login 静默登录；H5：先走游客模式 */
    async trySilentLogin() {
      if (this.token) return
      this.loading = true
      try {
        let token = ''
        let user: User | null = null
        // #ifdef MP-WEIXIN
        const loginRes: any = await new Promise((resolve, reject) => {
          uni.login({ success: resolve, fail: reject })
        })
        ;({ token, user } = await userApi.login(loginRes.code))
        // #endif
        // #ifndef MP-WEIXIN
        ;({ token, user } = await userApi.login())
        // #endif
        this.token = token
        this.user = user
        uni.setStorageSync('token', token)
      } catch (e) {
        console.warn('[mindtest] 静默登录失败（可正常游玩）', e)
      } finally {
        this.loading = false
      }
    },

    async logout() {
      this.token = ''
      this.user = null
      uni.removeStorageSync('token')
    }
  }
})