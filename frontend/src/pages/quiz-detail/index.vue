<template>
  <view class="qd-page" v-if="quiz">
    <scroll-view scroll-y class="qd-body">
      <!-- 抬头 -->
      <view class="qd-hero card-linear">
        <view class="qd-cover cover-brand">
          <app-icon :name="catIcon(quiz.category)" :size="64" color="#ffffff" />
        </view>
        <view class="qd-badge" :class="quiz.credibility === 'science' ? 'cb-sci' : 'cb-fun'">
          {{ quiz.credibility === 'science' ? '科学量表' : '趣味娱乐' }}
        </view>
        <view class="qd-title headline">{{ quiz.title }}</view>
        <view class="qd-subtitle">{{ quiz.subtitle }}</view>
        <view class="qd-meta">
          <text class="qd-meta-item">{{ quiz.questionCount }} 题</text>
          <text class="qd-dot">·</text>
          <text class="qd-meta-item">约 {{ quiz.estimatedMinutes }} 分钟</text>
          <text class="qd-dot">·</text>
          <text class="qd-meta-item">{{ catLabel(quiz.category) }}</text>
        </view>
      </view>

      <!-- 关于这个测试 -->
      <view class="qd-card" v-if="about.instrument || about.basis">
        <view class="qd-sec-title"><text class="title-dot"></text>关于这个测试</view>
        <text v-if="about.instrument" class="qd-instrument">{{ about.instrument }}</text>
        <text v-if="about.basis" class="qd-text">{{ about.basis }}</text>
      </view>

      <!-- 你将获得 -->
      <view class="qd-card" v-if="about.gains && about.gains.length">
        <view class="qd-sec-title"><text class="title-dot"></text>你将获得</view>
        <view v-for="g in about.gains" :key="g" class="qd-gain">
          <text class="qd-gain-star">✦</text><text class="qd-gain-text">{{ g }}</text>
        </view>
      </view>

      <!-- 适合谁 -->
      <view class="qd-card" v-if="about.audience">
        <view class="qd-sec-title"><text class="title-dot"></text>适合谁</view>
        <text class="qd-text">{{ about.audience }}</text>
      </view>

      <!-- 关于科学性（科学量表专属） -->
      <view class="qd-card" v-if="about.validity">
        <view class="qd-sec-title"><text class="title-dot"></text>关于科学性</view>
        <text class="qd-text">{{ about.validity }}</text>
      </view>

      <!-- 同系列测试（快测 / 完整版 互链） -->
      <view class="qd-card" v-if="seriesPeers.length">
        <view class="qd-sec-title"><text class="title-dot"></text>同系列测试</view>
        <view v-for="p in seriesPeers" :key="p.id" class="qd-peer" @tap="goPeer(p.id)">
          <view class="qd-peer-main">
            <view class="qd-peer-title-row">
              <text class="qd-peer-title">{{ p.title }}</text>
              <text v-if="p.tier" class="tier-badge" :class="p.tier === 'full' ? 'tier-full' : 'tier-quick'">{{ p.tier === 'full' ? '完整版' : '⚡快测' }}</text>
            </view>
            <text class="qd-peer-meta">{{ p.questionCount }} 题 · 约 {{ p.estimatedMinutes }} 分钟</text>
          </view>
          <app-icon name="chevron-right" :size="32" color="#6C6C77" />
        </view>
      </view>

      <!-- 免责声明 -->
      <view class="qd-disclaimer">
        本测试仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。如需专业心理帮助，请拨打全国心理援助热线 12356。
      </view>
    </scroll-view>

    <!-- 底部开始按钮 -->
    <view class="qd-bottom">
      <button class="btn-lux qd-start" @tap="startQuiz">
        {{ quiz.isDyadic ? '和 TA 一起测 →' : '开始测试 →' }}
      </button>
    </view>
  </view>

  <view v-else-if="loadError" class="load-error">
    <app-icon name="info" :size="72" color="#6C6C77" />
    <text class="le-text">加载失败，请检查网络后重试</text>
    <button class="btn-ghost le-retry" @tap="reload">重试</button>
  </view>

  <view v-else class="qd-loading">
    <view class="u-spinner"></view>
    <text class="qd-loading-text">加载中…</text>
  </view>
</template>
<!-- __APPEND_QD_SCRIPT__ -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { quizApi } from '@/api'
import type { QuizDTO, QuizAbout, SeriesPeer } from '@/api/types'

const quizId = ref(0)
const quiz = ref<QuizDTO | null>(null)
const loadError = ref(false)

const about = computed<QuizAbout>(() => quiz.value?.about || FALLBACK_ABOUT)
const seriesPeers = computed<SeriesPeer[]>(() => quiz.value?.seriesPeers || [])

const FALLBACK_ABOUT: QuizAbout = {
  basis: '本测试基于常见心理学框架设计，用轻松的情境题帮助你更了解自己。',
  gains: ['你的类型/画像结果', '关键词与解读', '可分享的人格名片'],
  audience: '想在几分钟内更了解自己的人。'
}

const CAT_LABELS: Record<string, string> = {
  personality: '人格',
  relationship: '关系',
  career: '职业',
  ability: '能力',
  wellbeing: '心理健康',
  divination: '玄学',
  fun: '趣味'
}
function catLabel(cat: string): string {
  return CAT_LABELS[cat] || '测试'
}
const CAT_ICONS: Record<string, string> = {
  personality: 'puzzle',
  relationship: 'heart',
  career: 'target',
  ability: 'brain',
  wellbeing: 'sprout',
  divination: 'star',
  fun: 'party-popper'
}
function catIcon(cat: string): string {
  return CAT_ICONS[cat] || 'sparkles'
}

