<template>
  <view class="atlas-page">
    <view class="atlas-hero card-linear scale-in">
      <image v-if="avatar" class="atlas-avatar" :src="avatar" mode="aspectFit" />
      <view class="mono-cap">PERSONA ATLAS</view>
      <view class="atlas-name headline">{{ nickname }}</view>
      <view class="atlas-sub">已解锁 {{ testedCount }} / {{ totalCount }} 个人格维度</view>
      <view class="atlas-bar"><view class="atlas-bar-fill" :style="{ width: pct + '%' }"></view></view>
    </view>

    <view class="atlas-grid">
      <view
        v-for="(it, idx) in items"
        :key="it.id"
        class="atlas-item fade-up"
        :class="{ done: it.done }"
        :style="{ animationDelay: Math.min(idx, 7) * 55 + 'ms' }"
        @tap="tapItem(it)"
      >
        <view class="ai-title">{{ it.title }}</view>
        <view v-if="it.done" class="ai-val">{{ it.value }}</view>
        <view v-else class="ai-empty">未测 · 去测 ›</view>
      </view>
    </view>

    <button class="btn-lux atlas-synth" @tap="goSynthesis">✦ 生成综合人格档案 · 人生推演</button>
    <button class="btn-lux atlas-save" @tap="saveCard">保存我的人格图鉴</button>
    <view class="atlas-tip">测得越多，图鉴越完整 · 仅供自我探索参考</view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { quizApi, answerApi } from '@/api'
import { useUserStore } from '@/store/user'
import { avatarFor } from '@/constants/persona'
import { drawPoster, openPoster } from '@/utils/share'

const quizzes = ref<any[]>([])
const records = ref<any[]>([])

const nickname = computed(() => useUserStore().user?.nickname || '我的人格')
const items = computed(() =>
  quizzes.value.map((q) => {
    const rec = records.value.find((r) => r.quizId === q.id)
    const done = !!(rec && rec.status === 1)
    return {
      id: q.id,
      title: q.title,
      done,
      value: rec?.typeResult?.label || rec?.typeResult?.type || rec?.resultSummary || '已完成',
      recordId: rec?.id
    }
  })
)
const testedCount = computed(() => items.value.filter((i) => i.done).length)
const totalCount = computed(() => items.value.length || 1)
const pct = computed(() => Math.round((testedCount.value / totalCount.value) * 100))
const avatar = computed(() => {
  const mbti = records.value.find((r) => r.quizCode === 'mbti16')
  return avatarFor(mbti?.typeResult?.type, mbti?.typeResult?.label)
})

async function load() {
  const us = useUserStore()
  if (!us.token) await us.trySilentLogin()
  try {
    const [ql, hist]: any = await Promise.all([quizApi.list({ pageSize: 50 }), answerApi.history(1, 50)])
    quizzes.value = ql.list || []
    records.value = hist.list || hist || []
  } catch (e) {
    /* 忽略 */
  }
}

function tapItem(it: any) {
  if (it.done && it.recordId) uni.navigateTo({ url: `/pages/result/index?recordId=${it.recordId}` })
  else uni.navigateTo({ url: `/pages/quiz/index?id=${it.id}` })
}

function goSynthesis() {
  if (testedCount.value < 1) {
    uni.showToast({ title: '先完成一份测试吧', icon: 'none' })
    return
  }
  uni.navigateTo({ url: '/pages/synthesis/index' })
}

async function saveCard() {
  uni.showLoading({ title: '生成图鉴…' })
  try {
    const done = items.value.filter((i) => i.done)
    const dataUrl = await drawPoster({
      typeLabel: nickname.value,
      subtitle: `人格图鉴 · 已解锁 ${testedCount.value}/${totalCount.value}`,
      traits: done.slice(0, 3).map((i) => i.title),
      dims: done.slice(0, 4).map((i, idx) => ({ name: i.title, value: 62 + idx * 9 })),
      avatar: avatar.value,
      cta: '扫码填满你的人格图鉴 →'
    })
    uni.hideLoading()
    openPoster(dataUrl)
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '生成失败，请重试', icon: 'none' })
  }
}

onShow(load)
</script>

<style lang="scss" scoped>
.atlas-page { padding: $pad-page; min-height: 100vh; }

.atlas-hero {
  padding: 48rpx 40rpx;
  text-align: center;
  margin-bottom: 24rpx;
}
.atlas-avatar { width: 160rpx; height: 160rpx; border-radius: 50%; margin: 0 auto 20rpx; display: block; border: 2rpx solid rgba(217,179,130,0.5); }
.atlas-name { font-size: 40rpx; }
.atlas-sub { margin-top: 10rpx; font-size: 24rpx; color: $text-2; }
.atlas-bar { margin: 20rpx auto 0; width: 70%; height: 12rpx; background: rgba(255,255,255,0.08); border-radius: 999rpx; overflow: hidden; }
.atlas-bar-fill { height: 100%; background: linear-gradient(90deg, #8B7BF5, #D9B382); border-radius: 999rpx; transition: width 0.6s $ease-out-quart; }

.atlas-grid { display: flex; flex-wrap: wrap; gap: 20rpx; }
.atlas-item {
  width: calc((100% - 20rpx) / 2);
  box-sizing: border-box;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 16rpx;
  padding: 28rpx;
  transition: transform 0.2s $ease-out-quart, background 0.2s $ease-out-quart;
}
.atlas-item:active { transform: scale(0.97); }
@media (hover: hover) {
  .atlas-item:hover { transform: translateY(-3rpx); background: rgba(255, 255, 255, 0.05); }
}
.atlas-item.done { border-color: rgba(217,179,130,0.35); }
.ai-title { font-size: 26rpx; color: $text; font-weight: 600; }
.ai-val { margin-top: 12rpx; font-size: 28rpx; color: $gold; font-weight: 700; }
.ai-empty { margin-top: 12rpx; font-size: 24rpx; color: $text-3; }

.atlas-synth { width: 100%; height: 92rpx; line-height: 92rpx; margin-top: 30rpx; font-size: 29rpx; }
.atlas-save { width: 100%; height: 92rpx; line-height: 92rpx; margin-top: 20rpx; font-size: 30rpx; }
.atlas-tip { margin-top: 20rpx; text-align: center; font-size: 22rpx; color: $text-3; }
</style>
