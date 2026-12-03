<template>
  <view class="home-page">
    <!-- 顶部横幅 -->
    <view class="banner">
      <view class="banner-decor decor-1 float"></view>
      <view class="banner-content">
        <view class="mono-cap banner-eyebrow fade-up" style="animation-delay:0ms">AI · 心理测评</view>
        <view class="banner-title display-tight fade-up" style="animation-delay:70ms">心测</view>
        <view class="banner-subtitle fade-up" style="animation-delay:140ms">3 分钟，发现一个不一样的自己</view>
        <view class="hero-cta fade-up" style="animation-delay:210ms">
          <button class="btn-indigo hero-cta-btn" @tap="startExplore">开始探索</button>
        </view>
        <view class="banner-search fade-up" style="animation-delay:280ms">
          <app-icon class="search-icon" name="search" :size="32" color="#8A8F98" />
          <input
            class="search-input"
            v-model="searchKeyword"
            placeholder="搜一搜：人格 / 爱情 / 职业 / 心理年龄…"
            placeholder-class="search-ph"
            confirm-type="search"
          />
        </view>
      </view>
    </view>

    <!-- 分类导航 -->
    <view class="category-nav">
      <view
        v-for="cat in categories"
        :key="cat.value"
        class="category-item"
        :class="{ active: currentCategory === cat.value }"
        @tap="switchCategory(cat.value)"
      >
        <app-icon class="category-emoji" :name="cat.icon" :size="30" :color="currentCategory === cat.value ? '#ffffff' : '#7170FF'" />
        <text class="category-name">{{ cat.label }}</text>
      </view>
    </view>

    <!-- 今日指引入口（玄学分类专属） -->
    <view v-if="currentCategory === 'divination'" class="fortune-banner fade-up" @tap="goFortune">
      <view class="fb-left">
        <text class="fb-eyebrow mono-cap">DAILY GUIDANCE</text>
        <text class="fb-title">今日指引 · 抽一张塔罗</text>
        <text class="fb-desc">每天一抽，照见此刻的你</text>
      </view>
      <text class="fb-emoji">🔮</text>
    </view>

    <!-- 热门榜（横向滚动，仅推荐态） -->
    <view class="hot-section" v-if="isRecommend && hotList.length">
      <view class="section-header section-header-col">
        <text class="mono-cap">POPULAR</text>
        <text class="section-title">热门榜</text>
      </view>
      <scroll-view scroll-x class="hot-scroll" show-scrollbar="false">
        <view class="hot-list">
          <view
            v-for="(quiz, idx) in hotList"
            :key="quiz.id"
            class="hot-card fade-up"
            :style="{ animationDelay: Math.min(idx, 6) * 70 + 'ms' }"
            @tap="goQuiz(quiz.id)"
          >
            <view class="hot-rank" :class="'rank-' + (idx + 1)">{{ idx + 1 }}</view>
            <view class="hot-cover cover-brand">
              <app-icon :name="catIcon(quiz.category)" :size="52" color="#ffffff" />
            </view>
            <text class="hot-title">{{ quiz.title }}</text>
            <text class="hot-count">{{ quiz.hot }} 人测过</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 最新上线（横向滚动，仅推荐态） -->
    <view class="hot-section" v-if="isRecommend && newList.length">
      <view class="section-header section-header-col">
        <text class="mono-cap">NEW</text>
        <text class="section-title">最新上线</text>
      </view>
      <scroll-view scroll-x class="hot-scroll" show-scrollbar="false">
        <view class="hot-list">
          <view
            v-for="(quiz, idx) in newList"
            :key="quiz.id"
            class="hot-card fade-up"
            :style="{ animationDelay: Math.min(idx, 6) * 70 + 'ms' }"
            @tap="goQuiz(quiz.id)"
          >
            <view v-if="isNew(quiz)" class="hot-new-flag">新</view>
            <view class="hot-cover cover-brand">
              <app-icon :name="catIcon(quiz.category)" :size="52" color="#ffffff" />
            </view>
            <text class="hot-title">{{ quiz.title }}</text>
            <text class="hot-count">{{ catLabel(quiz.category) }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 更懂你：新功能入口（仅推荐态） -->
    <view class="feature-section" v-if="isRecommend">
      <view class="sec-head">
        <text class="sec-eyebrow mono-cap">EXPLORE</text>
        <text class="sec-title">探索更多</text>
      </view>
      <view class="feature-grid">
        <view class="feature-card fc-synthesis" @tap="goSynthesis">
          <text class="fc-emoji">🧭</text>
          <text class="fc-name">综合人格档案</text>
          <text class="fc-desc">融合多份测试 · 人生推演</text>
        </view>
        <view class="feature-card fc-compat" @tap="goCompat">
          <text class="fc-emoji">💞</text>
          <text class="fc-name">双人合盘</text>
          <text class="fc-desc">和 TA 测测契合度</text>
        </view>
        <view class="feature-card fc-mood" @tap="goMood">
          <text class="fc-emoji">🌤️</text>
          <text class="fc-name">心情打卡</text>
          <text class="fc-desc">记录每日情绪</text>
        </view>
      </view>
    </view>

    <!-- 深度测评精选（仅推荐态）：完整版量表稳定曝光，不受 hot 排序影响 -->
    <view v-if="isRecommend && deepList.length" class="deep-section">
      <view class="sec-head">
        <text class="sec-eyebrow mono-cap">IN-DEPTH</text>
        <text class="sec-title">深度测评</text>
      </view>
      <view
        v-for="(quiz, idx) in deepList"
        :key="quiz.id"
        class="quiz-card fade-up"
        :style="{ animationDelay: Math.min(idx, 6) * 60 + 'ms' }"
        @tap="goQuiz(quiz.id)"
      >
        <view class="quiz-cover cover-brand">
          <app-icon :name="catIcon(quiz.category)" :size="58" color="#ffffff" />
        </view>
        <view class="quiz-info">
          <view class="quiz-title-row">
            <text class="quiz-title">{{ quiz.title }}</text>
            <text v-if="isNew(quiz)" class="new-badge">新</text>
          </view>
          <text class="quiz-desc">{{ quiz.subtitle }}</text>
          <view class="quiz-meta">
            <text class="cred-badge" :class="quiz.credibility === 'science' ? 'cb-sci' : 'cb-fun'">{{ quiz.credibility === 'science' ? '科学量表' : '趣味娱乐' }}</text>
            <text class="tier-badge tier-full">完整版</text>
            <text class="quiz-meta-item">{{ quiz.questionCount }} 题</text>
            <text class="quiz-meta-item">约 {{ quiz.estimatedMinutes }} 分钟</text>
          </view>
          <view class="deep-foot">
            <text class="deep-hot">🔥 {{ formatHot(quiz.hot) }} 人测过</text>
            <text class="deep-go">开始 →</text>
          </view>
        </view>
        <app-icon class="quiz-arrow" name="chevron-right" :size="36" color="#6C6C77" />
      </view>
    </view>

    <!-- 分类速览（仅推荐态）：各分类 Top3 + 查看全部 -->
    <view v-if="isRecommend" class="cat-preview">
      <view v-for="g in categoryGroups" :key="g.value" class="cp-group">
        <view class="section-header">
          <text class="section-title">{{ g.label }}</text>
          <text class="section-more" @tap="switchCategory(g.value)">查看全部 ›</text>
        </view>
        <view
          v-for="(quiz, idx) in g.items.slice(0, 3)"
          :key="quiz.id"
          class="quiz-card fade-up"
          :style="{ animationDelay: Math.min(idx, 6) * 60 + 'ms' }"
          @tap="goQuiz(quiz.id)"
        >
          <view class="quiz-cover cover-brand">
            <app-icon :name="catIcon(quiz.category)" :size="58" color="#ffffff" />
          </view>
          <view class="quiz-info">
            <view class="quiz-title-row">
              <text class="quiz-title">{{ quiz.title }}</text>
              <text v-if="isNew(quiz)" class="new-badge">新</text>
              <text v-if="quiz.hot > 1000" class="quiz-hot">🔥{{ formatHot(quiz.hot) }}</text>
            </view>
            <text class="quiz-desc">{{ quiz.subtitle }}</text>
            <view class="quiz-meta">
              <text class="cred-badge" :class="quiz.credibility === 'science' ? 'cb-sci' : 'cb-fun'">{{ quiz.credibility === 'science' ? '科学量表' : '趣味娱乐' }}</text>
              <text v-if="quiz.series" class="tier-badge" :class="quiz.series.tier === 'full' ? 'tier-full' : 'tier-quick'">{{ quiz.series.tier === 'full' ? '完整版' : '⚡快测' }}</text>
              <text class="quiz-meta-item">{{ quiz.questionCount }} 题</text>
              <text class="quiz-meta-item">约 {{ quiz.estimatedMinutes }} 分钟</text>
            </view>
          </view>
          <app-icon class="quiz-arrow" name="chevron-right" :size="36" color="#6C6C77" />
        </view>
      </view>
    </view>

    <!-- 测试列表（分类态 / 搜索态） -->
    <view class="quiz-list" v-if="!isRecommend">
      <view class="section-header">
        <text class="section-title">{{ searching ? '搜索结果' : currentCategoryLabel }} · 共 {{ displayList.length }} 个</text>
      </view>

      <!-- 骨架屏（加载中） -->
      <template v-if="loading">
        <view v-for="i in 3" :key="i" class="quiz-card skeleton-card">
          <view class="skeleton-cover"></view>
          <view class="skeleton-info">
            <view class="skeleton-line w60"></view>
            <view class="skeleton-line w80"></view>
            <view class="skeleton-line w40"></view>
          </view>
        </view>
      </template>

      <!-- 测试卡片 -->
      <view
        v-for="(quiz, idx) in displayList"
        :key="quiz.id"
        class="quiz-card fade-up"
        :style="{ animationDelay: Math.min(idx, 6) * 60 + 'ms' }"
        @tap="goQuiz(quiz.id)"
      >
        <view class="quiz-cover cover-brand">
          <app-icon :name="catIcon(quiz.category)" :size="58" color="#ffffff" />
        </view>
        <view class="quiz-info">
          <view class="quiz-title-row">
            <text class="quiz-title">{{ quiz.title }}</text>
            <text v-if="quiz.hot > 1000" class="quiz-hot">🔥{{ formatHot(quiz.hot) }}</text>
          </view>
          <text class="quiz-desc">{{ quiz.subtitle }}</text>
          <view class="quiz-meta">
            <text class="cred-badge" :class="quiz.credibility === 'science' ? 'cb-sci' : 'cb-fun'">{{ quiz.credibility === 'science' ? '科学量表' : '趣味娱乐' }}</text>
            <text v-if="quiz.series" class="tier-badge" :class="quiz.series.tier === 'full' ? 'tier-full' : 'tier-quick'">{{ quiz.series.tier === 'full' ? '完整版' : '⚡快测' }}</text>
            <text class="quiz-meta-item">{{ quiz.questionCount }} 题</text>
            <text class="quiz-meta-item">约 {{ quiz.estimatedMinutes }} 分钟</text>
            <text v-if="quiz.isDyadic" class="quiz-meta-tag">双人</text>
            <text v-if="!quiz.isFree" class="quiz-meta-tag price">¥{{ (quiz.priceFen / 100).toFixed(1) }} 解锁报告</text>
          </view>
        </view>
        <app-icon class="quiz-arrow" name="chevron-right" :size="36" color="#6C6C77" />
      </view>

      <!-- 空状态 -->
      <view v-if="!loading && !displayList.length" class="empty">
        <text class="empty-emoji">🌱</text>
        <text class="empty-text">{{ searchKeyword.trim() ? '没有找到相关测试' : '这个分类下还没有测试' }}</text>
        <text class="empty-tip">{{ searchKeyword.trim() ? '换个关键词试试～' : '敬请期待更多精彩内容～' }}</text>
      </view>

      <!-- 加载更多提示 -->
      <view v-if="!loading && displayList.length >= 20" class="load-more">已加载全部</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow, onPullDownRefresh, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { quizApi, answerApi } from '@/api'
import { cacheGet, cacheSet } from '@/utils/cache'
import type { QuizDTO } from '@/api/types'

interface Category {
  value: string
  label: string
  emoji: string
  icon: string
  color: string
}

const categories: Category[] = [
  { value: '', label: '推荐', emoji: '⭐', icon: 'sparkles', color: '#6C5CE7' },
  { value: 'personality', label: '人格', emoji: '🧩', icon: 'puzzle', color: '#00B894' },
  { value: 'relationship', label: '关系', emoji: '💑', icon: 'heart', color: '#E17055' },
  { value: 'career', label: '职业', emoji: '🎯', icon: 'target', color: '#0984E3' },
  { value: 'ability', label: '能力', emoji: '🧠', icon: 'brain', color: '#FDCB6E' },
  { value: 'wellbeing', label: '心理健康', emoji: '🌱', icon: 'sprout', color: '#5CC98A' },
  { value: 'divination', label: '玄学', emoji: '🔮', icon: 'star', color: '#8B7BF5' },
  { value: 'fun', label: '趣味', emoji: '🎉', icon: 'party-popper', color: '#E84393' }
]

const currentCategory = ref('')
const allQuizzes = ref<QuizDTO[]>([])
const loading = ref(true)
const searchKeyword = ref('')

/** 真实分类（排除「推荐」） */
const REAL_CATEGORIES = categories.filter((c) => c.value)

const searching = computed(() => !!searchKeyword.value.trim())
const isRecommend = computed(() => currentCategory.value === '' && !searching.value)
const currentCategoryLabel = computed(
  () => categories.find((c) => c.value === currentCategory.value)?.label || '推荐'
)

/** 基础列表：隐藏 AI 对话模式（暂不支持的坏入口） */
const baseList = computed(() => allQuizzes.value.filter((q) => (q as any).questionMode !== 2))
const byHot = (a: QuizDTO, b: QuizDTO) => (b.hot || 0) - (a.hot || 0)

/** 热门榜（按热度取前 5，仅推荐态展示） */
const hotList = computed(() => [...baseList.value].sort(byHot).slice(0, 5))

/** 最新上线：按 createdAt 降序取前 8（永久新品发现位，不受热度影响） */
const createdMs = (q: QuizDTO) => {
  const t = q.createdAt ? new Date(q.createdAt).getTime() : 0
  return Number.isFinite(t) ? t : 0
}
const newList = computed(() => [...baseList.value].sort((a, b) => createdMs(b) - createdMs(a)).slice(0, 8))
/** 是否新品：上线 ≤14 天 */
const NEW_WINDOW_MS = 14 * 24 * 60 * 60 * 1000
function isNew(quiz: QuizDTO): boolean {
  const t = createdMs(quiz)
  return t > 0 && Date.now() - t <= NEW_WINDOW_MS
}

/** 深度测评：完整版（series.tier==='full'）量表，按 series.order 排序，不受 hot 影响 */
const deepList = computed(() =>
  baseList.value
    .filter((q) => (q as any).series?.tier === 'full')
    .sort((a, b) => ((a as any).series?.order ?? 99) - ((b as any).series?.order ?? 99))
)

/** 分类分组（推荐速览取 Top3 / 分类态取全量） */
const categoryGroups = computed(() =>
  REAL_CATEGORIES.map((c) => ({
    value: c.value,
    label: c.label,
    items: baseList.value.filter((q) => q.category === c.value).sort(byHot)
  })).filter((g) => g.items.length)
)

/** 分类态 / 搜索态 列表（推荐态不用，走 categoryGroups） */
const displayList = computed(() => {
  const k = searchKeyword.value.trim()
  if (k) return baseList.value.filter((q) => (q.title || '').includes(k) || (q.subtitle || '').includes(k))
  if (currentCategory.value) return baseList.value.filter((q) => q.category === currentCategory.value).sort(byHot)
  return []
})

const CACHE_KEY = 'home_quizzes'

async function loadAll() {
  // 1. 缓存优先：命中即秒出（过期也先用，避免弱网空屏）
  const cached = cacheGet<QuizDTO[]>(CACHE_KEY)
  if (cached && cached.length) {
    allQuizzes.value = cached
    loading.value = false
  } else {
    loading.value = true
  }
  // 2. 后台拉新覆盖并写缓存
  try {
    const res = await quizApi.list({ pageSize: 100 })
    const list = res.list || []
    if (list.length) {
      allQuizzes.value = list
      cacheSet(CACHE_KEY, list)
    }
  } catch (e) {
    // 有缓存则静默保留；无缓存维持既有告警
    if (!allQuizzes.value.length) console.warn('load quizzes failed', e)
  } finally {
    loading.value = false
  }
}

function switchCategory(value: string) {
  if (currentCategory.value === value && !searchKeyword.value) return
  currentCategory.value = value
  searchKeyword.value = ''
}

function goQuiz(id: number) {
  uni.navigateTo({ url: `/pages/quiz-detail/index?id=${id}` })
}

function startExplore() {
  const target = hotList.value[0] || displayList.value[0]
  if (target) goQuiz(target.id)
  else uni.showToast({ title: '正在加载测试…', icon: 'none' })
}

/** 综合人格档案入口 */
function goSynthesis() {
  uni.navigateTo({ url: '/pages/synthesis/index' })
}

/** 心情打卡入口 */
function goMood() {
  uni.navigateTo({ url: '/pages/mood/index' })
}

function goFortune() {
  uni.navigateTo({ url: '/pages/fortune/index' })
}

/** 双人合盘入口：有完成记录→去最近结果页发起邀请；否则引导先测一份 */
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
  const t = hotList.value[0] || displayList.value[0]
  if (t) setTimeout(() => goQuiz(t.id), 800)
}

