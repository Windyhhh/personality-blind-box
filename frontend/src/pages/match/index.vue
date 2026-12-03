<template>
  <view class="match-page" v-if="match">
    <!-- 契合度大分 -->
    <view class="score-hero scale-in">
      <view class="orb float" :style="{ width: '240rpx', height: '240rpx', top: '-70rpx', right: '-50rpx', background: 'rgba(139,123,245,0.40)' }"></view>
      <view class="orb float-2" :style="{ width: '170rpx', height: '170rpx', bottom: '-50rpx', left: '-40rpx', background: 'rgba(217,179,130,0.22)' }"></view>
      <view class="hero-decor hd-1"></view>
      <view class="hero-decor hd-2"></view>
      <view class="mono-cap score-eyebrow">COMPATIBILITY</view>
      <view class="score-body">
        <gauge-chart :value="match.compatScore" label="契合度" :size="480" color="#D9B382" />
        <view class="score-grade">{{ matchGrade }}</view>
        <view class="score-msg">{{ match.detail.message || '你们的默契值得期待！' }}</view>
      </view>
    </view>

    <!-- 三维度（定性契合条） -->
    <view class="block-card scale-in" style="animation-delay: 90ms">
      <view class="block-title"><text class="title-dot"></text>关系三维度</view>
      <text class="dim3-lead">{{ dim3Lead }}</text>
      <view v-for="d in dims3View" :key="d.key" class="cbar-row">
        <app-icon class="cbar-ico" :name="d.icon" :size="30" :color="d.color" />
        <text class="cbar-name">{{ d.name }}</text>
        <view class="cbar-track"><view class="cbar-fill" :style="{ width: d.value + '%', background: d.grad }"></view></view>
        <text class="cbar-val">{{ d.value }}</text>
        <text class="cbar-verdict" :class="d.vClass">{{ d.verdict }}</text>
      </view>
    </view>

    <!-- 维度对比（逐维双条：你 vs 好友） -->
    <view class="block-card scale-in" style="animation-delay: 180ms">
      <view class="block-title"><text class="title-dot"></text>性格维度对比</view>
      <view class="cmp-legend">
        <text class="cmp-pill pill-you">你</text>
        <text class="cmp-pill pill-friend">好友</text>
      </view>
      <view v-for="row in cmpRows" :key="row.code" class="cmp-row">
        <text class="cmp-dim">{{ row.name }}</text>
        <view class="cmp-bars">
          <view class="cmp-line">
            <view class="cmp-fill fill-you" :style="{ width: row.you + '%' }"></view>
            <text class="cmp-num">{{ row.you }}</text>
          </view>
          <view class="cmp-line">
            <view class="cmp-fill fill-friend" :style="{ width: row.friend + '%' }"></view>
            <text class="cmp-num">{{ row.friend }}</text>
          </view>
        </view>
        <text class="cmp-gap" :class="row.gapClass">{{ row.gapText }}</text>
      </view>
    </view>

    <!-- 合盘叙事块（关系报告） -->
    <view
      v-for="(block, i) in synastryBlocks"
      :key="'sb' + i"
      class="block-card scale-in"
      :style="{ animationDelay: 240 + Math.min(i, 6) * 60 + 'ms' }"
    >
      <view v-if="block.type === 'chips'" class="synastry-chips">
        <view class="block-title"><text class="title-dot"></text>{{ block.title || '关键词' }}</view>
        <view class="chip-row">
          <text v-for="c in block.items" :key="c" class="chip-tag">{{ c }}</text>
        </view>
      </view>
      <view v-else>
        <view class="block-title" v-if="block.title"><text class="sec-no">{{ secNo(i) }}</text>{{ block.title }}</view>
        <text class="block-text">{{ block.content || '' }}</text>
      </view>
    </view>

    <!-- 二次裂变 -->
    <view class="action-bar">
      <button class="act-btn act-primary" @tap="inviteMore"><app-icon name="user-plus" :size="30" color="#fff" />也邀请我的朋友</button>
      <button class="act-btn act-ghost" @tap="goHome"><app-icon name="rocket" :size="30" color="#D0D6E0" />再测一个</button>
      <button class="act-btn act-ghost" @tap="savePoster"><app-icon name="image" :size="30" color="#D0D6E0" />保存合盘海报</button>
    </view>

    <view class="disclaimer">
      契合度基于双方测评结果计算，仅供趣味参考，不构成任何关系建议。
    </view>
  </view>

  <view v-else class="match-loading">
    <view class="loading-spinner"></view>
    <text class="loading-text">正在生成契合度报告…</text>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { relationApi } from '@/api'
