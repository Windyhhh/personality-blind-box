<template>
  <view class="synth-page">
    <!-- 加载态 -->
    <view v-if="loading" class="synth-loading">
      <view class="decode-ring"></view>
      <text class="synth-loading-tip">正在推演你的完整人格…</text>
    </view>

    <!-- 空态：未完成任何测试 -->
    <view v-else-if="level === 0" class="synth-empty card-linear">
      <view class="mono-cap">PERSONA SYNTHESIS</view>
      <view class="synth-empty-title headline">还差一步解锁</view>
      <view class="synth-empty-desc">完成任意一份测试，即可生成属于你的综合人格档案。</view>
      <button class="btn-lux" @tap="goHome">去做第一份测试</button>
    </view>

    <!-- 综合档案 -->
    <view v-else class="synth-body">
      <view
        v-for="(block, i) in blocks"
        :key="i"
        class="block-wrap fade-up"
        :style="{ animationDelay: Math.min(i, 6) * 60 + 'ms' }"
      >
        <!-- Hero -->
        <view v-if="block.type === 'hero'" class="synth-hero">
          <view class="orb float"></view>
          <view class="mono-cap hero-eyebrow">PERSONA SYNTHESIS</view>
          <avatar-box v-if="avatar" class="hero-avatar" :src="avatar" :size="168" :radius="999" fallback-icon="sparkles" fallback-color="#7170FF" />
          <view class="hero-label">{{ block.label }}</view>
          <view class="hero-subtitle">{{ block.subtitle }}</view>
        </view>

        <!-- 题记 -->
        <view v-else-if="block.type === 'quote'" class="block-quote">
          <text class="quote-mark">“</text>
          <text class="quote-text">{{ block.text }}</text>
        </view>

        <!-- 一句话人设 -->
        <view v-else-if="block.type === 'tagline'" class="block-tagline">
          <text class="tl-text">{{ block.text }}</text>
        </view>

        <!-- 关键词 -->
        <view v-else-if="block.type === 'chips'" class="block-card">
          <view class="block-title">{{ block.title || '关键词' }}</view>
          <view class="chip-row">
            <text v-for="c in block.items" :key="c" class="chip-tag">{{ c }}</text>
          </view>
        </view>

        <!-- 全维雷达 -->
        <view v-else-if="block.type === 'radar'" class="block-card">
          <view class="block-title">{{ block.title || '全维人格雷达' }}</view>
          <radar-chart :indicators="radarNames(block)" :series="radarSeries(block)" :size="560" />
          <view class="fig-cap">跨测试维度归一化 · 数值越高该倾向越强</view>
        </view>

        <!-- 优势 vs 成长边界 -->
        <view v-else-if="block.type === 'versus'" class="block-card">
          <view class="block-title">天赋合集 &amp; 成长边界</view>
          <view class="vs-heads">
            <text class="vs-tag vs-tag-l">✦ {{ block.left.title }}</text>
            <text class="vs-tag vs-tag-r">{{ block.right.title }} ◇</text>
          </view>
          <view class="vs-detail">
            <view v-for="t in block.left.items" :key="'l' + traitName(t)" class="vs-line vs-line-l">
              <text class="vs-name">{{ traitName(t) }}</text>
              <text v-if="traitDesc(t)" class="vs-desc"> —— {{ traitDesc(t) }}</text>
            </view>
            <view v-for="t in block.right.items" :key="'r' + traitName(t)" class="vs-line vs-line-r">
              <text class="vs-name">{{ traitName(t) }}</text>
              <text v-if="traitDesc(t)" class="vs-desc"> —— {{ traitDesc(t) }}</text>
            </view>
          </view>
        </view>

        <!-- 契合类型 -->
        <view v-else-if="block.type === 'matches'" class="block-card">
          <view class="block-title">{{ block.title || '灵魂契合的类型' }}</view>
          <view class="match-row">
            <view v-for="m in block.items" :key="m.type" class="match-chip">
              <text class="mc-type">{{ m.type }}</text>
              <text class="mc-name">{{ m.name }}</text>
              <text class="mc-heart">♥</text>
            </view>
          </view>
        </view>

        <!-- 文本 / 兜底 -->
        <view v-else class="block-card">
          <view class="block-title" v-if="block.title">{{ block.title }}</view>
          <text class="block-text">{{ block.content || '' }}</text>
        </view>
      </view>

      <button class="btn-lux synth-save" @tap="savePoster">保存我的人格档案</button>
      <view class="synth-tip">档案由你已完成的测试聚合生成 · 仅供自我探索参考</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { answerApi } from '@/api'