function catIcon(cat: string) {
  return categories.find((c) => c.value === cat)?.icon || 'sparkles'
}
function catLabel(cat: string) {
  return categories.find((c) => c.value === cat)?.label || '测试'
}
function formatHot(hot: number) {
  return hot > 10000 ? `${(hot / 10000).toFixed(1)}w` : String(hot)
}

onShow(() => {
  loadAll()
})

// 微信端原生转发：转发 App 首页
onShareAppMessage(() => ({
  title: '心测 · 3 分钟发现另一个自己',
  path: '/pages/home/index'
}))
onShareTimeline(() => ({
  title: '心测 · 3 分钟发现另一个自己'
}))

onPullDownRefresh(async () => {
  await loadAll()
  uni.stopPullDownRefresh()
})
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  padding-bottom: 60rpx;
  background: transparent;
}

/* 统一分区区头：mono 眉标 + 大标题 */
.sec-head { display: flex; flex-direction: column; gap: 6rpx; padding: 0 32rpx; margin-bottom: 24rpx; }
.sec-eyebrow { color: $text-3; font-size: 20rpx; letter-spacing: 3rpx; }
.sec-title { font-family: $font-serif; letter-spacing: -0.01em; font-size: 38rpx; font-weight: 800; color: $text; }

/* ===== Banner ===== */
.banner {
  position: relative;
  padding: 56rpx 32rpx 44rpx;
  overflow: hidden;
}
.banner-decor {
  position: absolute;
  border-radius: 50%;
  filter: blur(36rpx);
  opacity: 0.45;
}
.decor-1 { width: 300rpx; height: 300rpx; top: -90rpx; right: -60rpx; background: radial-gradient(circle, rgba(113,112,255,0.6), rgba(217,179,130,0.15)); }
.banner-content { position: relative; z-index: 1; }
.banner-eyebrow { margin-bottom: 14rpx; }
.banner-title {
  font-family: $font-serif;
  letter-spacing: -0.02em;
  font-size: 80rpx;
  font-weight: 900;
  color: $text;
  line-height: 1.05;
}
.banner-subtitle {
  margin-top: 16rpx;
  font-size: 28rpx;
  color: $text-2;
  letter-spacing: 0.02em;
}
.hero-cta { margin-top: 40rpx; }
.hero-cta-btn { display: inline-block; height: 84rpx; line-height: 84rpx; padding: 0 52rpx; font-size: 28rpx; }
.banner-search {
  margin-top: 28rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.10);
  border-radius: 18rpx;
  padding: 22rpx 26rpx;
  display: flex;
  align-items: center;
}
.search-icon { margin-right: 12rpx; opacity: 0.7; }
.search-placeholder { color: $text-3; font-size: 26rpx; }
.search-input { flex: 1; color: $text; font-size: 26rpx; height: 40rpx; line-height: 40rpx; }
.search-ph { color: $text-3; font-size: 26rpx; }