import type { RelationMatchDTO } from '@/api/types'
import { buildInviteUrl, webShare, drawPoster, openPoster } from '@/utils/share'

const match = ref<RelationMatchDTO | null>(null)
const myRecordId = ref(0)
/** 预取的邀请参数（供微信原生转发携带，指向同款测试并回连合盘） */
const shareToken = ref('')
const shareQuizId = ref(0)

/** 合盘叙事块 */
const synastryBlocks = computed(() => match.value?.detail?.blocks || [])

/** 契合等级（总分派生，作记忆点/分享钩子） */
const matchGrade = computed(() => {
  const s = Number(match.value?.compatScore ?? 0)
  if (s >= 85) return '灵魂伴侣'
  if (s >= 70) return '默契拍档'
  if (s >= 55) return '渐入佳境'
  if (s >= 40) return '需要磨合'
  return '互补挑战'
})

/** 叙事块编号：仅对非 chips 的文本块连续编号（01/02…） */
function secNo(i: number): string {
  const blocks = synastryBlocks.value as any[]
  let n = 0
  for (let k = 0; k <= i && k < blocks.length; k++) {
    if (blocks[k] && blocks[k].type !== 'chips') n++
  }
  return String(n).padStart(2, '0')
}

const dims3 = [
  { key: 'romance', name: '恋爱契合', color: '#D9B382', color2: '#C6A15B', icon: 'heart' },
  { key: 'friendship', name: '友情契合', color: '#8B7BF5', color2: '#5E6AD2', icon: 'users' },
  { key: 'workplace', name: '职场契合', color: '#B79CF0', color2: '#8B7BF5', icon: 'target' }
]

/** 定性档：≥80 极佳 / 60–79 契合 / 40–59 一般 / <40 需磨合 */
function verdictOf(pct: number): { text: string; cls: string } {
  if (pct >= 80) return { text: '极佳', cls: 'v-hi' }
  if (pct >= 60) return { text: '契合', cls: 'v-mid' }
  if (pct >= 40) return { text: '一般', cls: 'v-low' }
  return { text: '需磨合', cls: 'v-min' }
}

/** 关系三维度视图数据 */
const dims3View = computed(() =>
  dims3.map((d) => {
    const value = Math.round(Number(match.value?.detail?.[d.key] ?? 0))
    const v = verdictOf(value)
    return {
      ...d,
      value,
      grad: `linear-gradient(90deg, ${d.color2}, ${d.color})`,
      verdict: v.text,
      vClass: v.cls
    }
  })
)
/** 顶部一句总结：最高的关系维度 */
const dim3Lead = computed(() => {
  const arr = [...dims3View.value].sort((a, b) => b.value - a.value)
  const top = arr[0]
  if (!top) return ''
  return top.value >= 60 ? `你们在「${top.name}」上最亮眼（${top.value}）` : `你们更适合慢慢磨合，其中「${top.name}」相对更稳（${top.value}）`
})

const DIM_NAMES: Record<string, string> = {
  openness: '开放性', conscientiousness: '尽责性', extraversion: '外向性',
  agreeableness: '宜人性', neuroticism: '神经质',
  E: '外向(E)', I: '内向(I)', S: '实感(S)', N: '直觉(N)',
  T: '思考(T)', F: '情感(F)', J: '判断(J)', P: '感知(P)', psych_age: '心理年龄'
}
function dimName(code: string) { return DIM_NAMES[code] || code }

const radarDims = ref<string[]>([])

/** 差值提示：≤10 很合拍 / ≤25 较接近 / >25 差异大 */
function gapOf(a: number, b: number): { text: string; cls: string } {
  const g = Math.abs(a - b)
  if (g <= 10) return { text: '很合拍', cls: 'g-close' }
  if (g <= 25) return { text: '较接近', cls: 'g-mid' }
  return { text: '差异大', cls: 'g-far' }
}
/** 逐维对比行：你(radarB/紫) vs 好友(radarA/金) */
const cmpRows = computed(() => {
  const d = match.value?.detail
  if (!d) return [] as any[]
  return radarDims.value.map((code) => {
    const you = Math.round(Number(d.radarB?.[code] ?? 50))
    const friend = Math.round(Number(d.radarA?.[code] ?? 50))
    const g = gapOf(you, friend)
    return { code, name: dimName(code), you, friend, gapText: g.text, gapClass: g.cls }
  })
})

