<template>
  <view class="fortune-page">
    <view class="fortune-hero card-linear">
      <text class="mono-cap">DAILY GUIDANCE · 今日指引</text>
      <view class="fortune-hero-title headline">抽一张，照见此刻的你</view>
      <view class="fortune-hero-sub">这不是预言，而是一句写给今天的心理暗示。每天一抽，明日刷新。</view>
    </view>

    <!-- 抽牌区 -->
    <view class="draw-zone">
      <!-- 未抽 / 洗牌中 -->
      <view v-if="!revealed" class="deck" :class="{ shuffling }" @tap="draw">
        <view class="card-back cb1"></view>
        <view class="card-back cb2"></view>
        <view class="card-back cb3">
          <text class="cb-emoji">🔮</text>
          <text class="cb-tip">{{ shuffling ? '正在洗牌…' : '轻触牌堆，抽出今日指引' }}</text>
        </view>
      </view>

      <!-- 已揭晓 -->
      <view v-else class="card-face" :style="{ '--fc': card.color }">
        <text class="cf-emoji">{{ card.emoji }}</text>
        <view class="cf-name">{{ card.name }}</view>
        <view class="cf-key">{{ card.keyword }}</view>
        <view class="cf-divider"></view>
        <view class="cf-guide">{{ card.guide }}</view>
        <view class="cf-lucky">
          <view class="lucky-item">
            <text class="lucky-dot" :style="{ background: card.color }"></text>
            <text class="lucky-label">幸运色</text>
            <text class="lucky-val">{{ card.luckyColor }}</text>
          </view>
          <view class="lucky-sep"></view>
          <view class="lucky-item">
            <text class="lucky-num">{{ card.luckyNum }}</text>
            <text class="lucky-label">幸运数字</text>
          </view>
        </view>
      </view>
    </view>

    <view v-if="revealed" class="foot-note">今日已抽 · 明天再来看看新的指引 🌙</view>
    <view class="disclaimer">塔罗指引仅供自我觉察与娱乐参考，不构成任何预测或建议。</view>
  </view>
</template>
<!-- __APPEND_FORTUNE_SCRIPT__ -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Card {
  key: string
  name: string
  emoji: string
  keyword: string
  guide: string
  color: string
  luckyColor: string
  luckyNum: number
}

const DECK: Card[] = [
  { key: 'fool', name: '愚者', emoji: '🃏', keyword: '出发 · 可能性', guide: '今天适合放下顾虑，去尝试一件一直想做却没做的小事。未知不是风险，是留给你的空白。', color: '#FFD166', luckyColor: '明黄', luckyNum: 0 },
  { key: 'magician', name: '魔术师', emoji: '✨', keyword: '行动 · 掌控', guide: '你手里的资源比想象中多。今天把一个卡住的念头动手做出来，哪怕只推进一小步。', color: '#8B7BF5', luckyColor: '紫罗兰', luckyNum: 1 },
  { key: 'priestess', name: '女祭司', emoji: '🌙', keyword: '直觉 · 倾听', guide: '今天别急着下判断，安静一会儿，答案会自己浮现。相信那个第一直觉。', color: '#5B8DEF', luckyColor: '月光蓝', luckyNum: 2 },
  { key: 'empress', name: '皇后', emoji: '🌸', keyword: '滋养 · 丰盛', guide: '今天好好善待自己：吃顿喜欢的、把身边收拾得舒服些。被照顾的你，才有力量照顾别人。', color: '#F78FB3', luckyColor: '樱花粉', luckyNum: 3 },
  { key: 'strength', name: '力量', emoji: '🦁', keyword: '柔韧 · 稳住', guide: '遇到情绪上头的事，先深呼吸。今天的你，用温柔比用强硬更能赢。', color: '#F79D65', luckyColor: '暖橘', luckyNum: 8 },
  { key: 'hermit', name: '隐者', emoji: '🏮', keyword: '独处 · 沉淀', guide: '今天给自己留一点独处的时间，把最近的思绪理一理。答案在向内看的地方。', color: '#C7A26B', luckyColor: '暮金', luckyNum: 9 },
  { key: 'star', name: '星星', emoji: '⭐', keyword: '希望 · 疗愈', guide: '再难的一段，也会有光透进来。今天试着相信一次好的结果，它会回应你的期待。', color: '#7ED0C9', luckyColor: '星辉青', luckyNum: 17 },
  { key: 'lovers', name: '恋人', emoji: '💞', keyword: '联结 · 选择', guide: '今天主动和在意的人说一句真心话。关系里的温度，靠的是一次次微小的靠近。', color: '#EF6F91', luckyColor: '玫瑰红', luckyNum: 6 }
]