function startQuiz() {
  uni.navigateTo({ url: `/pages/quiz/index?id=${quizId.value}` })
}

/** 跳到同系列另一档详情（redirectTo 避免详情页越堆越深） */
function goPeer(id: number) {
  uni.redirectTo({ url: `/pages/quiz-detail/index?id=${id}` })
}

async function loadData() {
  try {
    quiz.value = await quizApi.detail(quizId.value)
    loadError.value = false
  } catch (e) {
    loadError.value = true
  }
}
function reload() {
  loadData()
}

// 微信端原生转发：转发到该测试详情，扩大裂变入口
onShareAppMessage(() => ({
  title: quiz.value ? `「${quiz.value.title}」测测你` : '来测测你自己',
  path: `/pages/quiz-detail/index?id=${quizId.value}`
}))
onShareTimeline(() => ({
  title: quiz.value?.title || '心测 · 发现另一个你',
  query: `id=${quizId.value}`
}))

onLoad(async (options) => {
  quizId.value = Number(options?.id || 0)
  await loadData()
})
</script>
<!-- __APPEND_QD_STYLE__ -->
<style lang="scss" scoped>
.qd-page { height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
.qd-body { flex: 1; height: 1px; padding: $pad-page $pad-page 24rpx; box-sizing: border-box; }

.qd-hero { padding: 40rpx 36rpx; border-radius: $r-lg; text-align: center; margin-bottom: 24rpx; }
.qd-cover {
  width: 128rpx; height: 128rpx; border-radius: 28rpx;
  margin: 0 auto 20rpx; display: flex; align-items: center; justify-content: center;
}
.qd-badge {
  display: inline-block; font-size: 22rpx; font-weight: 700; letter-spacing: 0.04em;
  padding: 8rpx 22rpx; border-radius: 999rpx; margin-bottom: 16rpx;
}
.cb-sci { color: #F0D9B5; background: rgba(217, 179, 130, 0.16); border: 1rpx solid rgba(217, 179, 130, 0.5); }
.cb-fun { color: $text-2; background: rgba(255, 255, 255, 0.06); border: 1rpx solid rgba(255, 255, 255, 0.12); }
.qd-title { font-size: 44rpx; color: $text; }
.qd-subtitle { margin-top: 12rpx; font-size: 26rpx; color: $text-soft; line-height: 1.6; }
.qd-meta { margin-top: 20rpx; display: flex; align-items: center; justify-content: center; gap: 12rpx; }
.qd-meta-item { font-size: 24rpx; color: $text-3; }
.qd-dot { color: $text-4; font-size: 22rpx; }

.qd-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: $r-lg;
  padding: 32rpx;
  margin-bottom: 20rpx;
}
.qd-sec-title { font-size: 30rpx; font-weight: 700; color: $text; margin-bottom: 18rpx; display: flex; align-items: center; }
.qd-instrument { display: block; font-size: 26rpx; color: $gold; margin-bottom: 12rpx; font-weight: 600; }
.qd-text { display: block; font-size: 28rpx; line-height: 1.8; color: $text-2; }
.qd-gain { display: flex; align-items: flex-start; margin-bottom: 12rpx; }
.qd-gain-star { color: $gold; margin-right: 14rpx; font-size: 24rpx; line-height: 1.7; }
.qd-gain-text { flex: 1; font-size: 27rpx; line-height: 1.7; color: $text-2; }

/* 同系列互链 */
.qd-peer {
  display: flex; align-items: center; justify-content: space-between;
  padding: 22rpx 24rpx; border-radius: $r-md;
  background: rgba(255, 255, 255, 0.04);
  border: 1rpx solid $line;
  margin-top: 14rpx;
  transition: background 0.15s ease;
}
.qd-peer:active { background: rgba(255, 255, 255, 0.07); }
.qd-peer-main { flex: 1; min-width: 0; }
.qd-peer-title-row { display: flex; align-items: center; gap: 14rpx; }
.qd-peer-title { font-size: 28rpx; font-weight: 600; color: $text-1; }
.qd-peer-meta { display: block; margin-top: 8rpx; font-size: 22rpx; color: $text-3; }
.tier-badge { font-size: 20rpx; font-weight: 700; padding: 4rpx 12rpx; border-radius: 8rpx; }
.tier-badge.tier-quick { color: $violet-lite; background: rgba(139, 123, 245, 0.14); }
.tier-badge.tier-full { color: #F0D9B5; background: rgba(217, 179, 130, 0.16); border: 1rpx solid rgba(217, 179, 130, 0.4); }

.qd-disclaimer { margin: 8rpx 0 20rpx; font-size: 22rpx; color: $text-4; line-height: 1.6; text-align: center; }

.qd-bottom {
  flex: none;
  padding: 20rpx $pad-page;
  padding-bottom: calc(20rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid $line;
  background: rgba(8, 9, 10, 0.9);
}
.qd-start { width: 100%; height: 92rpx; line-height: 92rpx; font-size: 32rpx; }

.qd-loading { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20rpx; }
.qd-loading-text { font-size: 26rpx; color: $text-3; }
</style>