onLoad(async (options) => {
  const matchId = Number(options?.matchId || 0)
  myRecordId.value = Number(options?.recordId || 0)
  try {
    const res = await relationApi.result(matchId)
    match.value = res
    const keys = Object.keys(res.detail?.radarA || res.detail?.radarB || {})
    radarDims.value = keys.slice(0, 8)
  } catch (e) {
    uni.showToast({ title: '契合度加载失败', icon: 'none' })
  }

  // 预取邀请参数：供微信右上角原生转发携带（失败则转发降级为通用邀请）
  if (myRecordId.value) {
    try {
      const inv = await relationApi.invite(myRecordId.value)
      shareToken.value = inv.shareToken
      shareQuizId.value = inv.quizId
    } catch (e) {
      /* 忽略：转发降级 */
    }
  }
})

// 微信端原生转发：优先携带邀请 token 拉好友合盘
onShareAppMessage(() => (
  shareToken.value
    ? { title: '快来测测我们的契合度！', path: `/pages/quiz/index?id=${shareQuizId.value}&token=${shareToken.value}` }
    : { title: '来测测你的隐藏人格', path: '/pages/home/index' }
))
onShareTimeline(() => (
  shareToken.value
    ? { title: '测测我们有多合拍', query: `id=${shareQuizId.value}&token=${shareToken.value}` }
    : { title: '心测 · 发现另一个你' }
))

/** 二次裂变：用我自己的记录再生成邀请，分享给我的朋友 */
async function inviteMore() {
  if (!myRecordId.value) {
    uni.showToast({ title: '缺少测评记录', icon: 'none' })
    return
  }
  try {
    const { shareToken, quizId } = await relationApi.invite(myRecordId.value)
    const url = buildInviteUrl(quizId, shareToken)
    await webShare({
      title: '快来测测我们的契合度！',
      text: '看看你和我是不是灵魂搭子～',
      url
    })
  } catch (e) {
    uni.showToast({ title: '邀请生成失败，请重试', icon: 'none' })
  }
}

function goHome() {
  uni.reLaunch({ url: '/pages/home/index' })
}

/** 保存合盘海报 */
async function savePoster() {
  const d = match.value
  if (!d) return
  const overview = synastryBlocks.value.find((b: any) => b.title === '关系总览')
  const chips = synastryBlocks.value.find((b: any) => b.type === 'chips')
  uni.showLoading({ title: '生成海报…' })
  try {
    const dataUrl = await drawPoster({
      typeLabel: `契合度 ${d.compatScore}%`,
      subtitle: d.detail.message || '',
      catchphrase: overview?.content || '',
      traits: (chips?.items || []).slice(0, 3),
      dims: [
        { name: '恋爱', value: Number(d.detail.romance || 0) },
        { name: '友情', value: Number(d.detail.friendship || 0) },
        { name: '职场', value: Number(d.detail.workplace || 0) }
      ],
      cta: '扫码测测你俩的契合度 →'
    })
    uni.hideLoading()
    openPoster(dataUrl)
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '生成失败，请重试', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.match-page { padding: $pad-page $pad-page 60rpx; }

.score-hero {
  position: relative;
  background: radial-gradient(600rpx 400rpx at 30% 0%, rgba(139, 123, 245, 0.4), transparent 60%),
    radial-gradient(500rpx 400rpx at 100% 100%, rgba(217, 179, 130, 0.22), transparent 55%),
    rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: $radius;
  padding: 70rpx 40rpx;
  text-align: center;
  color: $text;
  overflow: hidden;
  margin-bottom: 24rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.5);
}
.hero-decor { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.06); filter: blur(10rpx); }
.hd-1 { width: 160rpx; height: 160rpx; top: -40rpx; right: -30rpx; }
.hd-2 { width: 80rpx; height: 80rpx; bottom: 20rpx; left: 40rpx; }
.score-eyebrow { position: relative; z-index: 1; margin-bottom: 12rpx; }
.score-body { position: relative; z-index: 1; }
.score-grade {
  position: relative; z-index: 1;
  display: inline-block;
  margin-top: 14rpx;
  padding: 8rpx 28rpx;
  border-radius: 999rpx;
  font-size: 27rpx;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #1a1420;
  background: linear-gradient(100deg, #F0D9B5, #D9B382 45%, #8B7BF5);
  box-shadow: 0 8rpx 24rpx rgba(217, 179, 130, 0.3);
}
.score-msg { position: relative; z-index: 1; margin-top: 14rpx; font-size: 26rpx; color: $text-2; }

.block-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: $r-lg;
  padding: 32rpx;
  margin-bottom: 24rpx;
}
.block-title { font-size: 30rpx; font-weight: 700; color: $text; margin-bottom: 24rpx; display: flex; align-items: center; }
.title-dot { width: 12rpx; height: 28rpx; background: $gold; border-radius: 6rpx; margin-right: 16rpx; }
.block-text { font-size: 27rpx; color: $text-2; line-height: 1.85; white-space: pre-wrap; }

