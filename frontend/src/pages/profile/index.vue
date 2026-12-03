<template>
  <view class="profile-page">
    <!-- 用户信息卡 -->
    <view class="user-card scale-in" @tap="goLogin">
      <avatar-box
        class="user-avatar"
        :src="userStore.user?.avatarUrl"
        :size="120"
        :radius="999"
        fallback-icon="user"
        fallback-color="#F4F4F6"
      />
      <view class="user-info">
        <text class="user-name">{{ userStore.user?.nickname || '未登录' }}</text>
        <text class="user-desc">{{ userStore.isLogin ? '欢迎回来～' : '点击登录，同步你的测试记录' }}</text>
      </view>
      <text v-if="!userStore.isLogin" class="user-login-btn">登录 ›</text>
    </view>

    <!-- 统计 -->
    <view class="stats-card fade-up" style="animation-delay:60ms">
      <view class="stat-item" @tap="goHistory">
        <text class="stat-num">{{ historyTotal }}</text>
        <text class="stat-label">测试次数</text>
      </view>
      <view class="stat-item separator">
        <text class="stat-num">{{ sharedCount }}</text>
        <text class="stat-label">分享次数</text>
      </view>
      <view class="stat-item separator">
        <text class="stat-num">{{ unlockedCount }}</text>
        <text class="stat-label">已解锁报告</text>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="quick-grid fade-up" style="animation-delay:90ms">
      <view class="quick-item" @tap="goAtlas">
        <view class="qi-icon qi-gold"><app-icon name="sparkles" :size="40" color="#D9B382" /></view>
        <text class="qi-label">人格图鉴</text>
      </view>
      <view class="quick-item" @tap="goHistory">
        <view class="qi-icon qi-violet"><app-icon name="history" :size="40" color="#8B7BF5" /></view>
        <text class="qi-label">测试历史</text>
      </view>
      <view class="quick-item" @tap="goCompat">
        <view class="qi-icon qi-rose"><app-icon name="heart" :size="40" color="#E17FA6" /></view>
        <text class="qi-label">双人合盘</text>
      </view>
      <view class="quick-item" @tap="goMood">
        <view class="qi-icon qi-green"><app-icon name="waves" :size="40" color="#5CC98A" /></view>
        <text class="qi-label">心情打卡</text>
      </view>
    </view>

    <!-- 我的测试历史（最近 3 条） -->
    <view class="section-title">最近测试</view>
    <view class="history-card fade-up" style="animation-delay:120ms" v-if="recentRecords.length">
      <view
        v-for="rec in recentRecords"
        :key="rec.id"
        class="history-item"
        @tap="goRecord(rec.id)"
      >
        <view class="history-cover cover-brand">
          <app-icon :name="catIcon(rec.quizCode)" :size="40" color="#ffffff" />
        </view>
        <view class="history-info">
          <text class="history-title">{{ rec.quizTitle || '未命名测试' }}</text>
          <text class="history-time">{{ formatTime(rec.submittedAt) }}</text>
        </view>
        <text class="history-arrow">›</text>
      </view>
    </view>
    <view v-else class="history-empty" @tap="goHome">
      <app-icon name="sprout" :size="72" color="#8B7BF5" />
      <text class="empty-text">还没有测试记录</text>
      <text class="empty-link">去测一测 ›</text>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-card fade-up" style="animation-delay:180ms">
      <view class="menu-item" @tap="goPrivacy">
        <app-icon class="menu-icon" name="shield" :size="34" color="#8B7BF5" />
        <text class="menu-text">隐私政策</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @tap="goAbout">
        <app-icon class="menu-icon" name="info" :size="34" color="#8B7BF5" />
        <text class="menu-text">关于我们</text>
        <text class="menu-version">v{{ appVersion }}</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useUserStore } from '@/store/user'
import { answerApi } from '@/api'

const userStore = useUserStore()
const historyTotal = ref(0)
const sharedCount = ref(0)
const unlockedCount = ref(0)
const recentRecords = ref<any[]>([])
const appVersion = '0.2.0'

const CAT_ICON: Record<string, string> = {
  mbti16: 'puzzle', big5: 'waves', psych_age: 'cake', ai_friend: 'bot'
}

