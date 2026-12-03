<template>
  <view class="mood-page">
    <view class="mood-hero card-linear">
      <text class="mono-cap">MOOD · 心情打卡</text>
      <view class="mood-hero-title headline">记录此刻的心情</view>
      <view v-if="streak > 0" class="streak-badge">🔥 连续打卡 {{ streak }} 天</view>
    </view>

    <!-- 今日打卡 -->
    <view class="card">
      <view class="card-title">今天，感觉怎么样？</view>
      <view class="mood-faces">
        <view
          v-for="f in FACES"
          :key="f.v"
          class="face"
          :class="{ on: todayMood === f.v }"
          :style="todayMood === f.v ? { background: f.c + '2E', borderColor: f.c } : {}"
          @tap="todayMood = f.v"
        >
          <text class="face-emoji">{{ f.e }}</text>
          <text class="face-label">{{ f.t }}</text>
        </view>
      </view>

      <view class="tags-title">此刻的情绪（可多选）</view>
      <view class="tag-row">
        <text
          v-for="t in EMOTIONS"
          :key="t"
          class="tag"
          :class="{ on: todayTags.includes(t) }"
          @tap="toggleTag(t)"
        >{{ t }}</text>
      </view>

      <textarea class="note" v-model="todayNote" placeholder="想说点什么？（可留空）" :maxlength="200" />

      <view v-if="lowMood" class="low-tip">
        感到低落是正常的，你并不孤单 🤍 如需倾诉，可拨打全国心理援助热线 12356。
      </view>

      <button class="btn-lux save-btn" @tap="save">{{ savedToday ? '更新今天的心情' : '保存今天的心情' }}</button>
    </view>

    <!-- CBT 情绪梳理入口 -->
    <view class="cbt-entry" @tap="goCbt">
      <text class="cbt-entry-emoji">🧩</text>
      <view class="cbt-entry-main">
        <text class="cbt-entry-name">情绪梳理 · CBT</text>
        <text class="cbt-entry-desc">有烦心事？花 2 分钟把它写清楚、想通透 →</text>
      </view>
    </view>

    <!-- 月历热力 -->
    <view class="card">
      <view class="card-title">{{ monthLabel }} · 心情日历</view>
      <view class="cal-week">
        <text v-for="w in WEEKDAYS" :key="w" class="cal-wd">{{ w }}</text>
      </view>
      <view class="cal-grid">
        <view v-for="(cell, idx) in calendarCells" :key="idx" class="cal-cell"
          :style="cell.mood ? { background: FACES[cell.mood - 1].c } : {}">
          <text v-if="cell.day" class="cal-day" :class="{ 'cal-day-on': cell.mood }">{{ cell.day }}</text>
        </view>
      </view>
    </view>

    <!-- 近 7 天 -->
    <view v-if="last7.some(d => d.mood)" class="card">
      <view class="card-title">近 7 天心情走势</view>
      <view class="trend-row">
        <view v-for="(d, i) in last7" :key="i" class="trend-col">
          <view class="trend-bar-wrap">
            <view class="trend-bar" :style="d.mood ? { height: d.mood * 20 + '%', background: FACES[d.mood - 1].c } : { height: '4rpx', background: 'rgba(255,255,255,0.1)' }"></view>
          </view>
          <text class="trend-lbl">{{ d.label }}</text>
        </view>
      </view>
    </view>

    <view class="mood-tip">心情数据仅保存在本机，不上传 · 仅供自我觉察</view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const FACES = [
  { v: 1, e: '😢', t: '低落', c: '#F56C6C' },
  { v: 2, e: '😕', t: '一般', c: '#F5985C' },
  { v: 3, e: '😐', t: '平静', c: '#E6C15C' },
  { v: 4, e: '🙂', t: '不错', c: '#A5D65C' },
  { v: 5, e: '😄', t: '很好', c: '#5CC98A' }
]
const EMOTIONS = ['开心', '平静', '充实', '感动', '焦虑', '疲惫', '烦躁', '孤独', '压力', '期待']
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const STORAGE_KEY = 'mood_entries'