/* ===== 更懂你：新功能入口 ===== */
.feature-section { padding: 44rpx 0 0; }
.feature-grid { display: flex; gap: 18rpx; padding: 0 32rpx; }
.feature-card {
  flex: 1;
  min-height: 188rpx;
  display: flex;
  flex-direction: column;
  border-radius: 22rpx;
  padding: 26rpx 22rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  transition: transform 0.28s $ease-out-quart;
}
.feature-card:active { transform: scale(0.97); }
.fc-synthesis { background: linear-gradient(150deg, rgba(113,112,255,0.22), rgba(113,112,255,0.05)); border-color: rgba(113,112,255,0.4); }
.fc-compat { background: linear-gradient(150deg, rgba(217,179,130,0.20), rgba(217,179,130,0.05)); border-color: rgba(217,179,130,0.4); }
.fc-mood { background: linear-gradient(150deg, rgba(92,201,138,0.20), rgba(92,201,138,0.05)); border-color: rgba(92,201,138,0.4); }
.fc-emoji {
  display: inline-flex; align-items: center; justify-content: center;
  width: 64rpx; height: 64rpx; border-radius: 18rpx;
  background: rgba(255,255,255,0.08); font-size: 34rpx;
}
.fc-name { display: block; margin-top: 16rpx; font-size: 28rpx; font-weight: 700; color: $text; }
.fc-desc { display: block; margin-top: 6rpx; font-size: 21rpx; color: $text-3; line-height: 1.4; }