.chip-row { display: flex; flex-wrap: wrap; gap: 16rpx; }
.chip-tag { padding: 12rpx 26rpx; border-radius: 999rpx; font-size: 25rpx; color: $violet; border: 1rpx solid rgba(113,112,255,0.4); }

/* 关系三维度：定性契合条 */
.dim3-lead { display: block; font-size: 24rpx; color: $text-3; margin: -8rpx 0 22rpx; line-height: 1.6; }
.cbar-row { display: flex; align-items: center; gap: 14rpx; margin-bottom: 22rpx; }
.cbar-ico { flex: none; }
.cbar-name { flex: none; width: 132rpx; font-size: 25rpx; color: $text-1; }
.cbar-track { flex: 1; height: 16rpx; background: rgba(255, 255, 255, 0.08); border-radius: 8rpx; overflow: hidden; }
.cbar-fill { height: 100%; border-radius: 8rpx; transition: width 0.6s $ease-out-quart; }
.cbar-val { flex: none; width: 54rpx; text-align: right; font-size: 28rpx; font-weight: 700; color: $text-1; font-family: 'JetBrains Mono', ui-monospace, monospace; }
.cbar-verdict { flex: none; width: 96rpx; text-align: right; font-size: 22rpx; font-weight: 600; }
.v-hi { color: $gold; }
.v-mid { color: $violet-lite; }
.v-low { color: $text-3; }
.v-min { color: $text-4; }

/* 性格维度对比：逐维双条 */
.cmp-legend { display: flex; gap: 16rpx; margin-bottom: 22rpx; }
.cmp-pill { font-size: 22rpx; font-weight: 700; padding: 4rpx 18rpx; border-radius: 999rpx; }
.pill-you { color: #fff; background: rgba(113, 112, 255, 0.85); }
.pill-friend { color: #1a1420; background: rgba(217, 179, 130, 0.9); }
.cmp-row { display: flex; align-items: center; gap: 14rpx; margin-bottom: 20rpx; }
.cmp-dim { flex: none; width: 120rpx; font-size: 24rpx; color: $text-2; }
.cmp-bars { flex: 1; display: flex; flex-direction: column; gap: 8rpx; }
.cmp-line { position: relative; height: 22rpx; background: rgba(255, 255, 255, 0.06); border-radius: 6rpx; }
.cmp-fill { height: 100%; border-radius: 6rpx; transition: width 0.6s $ease-out-quart; }
.fill-you { background: linear-gradient(90deg, $violet-2, $violet); }
.fill-friend { background: linear-gradient(90deg, $gold-2, $gold); }
.cmp-num { position: absolute; right: 10rpx; top: 50%; transform: translateY(-50%); font-size: 18rpx; color: $text-1; font-family: 'JetBrains Mono', ui-monospace, monospace; }
.cmp-gap { flex: none; width: 96rpx; text-align: right; font-size: 21rpx; font-weight: 600; }
.g-close { color: $gold; }
.g-mid { color: $violet-lite; }
.g-far { color: $text-3; }

/* 底部操作：成套胶囊按钮 */
.action-bar { display: flex; flex-wrap: wrap; gap: 20rpx; margin-top: 44rpx; }
.act-btn {
  flex: 1 1 40%;
  min-width: 240rpx;
  height: 92rpx;
  line-height: 92rpx;
  border-radius: 46rpx;
  font-size: 28rpx;
  font-weight: 600;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
}
.act-btn::after { border: none; }
.act-btn:active { transform: scale(0.98); }
.act-primary {
  flex-basis: 100%;
  color: #fff;
  background: linear-gradient(100deg, $violet, $violet-2);
  box-shadow: 0 10rpx 40rpx rgba(113, 112, 255, 0.4);
}
.act-ghost {
  color: $text-2;
  background: rgba(255, 255, 255, 0.04);
  border: 1rpx solid rgba(255, 255, 255, 0.12);
}

.disclaimer { margin-top: 40rpx; font-size: 22rpx; color: $text-3; text-align: center; line-height: 1.6; }

.match-loading { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.loading-spinner { width: 60rpx; height: 60rpx; border: 6rpx solid #eee; border-top-color: #6C5CE7; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.loading-text { margin-top: 20rpx; color: #999; font-size: 26rpx; }
</style>