import { useUserStore } from '@/store/user'
import { avatarFor } from '@/constants/persona'
import { drawPoster, openPoster } from '@/utils/share'

const loading = ref(true)
const level = ref(0)
const blocks = ref<any[]>([])
const avatar = ref('')

function traitName(t: any): string {
  return typeof t === 'string' ? t : t?.name || ''
}
function traitDesc(t: any): string {
  return typeof t === 'string' ? '' : t?.desc || ''
}

function radarNames(block: any): string[] {
  return (block?.dimensions || []).map((d: string) => String(d))
}
function radarSeries(block: any) {
  const names = radarNames(block)
  const data = names.map((n) => Number(block?.values?.[n] ?? 50))
  return [
    { name: '你', color: '#7170FF', data },
    { name: '群体平均', color: '#8A8F98', baseline: true, data: names.map(() => 50) }
  ]
}

async function load() {
  const us = useUserStore()
  if (!us.token) await us.trySilentLogin()
  loading.value = true
  try {
    const res: any = await answerApi.synthesis()
    level.value = res.level || 0
    blocks.value = res.blocks || []
    // 头像取 MBTI 结果（若档案里有 hero label 含 MBTI 码）
    const hero = blocks.value.find((b) => b.type === 'hero')
    const m = hero?.label?.match(/[EI][SN][TF][JP]/)
    avatar.value = avatarFor(m ? m[0] : undefined, hero?.label)
  } catch (e) {
    uni.showToast({ title: '档案加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

function goHome() {
  uni.switchTab({ url: '/pages/home/index' })
}

async function savePoster() {
  const hero = blocks.value.find((b) => b.type === 'hero')
  const tagline = blocks.value.find((b) => b.type === 'tagline')
  const chips = blocks.value.find((b) => b.type === 'chips')
  uni.showLoading({ title: '生成档案…' })
  try {
    const dataUrl = await drawPoster({
      typeLabel: hero?.label || '综合人格档案',
      subtitle: hero?.subtitle || '',
      catchphrase: tagline?.text || '',
      traits: (chips?.items || []).slice(0, 3),
      dims: [],
      avatar: avatar.value,
      cta: '扫码生成你的综合人格档案 →'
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
.synth-page { padding: $pad-page; min-height: 100vh; }

/* 加载 & 空态 */
.synth-loading { display: flex; flex-direction: column; align-items: center; padding-top: 220rpx; }
.decode-ring {
  width: 96rpx; height: 96rpx; border-radius: 50%;
  border: 6rpx solid rgba(113,112,255,0.25); border-top-color: #7170FF;
  animation: spin 0.9s linear infinite;
}
.synth-loading-tip { margin-top: 36rpx; color: #8A8F98; font-size: 26rpx; }
@keyframes spin { to { transform: rotate(360deg); } }

.synth-empty { padding: 60rpx 44rpx; text-align: center; }
.synth-empty-title { font-size: 44rpx; margin: 20rpx 0 16rpx; }
.synth-empty-desc { color: #8A8F98; font-size: 27rpx; line-height: 1.7; margin-bottom: 40rpx; }

.block-wrap { margin-bottom: 26rpx; }

/* Hero */
.synth-hero {
  position: relative; overflow: hidden; text-align: center;
  padding: 60rpx 40rpx 52rpx;
  border-radius: 28rpx;
  background: linear-gradient(160deg, rgba(113,112,255,0.22), rgba(20,20,28,0.9));
  box-shadow: 0 20rpx 60rpx rgba(113,112,255,0.25);
}
.hero-eyebrow { color: #D9B382; letter-spacing: 4rpx; }
.hero-avatar { width: 168rpx; height: 168rpx; border-radius: 50%; margin: 20rpx auto 14rpx; border: 3rpx solid #7170FF; }
.hero-label { font-size: 46rpx; font-weight: 700; color: #F4F4F6; margin-bottom: 12rpx; }
.hero-subtitle { font-size: 26rpx; color: #B8BAC4; }
.orb { position: absolute; width: 240rpx; height: 240rpx; top: -70rpx; right: -50rpx; border-radius: 50%; background: rgba(113,112,255,0.25); filter: blur(6rpx); }
.float { animation: float 6s ease-in-out infinite; }
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-18rpx); } }

/* 通用卡片 */
.block-card {
  background: rgba(22,22,30,0.86);
  border: 1rpx solid rgba(255,255,255,0.06);
  border-radius: 24rpx; padding: 36rpx 34rpx;
}
.block-title { font-size: 32rpx; font-weight: 700; color: #F4F4F6; margin-bottom: 22rpx; }
.block-text { font-size: 28rpx; color: #C7C9D1; line-height: 1.85; white-space: pre-wrap; }
.fig-cap { display: block; margin-top: 18rpx; font-size: 22rpx; color: #6C6C77; text-align: center; }

/* 题记 */
.block-quote { position: relative; padding: 30rpx 40rpx; }
.quote-mark { font-size: 80rpx; color: rgba(217,179,130,0.5); line-height: 1; }
.quote-text { display: block; margin-top: -20rpx; font-size: 30rpx; color: #D9B382; font-style: italic; line-height: 1.7; }

/* 人设 */
.block-tagline {
  text-align: center; padding: 34rpx 30rpx;
  border-radius: 22rpx;
  background: linear-gradient(135deg, rgba(113,112,255,0.14), rgba(217,179,130,0.10));
  border: 1rpx solid rgba(217,179,130,0.25);
}
.tl-text { font-size: 32rpx; color: #F4F4F6; font-weight: 600; line-height: 1.6; }

/* 关键词 */
.chip-row { display: flex; flex-wrap: wrap; gap: 16rpx; }
.chip-tag {
  padding: 12rpx 26rpx; border-radius: 999rpx; font-size: 25rpx;
  color: #7170FF; border: 1rpx solid rgba(113,112,255,0.4);
}

/* 优势 vs 成长 */
.vs-heads { display: flex; justify-content: space-between; margin-bottom: 22rpx; }
.vs-tag { font-size: 26rpx; font-weight: 700; }
.vs-tag-l { color: #7170FF; }
.vs-tag-r { color: #D9B382; }
.vs-line { font-size: 26rpx; line-height: 1.7; margin-bottom: 14rpx; padding-left: 18rpx; border-left: 4rpx solid transparent; }
.vs-line-l { border-left-color: rgba(113,112,255,0.6); }
.vs-line-r { border-left-color: rgba(217,179,130,0.6); }
.vs-name { color: #F4F4F6; font-weight: 600; }
.vs-desc { color: #9A9CA6; }

/* 契合 */
.match-row { display: flex; flex-wrap: wrap; gap: 20rpx; }
.match-chip {
  display: flex; flex-direction: column; align-items: center;
  padding: 22rpx 30rpx; border-radius: 20rpx;
  background: rgba(113,112,255,0.12); border: 1rpx solid rgba(113,112,255,0.3);
}
.mc-type { font-size: 30rpx; font-weight: 700; color: #7170FF; letter-spacing: 2rpx; }
.mc-name { font-size: 24rpx; color: #C7C9D1; margin-top: 6rpx; }
.mc-heart { color: #D9B382; font-size: 24rpx; margin-top: 4rpx; }

.synth-save { margin: 40rpx 0 16rpx; }
.synth-tip { text-align: center; font-size: 22rpx; color: #6C6C77; padding-bottom: 40rpx; }

.fade-up { animation: fadeUp 0.5s ease both; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(24rpx); } to { opacity: 1; transform: translateY(0); } }
</style>