const STORE_KEY = 'daily_guide'
const revealed = ref(false)
const shuffling = ref(false)
const card = ref<Card>(DECK[0])

function todayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** 以日期字符串为种子做确定性选牌，保证「今日唯一」，各端一致 */
function pickByDate(dateStr: string): Card {
  let h = 0
  for (let i = 0; i < dateStr.length; i++) h = (h * 31 + dateStr.charCodeAt(i)) >>> 0
  return DECK[h % DECK.length]
}

function loadCache() {
  const key = `${STORE_KEY}_${todayStr()}`
  try {
    const cached = uni.getStorageSync(key)
    if (cached && cached.key) {
      card.value = cached
      revealed.value = true
    }
  } catch (e) {
    // ignore
  }
}

function draw() {
  if (shuffling.value || revealed.value) return
  shuffling.value = true
  const picked = pickByDate(todayStr())
  setTimeout(() => {
    card.value = picked
    shuffling.value = false
    revealed.value = true
    try {
      uni.setStorageSync(`${STORE_KEY}_${todayStr()}`, picked)
    } catch (e) {
      // ignore
    }
  }, 1500)
}

onMounted(loadCache)
</script>
<!-- __APPEND_FORTUNE_STYLE__ -->
<style scoped lang="scss">
.fortune-page {
  min-height: 100vh;
  padding: $pad-page;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}
.fortune-hero {
  padding: 40rpx 36rpx;
  border-radius: $r-lg;
  margin-bottom: $gap-sec;
}
.fortune-hero-title { font-size: 44rpx; color: $text; margin: 16rpx 0 12rpx; }
.fortune-hero-sub { font-size: 26rpx; color: $text-soft; line-height: 1.6; }

.draw-zone {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 560rpx;
}

/* 牌堆 */
.deck { position: relative; width: 360rpx; height: 520rpx; }
.card-back {
  position: absolute;
  inset: 0;
  border-radius: 28rpx;
  border: 2rpx solid rgba(217, 179, 130, 0.5);
  background: linear-gradient(160deg, #1c1b2e, #12111d);
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.5);
}
.cb1 { transform: translate(-24rpx, 18rpx) rotate(-8deg); opacity: 0.55; }
.cb2 { transform: translate(24rpx, 10rpx) rotate(7deg); opacity: 0.75; }
.cb3 {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24rpx;
  background: linear-gradient(160deg, #232140, #15131f);
}
.cb-emoji { font-size: 92rpx; }
.cb-tip { font-size: 26rpx; color: $gold; letter-spacing: 0.04em; }
.deck.shuffling .card-back { animation: shuffle 0.5s $ease-inout infinite; }
@keyframes shuffle {
  0% { transform: translate(-24rpx, 18rpx) rotate(-8deg); }
  50% { transform: translate(20rpx, -6rpx) rotate(6deg); }
  100% { transform: translate(-24rpx, 18rpx) rotate(-8deg); }
}

/* 牌面 */
.card-face {
  width: 100%;
  max-width: 620rpx;
  padding: 48rpx 40rpx;
  border-radius: 28rpx;
  border: 2rpx solid var(--fc);
  background: linear-gradient(160deg, $surface-2, $surface);
  box-shadow: 0 24rpx 70rpx rgba(0, 0, 0, 0.5);
  text-align: center;
  animation: reveal 0.6s $ease-out-quint;
}
@keyframes reveal {
  from { opacity: 0; transform: translateY(24rpx) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.cf-emoji { font-size: 100rpx; }
.cf-name {
  font-family: $font-serif;
  font-size: 52rpx;
  color: var(--fc);
  margin: 16rpx 0 8rpx;
  font-weight: 700;
}
.cf-key { font-size: 26rpx; color: $text-3; letter-spacing: 0.08em; }
.cf-divider { height: 2rpx; background: $line; margin: 32rpx 0; }
.cf-guide { font-size: 30rpx; color: $text-1; line-height: 1.75; text-align: left; }
.cf-lucky {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40rpx;
  margin-top: 36rpx;
}
.lucky-item { display: flex; flex-direction: column; align-items: center; gap: 8rpx; }
.lucky-dot { width: 40rpx; height: 40rpx; border-radius: 50%; }
.lucky-num { font-size: 48rpx; font-weight: 700; color: $gold; line-height: 1; }
.lucky-label { font-size: 22rpx; color: $text-4; }
.lucky-val { font-size: 26rpx; color: $text-2; }
.lucky-sep { width: 2rpx; height: 60rpx; background: $line; }

.foot-note { text-align: center; font-size: 24rpx; color: $text-3; margin-top: 32rpx; }
.disclaimer { text-align: center; font-size: 22rpx; color: $text-4; margin-top: 20rpx; line-height: 1.6; }
</style>