const entries = ref<Record<string, { mood: number; tags: string[]; note: string; ts: number }>>({})
const todayMood = ref(0)
const todayTags = ref<string[]>([])
const todayNote = ref('')

function ymd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const todayKey = computed(() => ymd(new Date()))
const savedToday = computed(() => !!entries.value[todayKey.value])
const lowMood = computed(() => todayMood.value > 0 && todayMood.value <= 2)

function load() {
  try {
    entries.value = uni.getStorageSync(STORAGE_KEY) || {}
  } catch (e) {
    entries.value = {}
  }
  const t = entries.value[todayKey.value]
  if (t) {
    todayMood.value = t.mood
    todayTags.value = [...(t.tags || [])]
    todayNote.value = t.note || ''
  }
}

function toggleTag(t: string) {
  const i = todayTags.value.indexOf(t)
  if (i >= 0) todayTags.value.splice(i, 1)
  else todayTags.value.push(t)
}

function save() {
  if (!todayMood.value) {
    uni.showToast({ title: '先选一个心情吧', icon: 'none' })
    return
  }
  entries.value[todayKey.value] = {
    mood: todayMood.value,
    tags: [...todayTags.value],
    note: todayNote.value,
    ts: Date.now()
  }
  try {
    uni.setStorageSync(STORAGE_KEY, entries.value)
    uni.showToast({ title: '已记录今天的心情 ✓', icon: 'none' })
  } catch (e) {
    uni.showToast({ title: '保存失败，请重试', icon: 'none' })
  }
  // 低情绪：邀请做一次 CBT 情绪梳理
  if (todayMood.value <= 2) {
    setTimeout(() => {
      uni.showModal({
        title: '要不要梳理一下？',
        content: '心情有点低。花 2 分钟把想法写清楚，往往会轻松不少。',
        confirmText: '去梳理',
        cancelText: '暂不',
        success: (r) => {
          if (r.confirm) uni.navigateTo({ url: '/pages/cbt/index' })
        }
      })
    }, 800)
  }
}

function goCbt() {
  uni.navigateTo({ url: '/pages/cbt/index' })
}

/** 连续打卡天数（含今天，往前数连续自然日） */
const streak = computed(() => {
  let n = 0
  const d = new Date()
  // 若今天未打卡，从昨天开始数
  if (!entries.value[ymd(d)]) d.setDate(d.getDate() - 1)
  while (entries.value[ymd(d)]) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
})

const monthLabel = computed(() => {
  const d = new Date()
  return `${d.getFullYear()}年${d.getMonth() + 1}月`
})

