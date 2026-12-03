<template>
  <!-- 人格解码动画 -->
  <view v-if="decoding" class="decode-overlay" @tap="skipDecode">
    <view class="decode-ring"></view>
    <view class="decode-title">人格解码中…</view>
    <view class="decode-steps">
      <text class="ds" :class="{ on: step >= 1 }">◍ 维度扫描</text>
      <text class="ds" :class="{ on: step >= 2 }">◍ 特征比对</text>
      <text class="ds" :class="{ on: step >= 3 }">◍ 生成画像</text>
    </view>
    <text class="decode-tip">轻触跳过</text>
  </view>

  <view class="result-page" v-if="report" v-show="!decoding">
    <!-- 报告抬头 Letterhead -->
    <view class="letterhead">
      <view class="lh-top">
        <text class="lh-brand">心测 · MINDTEST</text>
        <text class="mono-cap">REPORT</text>
      </view>
      <view class="lh-title headline">人格测评报告</view>
      <view class="lh-meta">
        <text class="lh-meta-item">编号 {{ reportNo }}</text>
        <text class="lh-dot">·</text>
        <text class="lh-meta-item">{{ reportDate }}</text>
      </view>
      <view class="divider-gold lh-divider"></view>
      <!-- 执行摘要 -->
      <view v-if="summaryStats.length" class="summary-row">
        <view v-for="s in summaryStats" :key="s.label" class="summary-item">
          <text class="summary-val">
            <count-up v-if="isNum(s.value)" :value="Number(s.value)" />
            <text v-else>{{ s.value }}</text>
          </text>
          <text class="summary-label">{{ s.label }}</text>
        </view>
      </view>
    </view>

    <!-- 报告导览（开篇目录） -->
    <view v-if="reportSections.length >= 2" class="report-guide">
      <view class="rg-title"><text class="mono-cap">CONTENTS</text>本报告共 {{ reportSections.length }} 个部分</view>
      <view class="rg-chips">
        <text
          v-for="(s, si) in reportSections"
          :key="s.anchor"
          class="rg-chip"
          @tap="scrollToAnchor(s.anchor)"
        ><text class="rg-no">{{ pad2(si + 1) }}</text>{{ s.label }}</text>
      </view>
    </view>

    <!-- 章节速览（吸顶锚点导航） -->
    <scroll-view v-if="reportSections.length > 3" scroll-x class="toc-bar" :show-scrollbar="false">
      <view class="toc-inner">
        <text v-for="t in reportSections" :key="t.anchor" class="toc-chip" @tap="scrollToAnchor(t.anchor)">{{ t.label }}</text>
      </view>
    </scroll-view>
    <!-- 渲染引擎：按 block 类型派发到独立块组件（新增类型只需加 rb-* 组件 + 派发器一行） -->
    <report-blocks
      :blocks="report.content"
      :theme-color="themeColor"
      :persona-avatar="personaAvatar"
      :rarity-badge="rarityBadge"
      @invite="inviteFriend"
      @copy="copyTagline"
      @avatar-error="onAvatarError"
      @avatar-tap="onAvatarTap"
    />

    <!-- 优势 / 劣势 -->
    <view v-if="personaTraits && !isMbti" id="sec-traits" class="block-card fade-up">
      <view class="block-title"><text class="sec-no">{{ apNo.traits }}</text>优势 &amp; 短板</view>
      <view class="vs-row">
        <view class="vs-col">
          <text class="vs-h vs-pro">优势</text>
          <text v-for="p in personaTraits.pros" :key="p" class="vs-item">+ {{ p }}</text>
        </view>
        <view class="vs-divider"></view>
        <view class="vs-col">
          <text class="vs-h vs-con">短板</text>
          <text v-for="c in personaTraits.cons" :key="c" class="vs-item">− {{ c }}</text>
        </view>
      </view>
    </view>

    <!-- 名人堂 -->
    <view v-if="personaCelebs.length" id="sec-celeb" class="block-card fade-up">
      <view class="block-title"><text class="sec-no">{{ apNo.celeb }}</text>同类型的人</view>
      <view class="celeb-row">
        <text v-for="c in personaCelebs" :key="c" class="celeb-chip">{{ c }}</text>
      </view>
    </view>

    <!-- 深度报告付费墙（仅定价测试；紧跟免费核心内容） -->
    <view class="paywall" v-if="deepLocked">
      <view class="pw-eyebrow mono-cap">DEEP REPORT · 深度报告</view>
      <view class="pw-title">解锁完整深度报告</view>
      <view class="pw-sub" v-if="deepSections">完整报告含 {{ deepSections }} 个部分 · 一次解锁永久可看</view>
      <view class="pw-list">
        <view class="pw-item"><text class="pw-star">✦</text>三段维度深剖 · 表现 / 成因 / 建议</view>
        <view class="pw-item"><text class="pw-star">✦</text>优势全景 + 盲区预警 · 成长边界</view>
        <view class="pw-item"><text class="pw-star">✦</text>相处说明书 · 关系与职场场景</view>
        <view class="pw-item"><text class="pw-star">✦</text>90 天成长行动清单 · 同类型名人</view>
      </view>
      <!-- 真实内容预览：露出深度报告开头，其余渐隐锁定 -->
      <view class="pw-teaser">
        <text class="pw-teaser-text">{{ deepTeaser || '这是属于你的深度报告，将带你更完整地看清自己——维度如何构成、优势怎样放大、盲区在哪里被触发……' }}</text>
        <view class="pw-fade"></view>
        <view class="pw-lock"><app-icon name="lock" :size="32" color="#D9B382" /><text>解锁后查看完整内容</text></view>
      </view>
      <button class="btn-unlock" @tap="unlockDeep">¥{{ (deepPrice / 100).toFixed(1) }} · 立即解锁</button>
      <view class="pw-note">一次解锁，永久可看 · 娱乐参考</view>
    </view>

    <!-- 和某类型比一比（性格色彩专属） -->
    <view v-if="colorType" id="sec-compare" class="block-card compare-zone">
      <view class="block-title"><text class="sec-no">{{ apNo.compare }}</text>和 TA 比一比</view>
      <view class="compare-picker">
        <text
          v-for="c in COLOR_OPTS"
          :key="c.k"
          class="compare-chip"
          :class="{ on: compareTarget === c.k }"
          @tap="compareTarget = c.k"
        >{{ c.name }}</text>
      </view>
      <view v-if="compareResult" class="compare-result">
        <view class="compare-score">契合度 <text class="cs-num">{{ compareResult.score }}</text><text class="cs-pct">%</text></view>
        <text class="compare-advice">{{ compareResult.advice }}</text>
      </view>
      <text v-else class="compare-hint">选一个颜色，看看你俩的相处契合度 →</text>
    </view>

    <!-- 下一步：闭环引导 -->
    <view class="next-zone">
      <view class="next-title"><text class="title-dot"></text>接下来</view>

      <!-- 系列升级引导：做完快测 → 完整版 -->
      <view v-if="fullPeer" class="upsell-card" @tap="goFullPeer">
        <view class="upsell-badge">完整版</view>
        <text class="upsell-title">想要更精细的剖析？</text>
        <text class="upsell-desc">{{ fullPeer.title }}含 30 个细分面 + 人群百分位参照，约 {{ fullPeer.estimatedMinutes }} 分钟</text>
        <view class="upsell-btn">解锁完整版 →</view>
      </view>

      <view class="next-grid">
        <view class="next-card next-card-primary" @tap="goSynthesis">
          <text class="nc-emoji">🧭</text>
          <text class="nc-name">综合人格档案</text>
          <text class="nc-desc">融合你的多份测试 · 人生推演</text>
        </view>
        <view v-if="nextQuiz" class="next-card" @tap="goNextQuiz">
          <text class="nc-emoji">✨</text>
          <text class="nc-name">再测一个 · {{ nextQuiz.title }}</text>
          <text class="nc-desc">{{ nextQuiz.hot }} 人测过 · 继续解锁自己</text>
        </view>
        <view class="next-card" @tap="inviteFriend">
          <text class="nc-emoji">💞</text>
          <text class="nc-name">和 TA 合盘</text>
          <text class="nc-desc">邀请好友，测测你俩的契合度</text>
        </view>
      </view>
    </view>

    <!-- 免责声明 -->
    <view class="disclaimer">
      本测试仅供自我探索与娱乐参考，不构成医疗、心理诊断建议。
      如需专业心理帮助，请拨打全国心理援助热线 12356。
    </view>

    <!-- 报告页脚 -->
    <view class="report-footer">
      <view class="divider-gold"></view>
      <text class="rf-line">本报告由 心测 · AI 测评 生成 · {{ reportDate }}</text>
      <text class="rf-line rf-dim">编号 {{ reportNo }}</text>
    </view>

    <!-- 吸底操作栏：滚动中常驻，核心分享/转化入口一键可达 -->
    <view class="result-actionbar">
      <view class="rab-icons">
        <view class="rab-icon" @tap="generatePoster">
          <app-icon name="image" :size="34" color="#F4F4F6" /><text class="rab-icon-t">名片</text>
        </view>
        <view class="rab-icon" @tap="inviteFriend">
          <app-icon name="user-plus" :size="34" color="#D9B382" /><text class="rab-icon-t">合盘</text>
        </view>
      </view>
      <button v-if="deepLocked && deepPrice > 0" class="rab-primary rab-unlock" @tap="unlockDeep">¥{{ (deepPrice / 100).toFixed(1) }} · 解锁深度</button>
      <button v-else class="rab-primary rab-share" open-type="share" @tap="inviteFriend">分享给朋友</button>
    </view>
  </view>

  <!-- 加载失败 -->
  <view v-else-if="reportError && !decoding" class="load-error">
    <app-icon name="info" :size="72" color="#6C6C77" />
    <text class="le-text">报告加载失败，请检查网络后重试</text>
    <button class="btn-ghost le-retry" @tap="reloadReport">重试</button>
  </view>

  <!-- 加载中 -->
  <view v-else class="result-loading">
    <view class="loading-spinner"></view>
    <text class="loading-text">正在生成你的专属报告…</text>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { reportApi, relationApi, paymentApi, answerApi, quizApi } from '@/api'
