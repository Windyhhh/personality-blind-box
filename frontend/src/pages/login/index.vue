<template>
  <view class="login-page">
    <!-- 背景装饰 -->
    <view class="bg-decor d-1 float"></view>
    <view class="bg-decor d-2 float-2"></view>
    <view class="bg-decor d-3 float"></view>

    <!-- Logo 区域 -->
    <view class="login-header">
      <view class="login-logo-wrap scale-in">
        <view class="login-logo-glow"></view>
        <app-icon class="login-logo" name="brain" :size="150" color="#8B7BF5" />
      </view>
      <view class="login-title fade-up" style="animation-delay:80ms">心测</view>
      <view class="login-desc fade-up" style="animation-delay:160ms">趣味心理测试 · 发现不一样的自己</view>
    </view>

    <!-- 登录按钮区域 -->
    <view class="login-actions fade-up" style="animation-delay:240ms">
      <!-- 微信登录按钮（小程序） -->
      <!-- #ifdef MP-WEIXIN -->
      <button class="wx-btn" :disabled="loading" @tap="wxLogin">
        <app-icon class="btn-icon" name="message-circle" :size="34" color="#ffffff" />
        {{ loading ? '登录中…' : '微信一键登录' }}
      </button>
      <!-- #endif -->

      <!-- H5 测试环境：游客模式 -->
      <!-- #ifndef MP-WEIXIN -->
      <button class="wx-btn" :disabled="loading" @tap="guestLogin">
        <app-icon class="btn-icon" name="rocket" :size="34" color="#ffffff" />
        {{ loading ? '登录中…' : '游客模式体验' }}
      </button>
      <!-- #endif -->
    </view>

    <!-- 底部提示 -->
    <view class="login-footer">
      <view class="tip">H5 测试环境：数据保存在本地，正式上线将使用微信登录</view>
      <view class="agreement" @tap="showAgreement">
        登录即代表同意<text class="link">《用户协议》</text>与<text class="link">《隐私政策》</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()
const loading = ref(false)

async function wxLogin() {
  if (loading.value) return
  loading.value = true
  try {
    const loginRes: any = await new Promise((resolve, reject) => {
      uni.login({ success: resolve, fail: reject })
    })
    await doLogin(loginRes.code)
  } catch (e) {
    uni.showToast({ title: '微信登录失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

async function guestLogin() {
  if (loading.value) return
  loading.value = true
  try {
    await doLogin()
  } catch (e) {
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  } finally {
    loading.value = false
  }
}

async function doLogin(code?: string) {
  const { userApi } = await import('@/api')
  const { token, user } = await userApi.login(code)
  userStore.token = token
  userStore.user = user
  uni.setStorageSync('token', token)
  uni.showToast({ title: '登录成功', icon: 'success' })
  setTimeout(() => uni.navigateBack(), 500)
}

function showAgreement() {
  uni.showToast({ title: '用户协议与隐私政策即将上线', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: transparent;
  position: relative;
  overflow: hidden;
}

/* 背景装饰 */
.bg-decor {
  position: absolute;
  border-radius: 50%;
  filter: blur(60rpx);
  opacity: 0.35;
}
.d-1 { width: 400rpx; height: 400rpx; background: #8B7BF5; top: -100rpx; right: -100rpx; }
.d-2 { width: 300rpx; height: 300rpx; background: #6C5CE7; top: 200rpx; left: -150rpx; }
.d-3 { width: 220rpx; height: 220rpx; background: #D9B382; bottom: 100rpx; right: -50rpx; opacity: 0.22; }

/* Logo */
.login-header {
  margin-top: 160rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
}
.login-logo-wrap { position: relative; }
.login-logo-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200rpx;
  height: 200rpx;
  background: radial-gradient(circle, rgba(108, 92, 231, 0.3), transparent 70%);
  border-radius: 50%;
  animation: glowPulse 3.2s $ease-inout infinite;
}
@keyframes glowPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  50% { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
}
.login-logo { font-size: 140rpx; position: relative; z-index: 1; display: block; }
.login-title {
  font-family: $font-serif;
  letter-spacing: -0.02em;
  font-size: 72rpx;
  font-weight: 800;
  margin-top: 20rpx;
  background: linear-gradient(90deg, $gold, #f0d9b5);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.login-desc { font-size: 26rpx; color: $text-2; margin-top: 16rpx; }

/* 按钮 */
.login-actions { width: 100%; padding: 0 60rpx; margin-top: 120rpx; z-index: 1; }
.wx-btn {
  width: 100%;
  background: linear-gradient(100deg, $violet, $violet-2);
  color: #fff;
  border-radius: 999rpx;
  font-size: 32rpx;
  font-weight: 600;
  height: 96rpx;
  line-height: 96rpx;
  box-shadow: 0 12rpx 40rpx rgba(139, 123, 245, 0.45);
  border: none;
}
.wx-btn::after { border: none; }
.wx-btn:active { transform: scale(0.98); opacity: 0.9; }
.wx-btn[disabled] { opacity: 0.6; }
.btn-icon { margin-right: 12rpx; }

/* 底部 */
.login-footer {
  position: absolute;
  bottom: 60rpx;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.tip { font-size: 22rpx; color: $text-3; margin-bottom: 20rpx; }
.agreement { font-size: 22rpx; color: $text-2; }
.link { color: $gold; }
</style>