function catIcon(code: string) {
  return CAT_ICON[code] || 'sparkles'
}
function formatTime(ts?: string) {
  if (!ts) return ''
  const d = new Date(ts)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  if (diff < 60 * 60 * 1000) return `${Math.max(1, Math.round(diff / 60000))} 分钟前`
  if (diff < 24 * 60 * 60 * 1000) return `${Math.round(diff / 3600000)} 小时前`
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

function goLogin() {
  if (!userStore.isLogin) uni.navigateTo({ url: '/pages/login/index' })
}
function goHistory() {
  uni.navigateTo({ url: '/pages/history/index' })
}
function goAtlas() {
  uni.navigateTo({ url: '/pages/atlas/index' })
}
function goMood() {
  uni.navigateTo({ url: '/pages/mood/index' })
}
/** 双人合盘：有完成记录→去最近结果页发起邀请；否则提示先测一份并回首页 */
async function goCompat() {
  try {
    const hist: any = await answerApi.history(1, 1)
    const rec = (hist.list || hist || [])[0]
    if (rec) {
      uni.navigateTo({ url: `/pages/result/index?recordId=${rec.id}` })
      return
    }
  } catch (e) {
    /* 未登录/无记录：走引导 */
  }
  uni.showToast({ title: '先完成一份测试再合盘吧', icon: 'none' })
  setTimeout(goHome, 800)
}
function goRecord(id: number) {
  uni.navigateTo({ url: `/pages/result/index?recordId=${id}` })
}
function goHome() {
  uni.switchTab({ url: '/pages/home/index' })
}
function goPrivacy() {
  uni.showToast({ title: '隐私政策即将上线', icon: 'none' })
}
function goAbout() {
  uni.showModal({
    title: '关于心测',
    content: '心测 v0.2.0\n趣味心理测试平台\n\n仅供娱乐参考，不构成医疗建议。\n心理援助热线：12356',
    showCancel: false,
    confirmText: '知道了'
  })
}

onShow(async () => {
  if (!userStore.isLogin) {
    // 未登录：尝试静默登录后加载
    try {
      await userStore.trySilentLogin()
    } catch (e) { /* 忽略 */ }
  }
  if (!userStore.isLogin) return

  try {
    const res: any = await answerApi.history(1, 3)
    recentRecords.value = res.list || res || []
    historyTotal.value = res.total || recentRecords.value.length
  } catch (e) {
    console.warn('load history failed', e)
  }
})
</script>

<style lang="scss" scoped>
.profile-page { padding: $pad-page; min-height: 100vh; }

/* 用户卡 */
.user-card {
  display: flex;
  align-items: center;
  background: radial-gradient(500rpx 300rpx at 20% 0%, rgba(139, 123, 245, 0.4), transparent 60%),
    rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: $radius;
  padding: 48rpx 40rpx;
  color: $text;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.45);
}
.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 2rpx solid rgba(217, 179, 130, 0.4);
}
.user-info { margin-left: 30rpx; flex: 1; }
.user-name { font-size: 36rpx; font-weight: 700; color: $text; display: block; }
.user-desc { font-size: 24rpx; color: $text-2; margin-top: 8rpx; display: block; }
.user-login-btn {
  background: rgba(217, 179, 130, 0.16);
  color: $gold;
  padding: 12rpx 24rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
}

/* 统计 */
.stats-card {
  display: flex;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 20rpx;
  padding: 36rpx 0;
  margin-top: 24rpx;
}
.stat-item { flex: 1; text-align: center; position: relative; }
.stat-item.separator::after {
  content: '';
  position: absolute;
  left: 0;
  top: 20%;
  height: 60%;
  width: 1rpx;
  background: rgba(255, 255, 255, 0.1);
}
.stat-num { font-family: $font-serif; font-size: 48rpx; font-weight: 800; color: $gold; display: block; }
.stat-label { font-size: 22rpx; color: $text-3; margin-top: 8rpx; }

/* 快捷入口宫格 */
.quick-grid { display: flex; gap: 16rpx; margin-top: 24rpx; }
.quick-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14rpx;
  padding: 26rpx 8rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 20rpx;
  transition: transform 0.2s $ease-out-quart, background 0.2s $ease-out-quart;
}
.quick-item:active { transform: scale(0.96); background: rgba(255, 255, 255, 0.05); }
.qi-icon { width: 76rpx; height: 76rpx; border-radius: 22rpx; display: flex; align-items: center; justify-content: center; }
.qi-gold { background: rgba(217, 179, 130, 0.14); }
.qi-violet { background: rgba(139, 123, 245, 0.14); }
.qi-rose { background: rgba(225, 127, 166, 0.14); }
.qi-green { background: rgba(92, 201, 138, 0.14); }
.qi-label { font-size: 22rpx; color: $text-2; }

/* 最近测试 */
.section-title { font-family: $font-serif; letter-spacing: -0.01em; font-size: 34rpx; font-weight: 700; color: $text; margin: 40rpx 0 20rpx; }
.history-card { background: rgba(255, 255, 255, 0.03); border: 1rpx solid rgba(255, 255, 255, 0.08); border-radius: 20rpx; overflow: hidden; }
.history-item {
  display: flex;
  align-items: center;
  padding: 28rpx 30rpx;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}
.history-item:last-child { border-bottom: none; }
.history-cover {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.history-emoji { font-size: 40rpx; }
.history-info { flex: 1; margin-left: 24rpx; }
.history-title { font-size: 28rpx; font-weight: 600; color: $text; display: block; }
.history-time { font-size: 22rpx; color: $text-3; margin-top: 6rpx; display: block; }
.history-arrow { font-size: 36rpx; color: $text-3; }

.history-empty { text-align: center; padding: 60rpx 0; }
.empty-emoji { font-size: 72rpx; display: block; }
.empty-text { display: block; color: $text-2; font-size: 26rpx; margin-top: 16rpx; }
.empty-link { display: block; color: $gold; font-size: 26rpx; margin-top: 12rpx; }

/* 菜单 */
.menu-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 20rpx;
  margin-top: 24rpx;
  overflow: hidden;
}
.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}
.menu-item:last-child { border-bottom: none; }
.menu-icon { font-size: 32rpx; margin-right: 20rpx; }
.menu-text { flex: 1; font-size: 28rpx; color: $text; }
.menu-version { font-size: 22rpx; color: $text-3; margin-right: 12rpx; }
.menu-arrow { color: $text-3; font-size: 32rpx; }

/* 交互反馈 */
.stat-item, .history-item, .menu-item {
  transition: transform 0.2s $ease-out-quart, background 0.2s $ease-out-quart;
}
.stat-item:active, .history-item:active, .menu-item:active { transform: scale(0.98); }
@media (hover: hover) {
  .history-item:hover, .menu-item:hover, .quick-item:hover { background: rgba(255, 255, 255, 0.05); }
}
</style>