import type { ReportDTO, AnswerRecordDTO } from '@/api/types'
import { buildInviteUrl, webShare, drawPoster, openPoster } from '@/utils/share'
import { avatarFor, themeFor, TYPE_CELEBS, TYPE_TRAITS, MBTI16 } from '@/constants/persona'
import { useUserStore } from '@/store/user'
import { useReportFx } from '@/composables/useReportFx'

const { fireConfetti, setupReveal } = useReportFx()

const recordId = ref(0)
const report = ref<ReportDTO | null>(null)
const record = ref<AnswerRecordDTO | null>(null)
const deepLocked = ref(false)
const deepPrice = ref(0)
const deepTeaser = ref('')
const deepSections = ref(0)
const shareToken = ref('')
const shareQuizId = ref(0)
const decoding = ref(true)
const step = ref(0)
const avatarBroken = ref(false)
const reportError = ref(false)

/** 从记录或 Hero 文案中解析人格类型（MBTI 优先） */
const personaType = computed(() => {
  const t = (record.value?.typeResult?.type || '').toUpperCase()
  if (t) return t
  const hero = report.value?.content?.find((b) => b.type === 'hero')
  const m = String(hero?.label || '').toUpperCase().match(/[EI][NS][TF][JP]/)
  return m ? m[0] : ''
})
const themeColor = computed(() => themeFor(personaType.value))
const personaAvatar = computed(() => {
  if (avatarBroken.value) return ''
  const hero = report.value?.content?.find((b) => b.type === 'hero')
  return avatarFor(personaType.value, hero?.label)
})
const personaCelebs = computed(() => TYPE_CELEBS[personaType.value] || [])
const personaTraits = computed(() => TYPE_TRAITS[personaType.value] || null)
const isMbti = computed(() => MBTI16.includes(personaType.value))