/* ===== 分类导航 ===== */
.category-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  padding: 20rpx 24rpx 16rpx;
  overflow-x: auto;
  background: rgba(8, 9, 10, 0.82);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}
.category-item {
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10rpx;
  padding: 14rpx 24rpx;
  margin: 0 8rpx;
  border-radius: 999rpx;
  background: transparent;
  border: 1rpx solid rgba(255, 255, 255, 0.12);
  transition: all 0.3s $ease-sig;
}
.category-item.active {
  border-color: rgba(113, 112, 255, 0.7);
  background: rgba(113, 112, 255, 0.12);
}
.category-item:active { transform: scale(0.96); }
.category-item.active .category-name { color: $text; }
.category-emoji { font-size: 30rpx; }
.category-name { font-size: 24rpx; color: $text-2; }

/* ===== 今日指引 banner ===== */
.fortune-banner {
  margin-top: 28rpx;
  padding: 32rpx 36rpx;
  border-radius: $r-lg;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1rpx solid rgba(139, 123, 245, 0.4);
  background: linear-gradient(135deg, rgba(139, 123, 245, 0.18), rgba(217, 179, 130, 0.1));
  transition: transform 0.2s $ease-out-quart;
}
.fortune-banner:active { transform: scale(0.98); }
.fb-left { display: flex; flex-direction: column; gap: 8rpx; }
.fb-eyebrow { color: $violet-lite; }
.fb-title { font-size: 32rpx; color: $text; font-weight: 600; }
.fb-desc { font-size: 24rpx; color: $text-soft; }
.fb-emoji { font-size: 68rpx; }