/** 当月日历格子（前置空格对齐星期） */
const calendarCells = computed(() => {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  const first = new Date(y, m, 1).getDay()
  const days = new Date(y, m + 1, 0).getDate()
  const cells: { day: number | null; mood: number }[] = []
  for (let i = 0; i < first; i++) cells.push({ day: null, mood: 0 })
  for (let dd = 1; dd <= days; dd++) {
    const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(dd).padStart(2, '0')}`
    cells.push({ day: dd, mood: entries.value[key]?.mood || 0 })
  }
  return cells
})

/** 近 7 天 */
const last7 = computed(() => {
  const out: { label: string; mood: number }[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    out.push({ label: `${d.getMonth() + 1}/${d.getDate()}`, mood: entries.value[ymd(d)]?.mood || 0 })
  }
  return out
})

onShow(load)
</script>

<style lang="scss" scoped>
.mood-page { padding: $pad-page; min-height: 100vh; }
.mood-hero { padding: 44rpx 40rpx; text-align: center; margin-bottom: 24rpx; }
.mood-hero-title { font-size: 42rpx; margin-top: 10rpx; }
.streak-badge {
  display: inline-block; margin-top: 20rpx; padding: 10rpx 28rpx; border-radius: 999rpx;
  font-size: 26rpx; color: #F5985C; background: rgba(245,152,92,0.14); border: 1rpx solid rgba(245,152,92,0.35);
}

.card {
  background: rgba(22,22,30,0.86); border: 1rpx solid rgba(255,255,255,0.06);
  border-radius: 24rpx; padding: 32rpx; margin-bottom: 24rpx;
}
.card-title { font-size: 30rpx; font-weight: 700; color: #F4F4F6; margin-bottom: 24rpx; }

.mood-faces { display: flex; justify-content: space-between; gap: 12rpx; }
.face {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8rpx;
  padding: 20rpx 0; border-radius: 18rpx; border: 1rpx solid rgba(255,255,255,0.08);
  transition: all 0.22s ease;
}
.face:active { transform: scale(0.96); }
.face-emoji { font-size: 46rpx; }
.face-label { font-size: 22rpx; color: #A2A2AD; }

.tags-title { font-size: 25rpx; color: #A2A2AD; margin: 28rpx 0 16rpx; }
.tag-row { display: flex; flex-wrap: wrap; gap: 14rpx; }
.tag {
  padding: 10rpx 24rpx; border-radius: 999rpx; font-size: 24rpx; color: #C7C9D1;
  background: rgba(255,255,255,0.04); border: 1rpx solid rgba(255,255,255,0.1);
}
.tag.on { color: #7170FF; border-color: rgba(113,112,255,0.5); background: rgba(113,112,255,0.14); }

.note {
  width: 100%; box-sizing: border-box; min-height: 140rpx; margin-top: 24rpx;
  background: rgba(255,255,255,0.04); border: 1rpx solid rgba(255,255,255,0.1);
  border-radius: 16rpx; padding: 20rpx; font-size: 26rpx; color: #F4F4F6;
}
.low-tip {
  margin-top: 20rpx; padding: 18rpx 22rpx; border-radius: 14rpx; font-size: 24rpx; line-height: 1.7;
  color: #F5C46C; background: rgba(245,196,108,0.10); border: 1rpx solid rgba(245,196,108,0.3);
}
.save-btn { width: 100%; height: 92rpx; line-height: 92rpx; margin-top: 28rpx; font-size: 30rpx; }

.cal-week { display: flex; margin-bottom: 12rpx; }
.cal-wd { flex: 1; text-align: center; font-size: 22rpx; color: #6C6C77; }
.cal-grid { display: flex; flex-wrap: wrap; }
.cal-cell {
  width: 14.28%; box-sizing: border-box; aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
  border-radius: 10rpx; margin: 0; border: 2rpx solid transparent;
}
.cal-day { font-size: 22rpx; color: #6C6C77; }
.cal-day-on { color: #0B0B0F; font-weight: 700; }

.trend-row { display: flex; justify-content: space-between; align-items: flex-end; height: 200rpx; gap: 10rpx; }
.trend-col { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; }
.trend-bar-wrap { width: 100%; height: 160rpx; display: flex; align-items: flex-end; justify-content: center; }
.trend-bar { width: 60%; border-radius: 8rpx 8rpx 0 0; transition: height 0.4s ease; }
.trend-lbl { margin-top: 10rpx; font-size: 20rpx; color: #6C6C77; }

.mood-tip { text-align: center; font-size: 22rpx; color: #6C6C77; padding: 10rpx 0 40rpx; }

/* CBT 入口 */
.cbt-entry {
  display: flex; align-items: center; gap: 18rpx; padding: 26rpx 28rpx; margin-bottom: 24rpx;
  border-radius: 24rpx; background: linear-gradient(135deg, rgba(113,112,255,0.16), rgba(113,112,255,0.04));
  border: 1rpx solid rgba(113,112,255,0.35); transition: transform 0.24s ease;
}
.cbt-entry:active { transform: scale(0.985); }
.cbt-entry-emoji { font-size: 44rpx; }
.cbt-entry-main { flex: 1; }
.cbt-entry-name { display: block; font-size: 29rpx; font-weight: 700; color: #F4F4F6; }
.cbt-entry-desc { display: block; margin-top: 6rpx; font-size: 23rpx; color: #A2A2AD; line-height: 1.5; }
</style>