/** 分节号补零 */
function pad2(n: number): string {
  return String(n).padStart(2, '0')
}
/** 页面级附加区块的分节号（接在正文块之后连续编号） */
const apNo = computed(() => {
  let n = contentSectionCount.value
  const o: { traits?: string; celeb?: string; compare?: string } = {}
  if (personaTraits.value && !isMbti.value) o.traits = pad2(++n)
  if (personaCelebs.value.length) o.celeb = pad2(++n)
  if (colorType.value) o.compare = pad2(++n)
  return o
})
/** 报告章节（正文块 + 附加区块）统一序列，驱动导览卡 + 吸顶 TOC + 跳转 */
const reportSections = computed(() => {
  const secs: { label: string; anchor: string }[] = []
  const content = (report.value?.content || []) as any[]
  content.forEach((b: any, i: number) => {
    if (['hero', 'quote', 'tagline'].includes(b.type)) return
    const label = b.title || b.label
    if (!label) return
    secs.push({ label: String(label).split(' · ')[0].replace(/^\d+\s*/, ''), anchor: 'blk-' + i })
  })
  if (apNo.value.traits) secs.push({ label: '优势 & 短板', anchor: 'sec-traits' })
  if (apNo.value.celeb) secs.push({ label: '同类型的人', anchor: 'sec-celeb' })
  if (apNo.value.compare) secs.push({ label: '和 TA 比一比', anchor: 'sec-compare' })
  return secs
})
function scrollToAnchor(anchor: string) {
  // #ifdef H5
  uni.createSelectorQuery()
    .select('#' + anchor)
    .boundingClientRect((rect: any) => {
      if (rect) {
        const top = (window.pageYOffset || 0) + rect.top - 70
        window.scrollTo({ top, behavior: 'smooth' })
      }
    })
    .exec()
  // #endif
  // #ifndef H5
  uni.pageScrollTo({ selector: '#' + anchor, offsetTop: -70, duration: 300 })
  // #endif
}
/** 稀有度目标值（确定性伪统计） */
const rareTarget = computed(() => {
  const t = personaType.value
  if (!t) return 0
  return MBTI16.includes(t) ? 60 + (hashInt(t) % 39) : 50 + (hashInt(t) % 45)
})
/** 稀有度徽章（抽卡感）：按稀有百分位映射等级 */
const rarityBadge = computed(() => {
  const v = rareTarget.value
  if (!v) return null
  if (v >= 85) return { tier: 'SSR · 隐藏款', tierKey: 'ssr', beat: v }
  if (v >= 70) return { tier: 'SR · 稀有', tierKey: 'sr', beat: v }
  return { tier: 'R · 常见', tierKey: 'r', beat: v }
})

/** 执行摘要数值项是否为纯数字（决定是否用 count-up 动效） */
function isNum(v: string): boolean {
  return /^\d+$/.test(String(v))
}

/** 「下一步」推荐：用户还没测过的热门测试（差集按 hot 取一） */
const allQuizzes = ref<any[]>([])
const doneQuizIds = ref<number[]>([])
const nextQuiz = computed(() => {
  const list = allQuizzes.value.filter((q) => q.questionMode !== 2 && !doneQuizIds.value.includes(q.id))
  return list.sort((a, b) => (b.hot || 0) - (a.hot || 0))[0] || null
})
async function loadRecommend() {
  try {
    const [ql, hist]: any = await Promise.all([quizApi.list({ pageSize: 50 }), answerApi.history(1, 50)])
    allQuizzes.value = ql.list || []
    doneQuizIds.value = (hist.list || hist || []).map((r: any) => r.quizId)
  } catch (e) {
    /* 忽略：推荐为可选增强 */
  }
}
function goNextQuiz() {
  if (nextQuiz.value) uni.redirectTo({ url: `/pages/quiz/index?id=${nextQuiz.value.id}` })
  else uni.switchTab({ url: '/pages/home/index' })
}

/** 系列升级：当前测试是 quick 档时，找同系列的 full 档做转化引导 */
const currentQuiz = computed(() => allQuizzes.value.find((q) => q.id === record.value?.quizId) || null)
const fullPeer = computed(() => {
  const s = currentQuiz.value?.series
  if (!s || s.tier !== 'quick') return null
  return allQuizzes.value.find((q) => q.series?.key === s.key && q.series?.tier === 'full') || null
})
function goFullPeer() {
  if (fullPeer.value) uni.navigateTo({ url: `/pages/quiz-detail/index?id=${fullPeer.value.id}` })
}
function goSynthesis() {
  uni.navigateTo({ url: '/pages/synthesis/index' })
}