/* ===== 热门榜 ===== */
.hot-section { padding: 44rpx 0 8rpx; }
.hot-scroll { width: 100%; }
.hot-list { display: flex; padding: 0 32rpx; }
.hot-card {
  flex-shrink: 0;
  width: 200rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 22rpx;
  padding: 26rpx 24rpx;
  margin-right: 18rpx;
  text-align: center;
  position: relative;
  transition: transform 0.2s $ease-out-quart, background 0.2s $ease-out-quart;
}
.hot-card:active { transform: scale(0.97); }
.hot-rank {
  position: absolute;
  top: -10rpx;
  left: -10rpx;
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: $surface-2;
  color: $text-2;
  font-size: 26rpx;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.4);
}
.hot-new-flag {
  position: absolute;
  top: -10rpx;
  left: -10rpx;
  padding: 4rpx 14rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #F0D9B5, #D9B382);
  color: #2a2210;
  font-size: 20rpx;
  font-weight: 700;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.4);
  z-index: 1;
}
.hot-rank.rank-2 { background: linear-gradient(135deg, #d8d8e0, #a2a2ad); color: #23232b; }
.hot-rank.rank-3 { background: linear-gradient(135deg, #d9b38a, #b07d4f); color: #2a1a0e; }
.hot-cover {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hot-emoji { font-size: 50rpx; }
.hot-title {
  display: block;
  font-size: 24rpx;
  font-weight: 600;
  color: $text;
  margin-top: 16rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hot-count { display: block; font-size: 20rpx; color: $text-3; margin-top: 8rpx; }

/* ===== 测试列表 ===== */
.quiz-list { padding: 44rpx 32rpx 0; }
.cat-preview { padding: 44rpx 32rpx 0; }
.deep-section { padding: 44rpx 32rpx 0; }
.deep-section .sec-head { padding: 0; }
.deep-section .quiz-card { margin-bottom: 20rpx; }
.deep-section .deep-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 16rpx; }
.deep-section .deep-hot { font-size: 21rpx; color: $text-3; }
.deep-section .deep-go { font-size: 22rpx; color: $gold; background: rgba(217, 179, 130, 0.14); padding: 6rpx 18rpx; border-radius: 999rpx; }
.cp-group { margin-bottom: 40rpx; }
.cp-group .section-header { padding: 0; }
.cp-group .quiz-card { margin-bottom: 20rpx; }
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 0 0 24rpx;
}
.section-title { font-family: $font-serif; letter-spacing: -0.01em; font-size: 38rpx; font-weight: 800; color: $text; }
.section-header-col { flex-direction: column; align-items: flex-start; gap: 6rpx; padding: 0 32rpx; }
.section-more { font-size: 26rpx; color: $text-3; }

.quiz-card {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
  transition: background 0.3s $ease-sig, border-color 0.3s $ease-sig, transform 0.2s $ease-out-quart;
}
.quiz-card:active {
  background: rgba(255, 255, 255, 0.05);
  transform: scale(0.985);
}
@media (hover: hover) {
  .quiz-card:hover, .hot-card:hover { transform: translateY(-3rpx); background: rgba(255, 255, 255, 0.05); }
  .category-item:hover { border-color: rgba(113, 112, 255, 0.5); }
}
.quiz-cover {
  width: 116rpx;
  height: 116rpx;
  border-radius: 22rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.quiz-cover-emoji { font-size: 56rpx; }
.quiz-info { margin-left: 24rpx; flex: 1; overflow: hidden; }
.quiz-title-row { display: flex; align-items: center; gap: 12rpx; }
.quiz-title { font-size: 31rpx; font-weight: 700; letter-spacing: -0.01em; color: $text; }
.quiz-hot { font-size: 24rpx; color: $gold; margin-left: auto; }
.new-badge {
  flex-shrink: 0;
  font-size: 20rpx;
  font-weight: 700;
  color: #F0D9B5;
  background: rgba(217, 179, 130, 0.18);
  border: 1rpx solid rgba(217, 179, 130, 0.5);
  padding: 2rpx 12rpx;
  border-radius: 8rpx;
}
.quiz-desc {
  font-size: 24rpx;
  color: $text-2;
  margin-top: 8rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.quiz-meta { margin-top: 16rpx; display: flex; align-items: center; flex-wrap: wrap; gap: 12rpx; }
.quiz-meta-item {
  font-size: 21rpx; color: $text-3;
  background: rgba(255,255,255,0.05);
  padding: 5rpx 14rpx; border-radius: 8rpx;
}
.quiz-meta-tag {
  font-size: 20rpx;
  color: $violet;
  background: rgba(139, 123, 245, 0.14);
  padding: 5rpx 14rpx;
  border-radius: 8rpx;
}
.quiz-meta-tag.price { color: $gold; background: rgba(217, 179, 130, 0.14); }
.cred-badge { font-size: 20rpx; font-weight: 700; padding: 5rpx 14rpx; border-radius: 8rpx; }
.cred-badge.cb-sci { color: #F0D9B5; background: rgba(217, 179, 130, 0.16); border: 1rpx solid rgba(217, 179, 130, 0.4); }
.cred-badge.cb-fun { color: $text-3; background: rgba(255, 255, 255, 0.05); }
.tier-badge { font-size: 20rpx; font-weight: 700; padding: 5rpx 14rpx; border-radius: 8rpx; }
.tier-badge.tier-quick { color: $violet-lite; background: rgba(139, 123, 245, 0.14); }
.tier-badge.tier-full { color: #F0D9B5; background: rgba(217, 179, 130, 0.16); border: 1rpx solid rgba(217, 179, 130, 0.4); }
.quiz-arrow { font-size: 40rpx; color: $text-3; margin-left: 16rpx; }

/* 骨架屏 */
.skeleton-card { pointer-events: none; }
.skeleton-cover {
  width: 120rpx;
  height: 120rpx;
  border-radius: 20rpx;
  background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.09) 37%, rgba(255,255,255,0.04) 63%);
  background-size: 400% 100%;
  animation: shimmer 1.4s ease infinite;
  flex-shrink: 0;
}
.skeleton-info { margin-left: 24rpx; flex: 1; }
.skeleton-line {
  height: 28rpx;
  border-radius: 14rpx;
  background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.09) 37%, rgba(255,255,255,0.04) 63%);
  background-size: 400% 100%;
  animation: shimmer 1.4s ease infinite;
  margin-bottom: 16rpx;
}
.skeleton-line.w60 { width: 60%; }
.skeleton-line.w80 { width: 80%; }
.skeleton-line.w40 { width: 40%; }
@keyframes shimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}

/* 空状态 */
.empty { text-align: center; padding: 80rpx 0; }
.empty-emoji { display: block; font-size: 80rpx; margin-bottom: 20rpx; }
.empty-text { display: block; font-size: 28rpx; color: $text-2; }
.empty-tip { display: block; font-size: 24rpx; color: $text-3; margin-top: 10rpx; }

.load-more { text-align: center; color: $text-3; font-size: 24rpx; padding: 20rpx 0; }

/* #ifdef H5 */
/* 桌面 Web：卡片列表多列，充分利用宽屏 */
@media screen and (min-width: 1024px) {
  .deep-section,
  .cp-group,
  .quiz-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 24rpx;
    row-gap: 20rpx;
    align-items: start;
  }
  .deep-section .sec-head,
  .cp-group .section-header,
  .quiz-list .section-header,
  .quiz-list .empty,
  .quiz-list .load-more {
    grid-column: 1 / -1;
  }
  .deep-section .quiz-card,
  .cp-group .quiz-card,
  .quiz-list .quiz-card {
    margin-bottom: 0;
  }
}
/* 超宽屏三列 */
@media screen and (min-width: 1440px) {
  .deep-section,
  .cp-group,
  .quiz-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
/* #endif */
</style>