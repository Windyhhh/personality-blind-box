<template>
  <view class="history-page">
    <!-- 头部统计 -->
    <view class="history-header">
      <text class="header-title">我的测试记录</text>
      <text class="header-count">共 {{ total }} 条</text>
    </view>

    <!-- 列表 -->
    <view v-if="records.length" class="record-list">
      <view
        v-for="(rec, idx) in records"
        :key="rec.id"
        class="record-card fade-up"
        :style="{ animationDelay: Math.min(idx, 6) * 55 + 'ms' }"
        @tap="goResult(rec.id)"
      >
        <view class="record-cover cover-brand">
          <app-icon :name="catIcon(rec.quizCode)" :size="48" color="#ffffff" />
        </view>
        <view class="record-info">
          <view class="record-title-row">
            <text class="record-title">{{ rec.quizTitle || '未命名测试' }}</text>
            <text v-if="rec.status === 1" class="record-status done">已完成</text>
            <text v-else class="record-status">进行中</text>
          </view>
          <text class="record-time">{{ formatTime(rec.submittedAt) }}</text>
          <view class="record-meta">
            <text v-if="rec.typeResult && rec.typeResult.label" class="record-type">{{ rec.typeResult.label }}</text>
            <text v-if="rec.resultSummary" class="record-summary">{{ rec.resultSummary }}</text>
          </view>
        </view>
        <text class="record-arrow">›</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else-if="!loading" class="empty">
      <app-icon name="inbox" :size="100" color="#6C6C77" />
      <text class="empty-text">还没有测试记录</text>
      <button class="empty-btn" @tap="goHome">去测一测</button>
    </view>

    <!-- 加载中 -->
    <view v-if="loading" class="loading">
      <view class="loading-spinner"></view>
      <text class="loading-text">加载中…</text>
    </view>

    <!-- 加载更多 -->
    <view v-if="!loading && records.length < total" class="load-more" @tap="loadMore">
      加载更多（{{ records.length }}/{{ total }}）
    </view>
    <view v-if="!loading && records.length >= total && records.length > 0" class="load-end">
      已经到底啦～
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow, onReachBottom } from '@dcloudio/uni-app'
import { answerApi } from '@/api'

const records = ref<any[]>([])
const total = ref(0)
const page = ref(1)
const loading = ref(false)
const PAGE_SIZE = 10

const CAT_ICON: Record<string, string> = {
  mbti16: 'puzzle', big5: 'waves', psych_age: 'cake', ai_friend: 'bot'
}

function catIcon(code: string) {
  return CAT_ICON[code] || 'sparkles'
}
function formatTime(ts?: string) {
  if (!ts) return ''
  const d = new Date(ts)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mi = String(d.getMinutes()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd} ${hh}:${mi}`
}

async function loadRecords(reset = false) {
  if (loading.value) return
  loading.value = true
  try {
    const cur = reset ? 1 : page.value + 1
    const res: any = await answerApi.history(cur, PAGE_SIZE)
    const list = res.list || res || []
    total.value = res.total ?? list.length
    if (reset) {
      records.value = list
      page.value = 1
    } else {
      records.value = [...records.value, ...list]
      page.value = cur
    }
  } catch (e) {
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

function loadMore() {
  loadRecords(false)
}

function goResult(id: number) {
  uni.navigateTo({ url: `/pages/result/index?recordId=${id}` })
}
function goHome() {
  uni.switchTab({ url: '/pages/home/index' })
}

onShow(() => loadRecords(true))
onReachBottom(() => loadRecords(false))
</script>

<style lang="scss" scoped>
.history-page { padding: $pad-page; min-height: 100vh; }

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}
.header-title { font-family: $font-serif; letter-spacing: -0.01em; font-size: 44rpx; font-weight: 800; color: $text; }
.header-count { font-size: 24rpx; color: $text-3; }

.record-card {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 16rpx;
  padding: 28rpx 30rpx;
  margin-bottom: 20rpx;
  transition: background 0.3s $ease-sig, transform 0.2s $ease-out-quart;
}
.record-card:active { background: rgba(255, 255, 255, 0.05); }
@media (hover: hover) {
  .record-card:hover { background: rgba(255, 255, 255, 0.05); transform: translateY(-3rpx); }
}
.record-cover {
  width: 96rpx;
  height: 96rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.record-emoji { font-size: 48rpx; }
.record-info { flex: 1; margin-left: 24rpx; min-width: 0; }
.record-title-row { display: flex; align-items: center; }
.record-title {
  font-size: 28rpx;
  font-weight: 600;
  color: $text;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.record-status {
  font-size: 20rpx;
  color: $text-3;
  background: rgba(255, 255, 255, 0.08);
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  margin-left: 12rpx;
  flex-shrink: 0;
}
.record-status.done { color: $gold; background: rgba(217, 179, 130, 0.14); }
.record-time { font-size: 22rpx; color: $text-3; margin-top: 8rpx; display: block; }
.record-meta { margin-top: 8rpx; }
.record-type { display: inline-block; font-size: 20rpx; color: $gold; background: rgba(217,179,130,0.14); padding: 4rpx 14rpx; border-radius: 999rpx; margin-right: 12rpx; }
.record-summary { font-size: 22rpx; color: $violet; }
.record-arrow { font-size: 36rpx; color: $text-3; margin-left: 12rpx; }

.empty { text-align: center; padding: 120rpx 0; }
.empty-emoji { font-size: 100rpx; display: block; }
.empty-text { display: block; color: $text-2; font-size: 28rpx; margin-top: 20rpx; }
.empty-btn {
  margin-top: 40rpx;
  background: linear-gradient(100deg, $violet, $violet-2);
  color: #fff;
  border-radius: 999rpx;
  font-size: 28rpx;
  padding: 16rpx 60rpx;
  display: inline-block;
  box-shadow: 0 10rpx 40rpx rgba(139, 123, 245, 0.45);
}
.empty-btn::after { border: none; }

.loading { text-align: center; padding: 80rpx 0; }
.loading-spinner {
  width: 50rpx;
  height: 50rpx;
  border: 5rpx solid rgba(255, 255, 255, 0.1);
  border-top-color: $gold;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}
@keyframes spin { to { transform: rotate(360deg); } }
.loading-text { display: block; margin-top: 16rpx; color: $text-3; font-size: 24rpx; }

.load-more { text-align: center; color: $gold; font-size: 24rpx; padding: 20rpx 0; }
.load-end { text-align: center; color: $text-3; font-size: 24rpx; padding: 20rpx 0; }
</style>