/** 滚动揭示（H5）：进入视口加 .in（特效逻辑抽至 useReportFx） */
watch(() => report.value, setupReveal)

const reportDate = computed(() => {
  const ts = record.value?.submittedAt
  const d = ts ? new Date(ts) : new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}.${mm}.${dd}`
})

/** 报告编号（确定性派生） */
const reportNo = computed(() => {
  const d = reportDate.value.replace(/\./g, '')
  return `MB-${d}-${String(recordId.value).padStart(4, '0')}`
})

/** 执行摘要指标（自适应可得项） */
const summaryStats = computed(() => {
  const scores = record.value?.dimensionScores || {}
  const keys = Object.keys(scores)
  const out: { label: string; value: string }[] = []
  if (keys.length) {
    out.push({ label: '测评维度', value: String(keys.length) })
    const top = keys.map((k) => [k, scores[k].pct] as [string, number]).sort((a, b) => b[1] - a[1])[0]
    if (top) out.push({ label: '最强维度', value: dimName(top[0]) })
  }
  if (personaType.value) out.push({ label: '类型', value: personaType.value })
  const ansCount = (record.value as any)?.answers ? Object.keys((record.value as any).answers).length : 0
  if (ansCount) out.push({ label: '作答题数', value: String(ansCount) })
  return out.slice(0, 4)
})

const contentSectionCount = computed(
  () => (report.value?.content || []).filter((b) => b.type !== 'hero').length
)

/** 性格色彩「比一比」：确定性契合公式 + 手写文案（10 组） */
const COLOR_OPTS = [
  { k: 'red', name: '红色' },
  { k: 'yellow', name: '黄色' },
  { k: 'blue', name: '蓝色' },
  { k: 'green', name: '绿色' }
]
const colorType = computed(() => {
  const t = record.value?.typeResult?.type || ''
  return ['red', 'yellow', 'blue', 'green'].includes(t) ? t : ''
})
const compareTarget = ref('')
const COMPARE_PAIRS: Record<string, { score: number; advice: string }> = {
  'red-red': { score: 80, advice: '两团火，热闹非凡；但都爱当主角，记得轮流站 C 位。' },
  'yellow-yellow': { score: 78, advice: '两个掌控者，效率拉满，也易争主导——先说好谁拍板。' },
  'blue-blue': { score: 82, advice: '一对细节控，默契十足；小心一起陷入"分析瘫痪"。' },
  'green-green': { score: 85, advice: '最舒服的组合，温和包容；但都太让步，大事得有人先表态。' },
  'red-yellow': { score: 84, advice: '活力+魄力，天生行动派；注意别都只顾冲、没人收尾。' },
  'blue-red': { score: 70, advice: '理性遇上感性，互补但频道不同——红色多点耐心，蓝色多点温度。' },
  'green-red': { score: 86, advice: '红色带动、绿色托底，相处轻松治愈，是很舒服的搭配。' },
  'blue-yellow': { score: 88, advice: '目标+严谨，执行力天花板；黄色别催太急，蓝色别抠太细。' },
  'green-yellow': { score: 80, advice: '一个推、一个稳，绿色能接住黄色的猛，配合默契。' },
  'blue-green': { score: 83, advice: '都偏内敛沉稳，安静可靠；偶尔需要有人主动打破沉默。' }
}
const compareResult = computed(() => {
  if (!colorType.value || !compareTarget.value) return null
  const key = [colorType.value, compareTarget.value].sort().join('-')
  return COMPARE_PAIRS[key] || null
})

function hashInt(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}
function onAvatarError() {
  avatarBroken.value = true
}
function skipDecode() {
  decoding.value = false
}
/** 报告加载失败后重试 */
async function reloadReport() {
  try {
    const res = await reportApi.get(recordId.value)
    report.value = res
    reportError.value = false
  } catch (e) {
    reportError.value = true
  }
}

/** 复制一句话人设去晒 */
function copyTagline(text: string) {
  uni.setClipboardData({
    data: text,
    success: () => uni.showToast({ title: '已复制，去粘贴到朋友圈～', icon: 'none' })
  })
}

/** 头像彩蛋：短时间内连点触发 */
let avatarTapCount = 0
let avatarTapTimer: any = null
const eggFired = ref(false)
function onAvatarTap() {
  avatarTapCount++
  if (avatarTapTimer) clearTimeout(avatarTapTimer)
  avatarTapTimer = setTimeout(() => (avatarTapCount = 0), 1500)
  if (avatarTapCount >= 5 && !eggFired.value) {
    eggFired.value = true
    avatarTapCount = 0
    uni.showToast({ title: '🎉 你发现了隐藏彩蛋：其实第一眼，我就觉得你不一般', icon: 'none', duration: 2600 })
  }
}

const DIM_NAMES: Record<string, string> = {
  openness: '开放性',
  conscientiousness: '尽责性',
  extraversion: '外向性',
  agreeableness: '宜人性',
  neuroticism: '神经质',
  E: '外向(E)',
  I: '内向(I)',
  S: '实感(S)',
  N: '直觉(N)',
  T: '思考(T)',
  F: '情感(F)',
  J: '判断(J)',
  P: '感知(P)',
  psych_age: '心理年龄',
  secure: '安全型',
  anxious: '焦虑型',
  avoidant: '回避型',
  fearful: '恐惧型',
  red: '红色',
  yellow: '黄色',
  blue: '蓝色',
  green: '绿色',
  analytical: '分析型',
  intuitive: '直觉型',
  decisive: '果断型',
  collaborative: '协商型'
}

function dimName(code: string) {
  return DIM_NAMES[code] || code
}

onLoad(async (options) => {
  recordId.value = Number(options?.recordId || 0)

  // 人格解码动画节奏
  setTimeout(() => (step.value = 1), 300)
  setTimeout(() => (step.value = 2), 900)
  setTimeout(() => (step.value = 3), 1500)
  setTimeout(() => {
    decoding.value = false
    fireConfetti()
  }, 2200)

  // 记录详情（类型/维度，供形象/主色/名人堂/排名）
  try {
    record.value = await answerApi.detail(recordId.value)
  } catch (e) {
    /* 忽略：降级为从 Hero 文案解析类型 */
  }

  try {
    const res = await reportApi.get(recordId.value)
    report.value = res
    reportError.value = false
  } catch (e) {
    if (!report.value) reportError.value = true
  }

  // 检查深度报告状态（P1）：仅对定价测试(priceFen>0)显示付费墙
  try {
    const deep = await reportApi.deep(recordId.value)
    deepPrice.value = deep.priceFen || 0
    deepTeaser.value = deep.teaser || ''
    deepSections.value = deep.deepSections || 0
    deepLocked.value = !!deep.locked && deepPrice.value > 0
  } catch (e) {
    deepLocked.value = false
  }

  // 预取邀请 token + quizId（供分享/邀请/海报使用，静默失败不影响主流程）
  try {
    const { shareToken: token, quizId } = await relationApi.invite(recordId.value)
    shareToken.value = token
    shareQuizId.value = quizId
  } catch (e) {
    /* 未登录或异常：分享降级为无 token 链接 */
  }

  // 「下一步」推荐（可选增强，静默）
  loadRecommend()
})

/** 解锁深度报告（P1：创建订单 -> 模拟支付 -> 刷新） */
async function unlockDeep() {
  uni.showLoading({ title: '正在创建订单…' })
  try {
    const order = await paymentApi.create(recordId.value)
    const pay = await paymentApi.mockPay(order.orderNo)
    if (pay.paid) {
      uni.showToast({ title: '解锁成功！', icon: 'success' })
      fireConfetti()
      deepLocked.value = false
      // 重新加载报告（显示深度内容）
      const res = await reportApi.get(recordId.value)
      report.value = res
      // 重新获取深度报告
      const deep = await reportApi.deep(recordId.value)
      if (!deep.locked) report.value = deep.report
    }
  } catch (e) {
    uni.showToast({ title: '解锁失败，请重试', icon: 'none' })
  } finally {
    uni.hideLoading()
  }
}

async function inviteFriend() {
  try {
    // 若 onLoad 预取失败，这里再补一次
    if (!shareToken.value || !shareQuizId.value) {
      const { shareToken: token, quizId } = await relationApi.invite(recordId.value)
      shareToken.value = token
      shareQuizId.value = quizId
    }
    const url = buildInviteUrl(shareQuizId.value, shareToken.value)
    const label = heroLabel()
    const hook = shareHookText()
    const phrase = taglineText()
    await webShare({
      title: hook || (phrase ? `「${phrase}」— 我是${label}` : `我是${label}，来测测你和我多合拍！`),
      text: '一起测契合度，看看我们是不是灵魂搭子～',
      url
    })
  } catch (e) {
    uni.showToast({ title: '邀请生成失败，请重试', icon: 'none' })
  }
}

/** 取一句话人设（用于分享文案预填） */
function taglineText(): string {
  const tl = report.value?.content?.find((b) => b.type === 'tagline')
  return (tl?.text as string) || ''
}

/** 取结果类型标签（用于分享文案/海报） */
function heroLabel(): string {
  const hero = report.value?.content?.find((b) => b.type === 'hero')
  return (hero?.label as string) || '神秘人格'
}

/** 从报告中提取维度（海报用） */
function posterDims() {
  const radar = report.value?.content?.find((b) => b.type === 'radar')
  if (radar?.dimensions && radar?.values) {
    return (radar.dimensions as string[]).map((d) => ({ name: dimName(d), value: Number(radar.values?.[d] ?? 50) }))
  }
  const bar = report.value?.content?.find((b) => b.type === 'bar')
  if (bar?.items) {
    return (bar.items as any[]).map((it) => ({ name: String(it.label), value: Number(it.value) }))
  }
  return []
}

/** 名片特质标签（取维度 Top3，清洗括号） */
function posterTraits(): string[] {
  const dims = posterDims()
  return [...dims]
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map((d) => d.name.replace(/\(.*\)/, '').trim())
}

/** 成就徽章（海报用，仅趣味类报告含该块）：取「成就徽章 🏅」chips 前 3 个 */
function posterBadges(): string[] {
  const chip = report.value?.content?.find((b) => b.type === 'chips' && String(b.title || '').includes('成就徽章')) as any
  return Array.isArray(chip?.items) ? (chip.items as string[]).slice(0, 3) : []
}

/** 分享金句（后端 share 块的 card）：用于分享标题；无则空 */
function shareHookText(): string {
  const sh = report.value?.content?.find((b) => b.type === 'share') as any
  return (sh?.card as string) || ''
}

/** 是否两级报告（big5_120）：含 domain_facets 块 */
function isTwoLevelReport(): boolean {
  return !!report.value?.content?.some((b) => b.type === 'domain_facets')
}
/** 两级报告是否带常模（facet 有 T 分） */
function reportHasNorm(): boolean {
  const df = report.value?.content?.find((b) => b.type === 'domain_facets') as any
  return Number(df?.t) > 0
}
/** 五维雷达（big5_120 海报用）：取 radar 块的 domain 值 */
function posterRadar(): { name: string; value: number }[] {
  const radar = report.value?.content?.find((b) => b.type === 'radar') as any
  if (!radar?.dimensions) return []
  return (radar.dimensions as string[]).map((d) => ({ name: dimName(d), value: Number(radar.values?.[d] ?? 50) }))
}
/** facet 亮点（big5_120 海报用）：全体 facet 里 pct 最高与最低各一 */
function posterHighlight(): string {
  const dfs = (report.value?.content || []).filter((b) => b.type === 'domain_facets') as any[]
  const facets: { name: string; pct: number }[] = []
  for (const df of dfs) for (const f of df.facets || []) facets.push({ name: f.name, pct: Number(f.pct) })
  if (facets.length < 2) return ''
  const sorted = [...facets].sort((a, b) => b.pct - a.pct)
  const hi = sorted[0]
  const lo = sorted[sorted.length - 1]
  return `最突出：${hi.name} ${hi.pct}% · 最低：${lo.name} ${lo.pct}%`
}

/** 生成分享海报（H5 canvas） */
async function generatePoster() {
  uni.showLoading({ title: '生成名片中…' })
  try {
    const hero = report.value?.content?.find((b) => b.type === 'hero')
    // 二维码：优先邀请链接，否则站点首页
    let qrUrl = ''
    // #ifdef H5
    if (shareToken.value && shareQuizId.value) qrUrl = buildInviteUrl(shareQuizId.value, shareToken.value)
    else qrUrl = window.location.origin + window.location.pathname
    // #endif
    const twoLevel = isTwoLevelReport()
    const dataUrl = await drawPoster({
      typeLabel: heroLabel(),
      subtitle: (hero?.subtitle as string) || '我的专属人格画像',
      catchphrase: taglineText(),
      rarity: twoLevel ? '' : rarityBadge.value?.tier || '',
      nickname: useUserStore().user?.nickname || '',
      traits: twoLevel ? [] : posterTraits(),
      dims: twoLevel ? [] : posterDims(),
      radar: twoLevel ? posterRadar() : undefined,
      badge: twoLevel ? (reportHasNorm() ? '完整版 · 人群百分位' : '完整版') : undefined,
      highlight: twoLevel ? posterHighlight() : undefined,
      badges: twoLevel ? [] : posterBadges(),
      avatar: personaAvatar.value,
      qrUrl,
      cta: '扫码测测你是谁 →'
    })
    uni.hideLoading()
    openPoster(dataUrl)
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '名片生成失败，可直接分享链接', icon: 'none' })
  }
}

// 分享到群/好友（小程序）：携带 token + 正确 quizId
onShareAppMessage(() => {
  const hook = shareHookText()
  const tier = rarityBadge.value?.tier
  const title = hook || (tier ? `我是${heroLabel()}（稀有度${tier}），你是哪一款？👀` : `我是${heroLabel()}，来测测你和我多合拍？`)
  return {
    title,
    path: `/pages/quiz/index?id=${shareQuizId.value}&token=${shareToken.value}`
  }
})

// 分享到朋友圈（小程序）
onShareTimeline(() => ({
  title: shareHookText() || '这个测试也太准了！来测测你的隐藏人格',
  query: `id=${shareQuizId.value}&token=${shareToken.value}`
}))
</script>

<style lang="scss" scoped>
.result-page { padding: $pad-page $pad-page calc(180rpx + env(safe-area-inset-bottom)); }

.block-wrap { margin-bottom: 24rpx; }

/* 报告导览（开篇目录） */
.report-guide {
  margin: 4rpx 0 24rpx;
  padding: 28rpx 30rpx;
  border-radius: $r-lg;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
}
.rg-title { font-size: 26rpx; color: $text-2; margin-bottom: 18rpx; display: flex; align-items: center; gap: 14rpx; }
.rg-chips { display: flex; flex-wrap: wrap; gap: 14rpx; }
.rg-chip {
  display: inline-flex; align-items: center;
  font-size: 24rpx; color: $text-2;
  padding: 10rpx 22rpx; border-radius: 12rpx;
  background: rgba(255, 255, 255, 0.04);
  border: 1rpx solid rgba(255, 255, 255, 0.10);
}
.rg-chip:active { border-color: rgba(217, 179, 130, 0.5); color: $gold; }
.rg-no { font-family: 'JetBrains Mono', ui-monospace, Menlo, monospace; font-size: 20rpx; color: $gold; margin-right: 10rpx; }

/* 章节速览锚点条（吸顶） */
.toc-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  margin: 0 0 20rpx;
  white-space: nowrap;
  background: rgba(8, 9, 10, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1rpx solid rgba(255, 255, 255, 0.06);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}
.toc-inner { display: inline-flex; gap: 14rpx; padding: 16rpx 8rpx; }
.toc-chip {
  flex-shrink: 0;
  font-size: 24rpx;
  color: $text-2;
  padding: 10rpx 24rpx;
  border-radius: 999rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.12);
  transition: transform 0.2s $ease-out-quart, color 0.2s $ease-out-quart, border-color 0.2s $ease-out-quart;
}
.toc-chip:active { transform: scale(0.95); color: $gold; border-color: rgba(217, 179, 130, 0.5); }

/* 报告块壳与各块样式已迁至全局(App.vue) 与 components/report-blocks/* */

/* 比一比 */
.compare-zone { margin-top: 24rpx; }
.compare-picker { display: flex; gap: 16rpx; margin-bottom: 20rpx; }
.compare-chip {
  flex: 1; text-align: center; padding: 16rpx 0; border-radius: 14rpx;
  font-size: 26rpx; color: $text-2; background: rgba(255,255,255,0.04);
  border: 1rpx solid rgba(255,255,255,0.10); transition: all 0.24s ease;
}
.compare-chip.on { color: #7170FF; border-color: rgba(113,112,255,0.6); background: rgba(113,112,255,0.14); }
.compare-result { text-align: center; padding-top: 8rpx; }
.compare-score { font-size: 30rpx; color: $text; }
.cs-num { font-size: 56rpx; font-weight: 800; color: $gold; }
.cs-pct { font-size: 28rpx; color: $gold; }
.compare-advice { display: block; margin-top: 12rpx; font-size: 26rpx; color: $text-2; line-height: 1.7; }
.compare-hint { display: block; text-align: center; font-size: 24rpx; color: $text-3; }

/* 吸底操作栏（van-goods-action 套路：左图标 + 右主 CTA） */
.result-actionbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 16rpx 28rpx;
  padding-bottom: calc(16rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  background: rgba(10, 10, 14, 0.86);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-top: 1rpx solid rgba(255, 255, 255, 0.08);
}
.rab-icons { display: flex; gap: 28rpx; }
.rab-icon { display: flex; flex-direction: column; align-items: center; gap: 4rpx; transition: transform 0.2s $ease-out-quart; }
.rab-icon:active { transform: scale(0.92); }
.rab-icon-t { font-size: 19rpx; color: $text-3; }
.rab-primary { flex: 1; height: 84rpx; line-height: 84rpx; border-radius: 999rpx; font-size: 29rpx; font-weight: 600; border: none; transition: transform 0.2s $ease-out-quart; }
.rab-primary::after { border: none; }
.rab-primary:active { transform: scale(0.98); }
.rab-share { background: linear-gradient(100deg, $violet, $violet-2); color: #fff; }
.rab-unlock { background: linear-gradient(100deg, #D9B382, #c79a63); color: #2a2210; }
/* #ifdef H5 */
/* 平板：吸底栏对齐 500 画布 */
@media screen and (min-width: 501px) and (max-width: 1023px) {
  .result-actionbar { max-width: 500px; left: 50%; right: auto; transform: translateX(-50%); }
}
/* 桌面：吸底栏对齐右侧内容区（让出左侧栏） */
@media screen and (min-width: 1024px) {
  .result-actionbar { left: 272px; right: 40px; max-width: none; transform: none; }
  .result-actionbar .rab-primary { flex: none; min-width: 260px; max-width: 420px; margin-left: auto; }
  /* 窄内容列里横向 TOC 意义不大，桌面隐藏，保留顶部报告导览目录卡 */
  .toc-bar { display: none; }
}
/* #endif */

/* 下一步闭环 */
.next-zone { margin-top: 40rpx; }
.next-title { display: flex; align-items: center; font-size: 30rpx; font-weight: 700; color: $text; margin-bottom: 22rpx; }
.next-grid { display: flex; flex-direction: column; gap: 20rpx; }
.next-card {
  @include glass(0.05);
  border-radius: 20rpx;
  padding: 28rpx 30rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  transition: transform 0.28s $ease-out-quart, border-color 0.28s $ease-out-quart;
}
.next-card:active { transform: scale(0.98); }
.next-card-primary {
  border-color: rgba(113, 112, 255, 0.5);
  background: linear-gradient(135deg, rgba(113,112,255,0.16), rgba(217,179,130,0.08));
}
.nc-emoji { font-size: 40rpx; }
.nc-name { display: block; margin-top: 8rpx; font-size: 30rpx; font-weight: 700; color: $text; }
.nc-desc { display: block; margin-top: 6rpx; font-size: 24rpx; color: $text-3; }

/* 系列升级引导卡 */
.upsell-card {
  position: relative;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  border: 1rpx solid rgba(217, 179, 130, 0.45);
  background: linear-gradient(135deg, rgba(217, 179, 130, 0.14), rgba(113, 112, 255, 0.1));
  transition: transform 0.28s $ease-out-quart;
}
.upsell-card:active { transform: scale(0.98); }
.upsell-badge {
  display: inline-block;
  font-size: 20rpx; font-weight: 700; color: #F0D9B5;
  padding: 4rpx 14rpx; border-radius: 8rpx;
  background: rgba(217, 179, 130, 0.18); border: 1rpx solid rgba(217, 179, 130, 0.4);
}
.upsell-title { display: block; margin-top: 14rpx; font-size: 32rpx; font-weight: 700; color: $text; }
.upsell-desc { display: block; margin-top: 8rpx; font-size: 25rpx; line-height: 1.6; color: $text-2; }
.upsell-btn {
  display: inline-block; margin-top: 20rpx;
  font-size: 26rpx; font-weight: 600; color: #fff;
  padding: 14rpx 32rpx; border-radius: 999rpx;
  background: linear-gradient(100deg, $violet, $violet-2);
  box-shadow: 0 8rpx 28rpx rgba(113, 112, 255, 0.36);
}

/* 深度报告付费墙 */
.paywall {
  position: relative;
  margin-top: 30rpx;
  @include glass(0.05);
  border-radius: $radius;
  padding: 40rpx 36rpx 32rpx;
  border: 1rpx solid rgba(217, 179, 130, 0.35);
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.45);
  overflow: hidden;
}
.pw-eyebrow { color: $gold; margin-bottom: 12rpx; }
.pw-title { font-family: $font-serif; font-size: 44rpx; font-weight: 800; color: $text; letter-spacing: -0.01em; }
.pw-list { margin: 24rpx 0 8rpx; }
.pw-item { display: flex; align-items: center; font-size: 26rpx; color: $text-2; line-height: 2.1; }
.pw-star { color: $gold; margin-right: 14rpx; font-size: 24rpx; }
.pw-teaser {
  position: relative;
  margin: 20rpx 0 28rpx;
  border-radius: 20rpx;
  overflow: hidden;
  max-height: 200rpx;
  padding: 28rpx 30rpx 40rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
}
.pw-teaser-text { font-size: 27rpx; line-height: 1.8; color: $text-2; }
.pw-fade {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 120rpx;
  background: linear-gradient(180deg, rgba(20,20,28,0), rgba(20,20,28,0.92));
}
.pw-lock {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  height: 72rpx;
  font-size: 24rpx;
  color: $text-2;
}
.pw-sub { font-size: 24rpx; color: $text-3; margin-top: 8rpx; }
.btn-unlock {
  width: 100%;
  background: linear-gradient(100deg, $gold-2, $gold);
  color: #2a2210;
  border-radius: 999rpx;
  font-size: 32rpx;
  font-weight: 800;
  height: 92rpx;
  line-height: 92rpx;
  border: none;
  box-shadow: 0 12rpx 40rpx rgba(217, 179, 130, 0.4);
  transition: transform 0.2s $ease-out-quart;
}
.btn-unlock::after { border: none; }
.btn-unlock:active { transform: scale(0.98); }
.pw-note { text-align: center; font-size: 22rpx; color: $text-3; margin-top: 16rpx; }

.disclaimer {
  margin-top: 40rpx;
  font-size: 22rpx;
  color: $text-3;
  text-align: center;
  line-height: 1.6;
}

/* 加载中 */
.result-loading {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.loading-spinner {
  width: 60rpx;
  height: 60rpx;
  border: 6rpx solid #eee;
  border-top-color: #6C5CE7;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
.loading-text { margin-top: 20rpx; color: #999; font-size: 26rpx; }

/* 解码动画 */
.decode-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: radial-gradient(600rpx 600rpx at 50% 40%, rgba(139,123,245,0.20), transparent 70%), #0B0B0F;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.decode-ring {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(139,123,245,0.25);
  border-top-color: #8B7BF5;
  box-shadow: 0 0 40rpx rgba(139,123,245,0.5);
  animation: spin 0.9s linear infinite;
}
.decode-title { margin-top: 40rpx; font-family: $font-serif; font-size: 40rpx; color: $text; letter-spacing: 0.05em; }
.decode-steps { margin-top: 28rpx; display: flex; flex-direction: column; gap: 12rpx; }
.decode-steps .ds { font-size: 24rpx; color: $text-3; transition: color 0.3s; }
.decode-steps .ds.on { color: $gold; }
.decode-tip { margin-top: 48rpx; font-size: 22rpx; color: $text-3; }

/* 优势/劣势对比 */
.vs-row { display: flex; align-items: stretch; }
.vs-col { flex: 1; display: flex; flex-direction: column; gap: 12rpx; }
.vs-divider { width: 1rpx; background: rgba(255,255,255,0.08); margin: 0 24rpx; }
.vs-h { font-size: 24rpx; font-weight: 700; }
.vs-pro { color: #55C08A; }
.vs-con { color: #E8896B; }
.vs-item { font-size: 26rpx; color: $text-2; }

/* 名人堂 */
.celeb-row { display: flex; flex-wrap: wrap; gap: 16rpx; }
.celeb-chip {
  font-size: 24rpx;
  color: $text;
  background: rgba(255,255,255,0.06);
  border: 1rpx solid rgba(255,255,255,0.10);
  border-radius: 999rpx;
  padding: 12rpx 24rpx;
}

/* 报告抬头 Letterhead */
.letterhead { padding: 8rpx 6rpx 24rpx; }
.lh-top { display: flex; justify-content: space-between; align-items: center; }
.lh-brand { font-family: $font-serif; font-size: 26rpx; color: $gold; letter-spacing: 0.06em; }
.lh-title { font-size: 52rpx; margin-top: 16rpx; color: $text; }
.lh-meta { margin-top: 10rpx; display: flex; align-items: center; gap: 12rpx; }
.lh-meta-item { font-size: 22rpx; color: $text-3; }
.lh-dot { color: $text-4; font-size: 22rpx; }
.lh-divider { margin: 24rpx 0; }
.summary-row { display: flex; gap: 16rpx; }
.summary-item {
  flex: 1;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 14rpx;
  padding: 20rpx;
  text-align: center;
}
.summary-val { display: block; font-family: $font-serif; font-size: 40rpx; color: $text; }
.summary-label { display: block; font-size: 20rpx; color: $text-3; margin-top: 8rpx; letter-spacing: 0.05em; }

/* 报告页脚 */
.report-footer { margin-top: 40rpx; text-align: center; }
.rf-line { display: block; font-size: 22rpx; color: $text-3; margin-top: 14rpx; }
.rf-dim { color: $text-4; }
</style>