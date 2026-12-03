<template>
  <view class="cbt-page">
    <view class="cbt-hero card-linear">
      <text class="mono-cap">CBT · 情绪梳理</text>
      <view class="cbt-hero-title headline">把烦心事，写下来</view>
      <view class="cbt-hero-sub">用认知行为疗法的思路，一步步看清并松动困住你的想法。</view>
    </view>

    <!-- 新建按钮 -->
    <button v-if="!creating" class="btn-lux new-btn" @tap="startNew">＋ 新建一次梳理</button>

    <!-- 引导表单 -->
    <view v-if="creating" class="card form-card">
      <view class="steps-bar">
        <view v-for="s in 5" :key="s" class="step-dot" :class="{ on: step >= s }"></view>
      </view>

      <!-- Step 1 情境 -->
      <view v-if="step === 1" class="step">
        <view class="step-q">① 发生了什么？</view>
        <view class="step-hint">简单描述让你情绪波动的事情或场景。</view>
        <textarea class="step-input" v-model="form.situation" placeholder="例如：汇报时被领导当众指出问题…" :maxlength="300" />
      </view>

      <!-- Step 2 自动想法 -->
      <view v-else-if="step === 2" class="step">
        <view class="step-q">② 当时脑海里冒出什么念头？</view>
        <view class="step-hint">不用修饰，把第一反应写下来。</view>
        <textarea class="step-input" v-model="form.thought" placeholder="例如：我太差劲了，同事一定都看不起我…" :maxlength="300" />
      </view>

      <!-- Step 3 认知扭曲 -->
      <view v-else-if="step === 3" class="step">
        <view class="step-q">③ 这些念头里，藏着哪些"思维陷阱"？</view>
        <view class="step-hint">多选。识别它们，是松动的第一步。</view>
        <view class="dist-list">
          <view
            v-for="d in DISTORTIONS"
            :key="d.key"
            class="dist-item"
            :class="{ on: form.distortions.includes(d.key) }"
            @tap="toggleDist(d.key)"
          >
            <text class="dist-emoji">{{ d.emoji }}</text>
            <view class="dist-main">
              <text class="dist-name">{{ d.name }}</text>
              <text class="dist-desc">{{ d.desc }}</text>
            </view>
            <text class="dist-check">{{ form.distortions.includes(d.key) ? '✓' : '' }}</text>
          </view>
        </view>
      </view>

      <!-- Step 4 重构 -->
      <view v-else-if="step === 4" class="step">
        <view class="step-q">④ 换个角度，有没有更平衡的看法？</view>
        <view class="step-hint">如果是好朋友遇到这件事，你会怎么安慰 TA？</view>
        <textarea class="step-input" v-model="form.reframe" placeholder="例如：被指出问题≠我很差，这只是一次可以改进的反馈…" :maxlength="300" />
      </view>

      <!-- Step 5 复盘 -->
      <view v-else-if="step === 5" class="step">
        <view class="step-q">⑤ 现在，感觉怎么样？</view>
        <view class="checkup-row">
          <view v-for="c in CHECKUPS" :key="c.key" class="checkup" :class="{ on: form.checkup === c.key }" @tap="form.checkup = c.key">
            <text class="checkup-emoji">{{ c.emoji }}</text>
            <text class="checkup-label">{{ c.label }}</text>
          </view>
        </view>
        <view v-if="form.checkup === 'worse'" class="worse-tip">
          梳理后仍然难受是正常的，别责怪自己 🤍 如果情绪持续低落，请拨打全国心理援助热线 12356。
        </view>
      </view>

      <view class="form-actions">
        <button v-if="step > 1" class="fbtn fbtn-ghost" @tap="step--">上一步</button>
        <button v-if="step < 5" class="fbtn fbtn-primary" @tap="next">下一步</button>
        <button v-else class="fbtn fbtn-primary" @tap="save">完成并保存</button>
      </view>
      <text class="cancel-link" @tap="cancel">取消</text>
    </view>

    <!-- 历史记录 -->
    <view v-if="!creating" class="records">
      <view class="rec-title" v-if="records.length">我的梳理记录</view>
      <view v-for="r in records" :key="r.id" class="rec-item card" @tap="toggleExpand(r.id)">
        <view class="rec-head">
          <text class="rec-date">{{ r.date }}</text>
          <text class="rec-checkup">{{ checkupEmoji(r.checkup) }}</text>
        </view>
        <text class="rec-situation">{{ r.situation || '（未填写情境）' }}</text>
        <view v-if="expanded === r.id" class="rec-detail">
          <view class="rd-row"><text class="rd-k">自动想法</text><text class="rd-v">{{ r.thought || '—' }}</text></view>
          <view class="rd-row" v-if="r.distortions.length"><text class="rd-k">思维陷阱</text><text class="rd-v">{{ distNames(r.distortions) }}</text></view>
          <view class="rd-row"><text class="rd-k">换个角度</text><text class="rd-v">{{ r.reframe || '—' }}</text></view>
          <text class="rec-del" @tap.stop="remove(r.id)">删除这条</text>
        </view>
      </view>
      <view v-if="!records.length" class="rec-empty">
        <text class="rec-empty-emoji">🌿</text>
        <text class="rec-empty-text">还没有梳理记录</text>
        <text class="rec-empty-tip">情绪上头时，写一次试试，往往会清晰很多。</text>
      </view>
    </view>

    <view class="cbt-foot">记录仅保存在本机，不上传 · 本工具基于 CBT 通用框架，非诊断</view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const DISTORTIONS = [
  { key: 'allornothing', emoji: '🌓', name: '非黑即白', desc: '把事情看成绝对的好或坏，没有中间地带。' },
  { key: 'overgeneralize', emoji: '🔁', name: '以偏概全', desc: '用一次的失败，推断"总是""永远"。' },
  { key: 'mindreading', emoji: '🧠', name: '读心术', desc: '认定别人在负面地看待你，却没有证据。' },
  { key: 'fortunetelling', emoji: '🔮', name: '预测灾难', desc: '还没发生就断定结果会很糟。' },
  { key: 'magnify', emoji: '🔎', name: '放大负面', desc: '把缺点/失误放到无限大。' },
  { key: 'minimize', emoji: '🙈', name: '缩小正面', desc: '把自己的优点和成绩看得无足轻重。' },
  { key: 'catastrophize', emoji: '🌪', name: '灾难化', desc: '把小挫折想象成无法承受的大灾难。' },
  { key: 'emotional', emoji: '🎭', name: '情绪化推理', desc: '"我感觉很糟，所以事情一定很糟"。' },
  { key: 'should', emoji: '📏', name: '"应该"思维', desc: '用"我必须/应该"苛责自己或他人。' },
  { key: 'labeling', emoji: '🏷', name: '贴标签', desc: '用"我是个失败者"定义整个人。' },
  { key: 'selfblame', emoji: '👤', name: '自我归咎', desc: '把不全是你的责任，都揽到自己身上。' },
  { key: 'otherblame', emoji: '👺', name: '归咎他人', desc: '把问题完全推给别人，忽略自己的部分。' }
]
const CHECKUPS = [
  { key: 'better', emoji: '🌤', label: '轻松些了' },
  { key: 'same', emoji: '😐', label: '差不多' },
  { key: 'worse', emoji: '🌧', label: '更糟了' }
]
const STORAGE_KEY = 'cbt_records'

const creating = ref(false)
const step = ref(1)
const expanded = ref('')
const records = ref<any[]>([])
const form = reactive({ situation: '', thought: '', distortions: [] as string[], reframe: '', checkup: 'same' })

function load() {
  try {
    records.value = uni.getStorageSync(STORAGE_KEY) || []
  } catch (e) {
    records.value = []
  }
}
function startNew() {
  form.situation = ''
  form.thought = ''
  form.distortions = []
  form.reframe = ''
  form.checkup = 'same'
  step.value = 1
  creating.value = true
}
function cancel() {
  creating.value = false
}
function toggleDist(k: string) {
  const i = form.distortions.indexOf(k)
  if (i >= 0) form.distortions.splice(i, 1)
  else form.distortions.push(k)
}
function next() {
  if (step.value === 1 && !form.situation.trim()) {
    uni.showToast({ title: '先简单描述一下情境吧', icon: 'none' })
    return
  }
  if (step.value < 5) step.value++
}
function save() {
  if (!form.situation.trim() && !form.thought.trim()) {
    uni.showToast({ title: '内容太少啦', icon: 'none' })
    return
  }
  const now = new Date()
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  const rec = {
    id: `${now.getTime()}_${Math.floor(now.getTime() % 100000)}`,
    date,
    ts: now.getTime(),
    situation: form.situation.trim(),
    thought: form.thought.trim(),
    distortions: [...form.distortions],
    reframe: form.reframe.trim(),
    checkup: form.checkup
  }
  records.value.unshift(rec)
  try {
    uni.setStorageSync(STORAGE_KEY, records.value)
    uni.showToast({ title: '已保存这次梳理 ✓', icon: 'none' })
  } catch (e) {
    uni.showToast({ title: '保存失败，请重试', icon: 'none' })
  }
  creating.value = false
}
function toggleExpand(id: string) {
  expanded.value = expanded.value === id ? '' : id
}
function remove(id: string) {
  uni.showModal({
    title: '删除', content: '确定删除这条梳理记录？', confirmText: '删除',
    success: (r) => {
      if (r.confirm) {
        records.value = records.value.filter((x) => x.id !== id)
        try { uni.setStorageSync(STORAGE_KEY, records.value) } catch (e) {}
      }
    }
  })
}
function checkupEmoji(k: string) {
  return CHECKUPS.find((c) => c.key === k)?.emoji || ''
}
function distNames(keys: string[]) {
  return keys.map((k) => DISTORTIONS.find((d) => d.key === k)?.name || k).join('、')
}

onShow(load)
</script>

<style lang="scss" scoped>
.cbt-page { padding: $pad-page; min-height: 100vh; }
.cbt-hero { padding: 44rpx 40rpx; margin-bottom: 24rpx; }
.cbt-hero-title { font-size: 42rpx; margin-top: 10rpx; }
.cbt-hero-sub { margin-top: 14rpx; font-size: 26rpx; color: #A2A2AD; line-height: 1.6; }

.new-btn { width: 100%; height: 96rpx; line-height: 96rpx; font-size: 30rpx; margin-bottom: 28rpx; }

.card {
  background: rgba(22,22,30,0.86); border: 1rpx solid rgba(255,255,255,0.06);
  border-radius: 24rpx; padding: 32rpx; margin-bottom: 24rpx;
}
.form-card { }
.steps-bar { display: flex; gap: 12rpx; margin-bottom: 30rpx; }
.step-dot { flex: 1; height: 8rpx; border-radius: 999rpx; background: rgba(255,255,255,0.1); transition: background 0.3s ease; }
.step-dot.on { background: #7170FF; }

.step-q { font-size: 32rpx; font-weight: 700; color: #F4F4F6; }
.step-hint { margin-top: 10rpx; font-size: 24rpx; color: #8A8F98; line-height: 1.5; }
.step-input {
  width: 100%; box-sizing: border-box; min-height: 200rpx; margin-top: 22rpx;
  background: rgba(255,255,255,0.04); border: 1rpx solid rgba(255,255,255,0.1);
  border-radius: 16rpx; padding: 22rpx; font-size: 28rpx; color: #F4F4F6; line-height: 1.6;
}

.dist-list { margin-top: 20rpx; display: flex; flex-direction: column; gap: 14rpx; }
.dist-item {
  display: flex; align-items: center; gap: 16rpx; padding: 20rpx 22rpx; border-radius: 16rpx;
  background: rgba(255,255,255,0.04); border: 1rpx solid rgba(255,255,255,0.08); transition: all 0.2s ease;
}
.dist-item.on { border-color: rgba(113,112,255,0.6); background: rgba(113,112,255,0.14); }
.dist-emoji { font-size: 40rpx; }
.dist-main { flex: 1; }
.dist-name { display: block; font-size: 27rpx; font-weight: 600; color: #F4F4F6; }
.dist-desc { display: block; margin-top: 4rpx; font-size: 22rpx; color: #9A9CA6; line-height: 1.4; }
.dist-check { color: #7170FF; font-size: 32rpx; font-weight: 700; width: 32rpx; text-align: center; }

.checkup-row { display: flex; gap: 16rpx; margin-top: 24rpx; }
.checkup {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 10rpx; padding: 26rpx 0;
  border-radius: 18rpx; background: rgba(255,255,255,0.04); border: 1rpx solid rgba(255,255,255,0.1); transition: all 0.2s ease;
}
.checkup.on { border-color: rgba(113,112,255,0.6); background: rgba(113,112,255,0.14); }
.checkup-emoji { font-size: 44rpx; }
.checkup-label { font-size: 24rpx; color: #C7C9D1; }
.worse-tip {
  margin-top: 22rpx; padding: 18rpx 22rpx; border-radius: 14rpx; font-size: 24rpx; line-height: 1.7;
  color: #F5C46C; background: rgba(245,196,108,0.10); border: 1rpx solid rgba(245,196,108,0.3);
}

.form-actions { display: flex; gap: 20rpx; margin-top: 34rpx; }
.fbtn { flex: 1; height: 88rpx; line-height: 88rpx; border-radius: 16rpx; font-size: 28rpx; border: none; }
.fbtn::after { border: none; }
.fbtn-ghost { background: rgba(255,255,255,0.06); color: #C7C9D1; }
.fbtn-primary { background: linear-gradient(100deg, #7170FF, #8B7BF5); color: #fff; }
.cancel-link { display: block; text-align: center; margin-top: 22rpx; font-size: 24rpx; color: #6C6C77; }

.records { margin-top: 8rpx; }
.rec-title { font-size: 30rpx; font-weight: 700; color: #F4F4F6; margin: 8rpx 4rpx 20rpx; }
.rec-item { padding: 26rpx 28rpx; }
.rec-head { display: flex; justify-content: space-between; align-items: center; }
.rec-date { font-size: 24rpx; color: #8A8F98; }
.rec-checkup { font-size: 32rpx; }
.rec-situation { display: block; margin-top: 10rpx; font-size: 28rpx; color: #F4F4F6; line-height: 1.6; }
.rec-detail { margin-top: 18rpx; padding-top: 18rpx; border-top: 1rpx solid rgba(255,255,255,0.08); }
.rd-row { display: flex; margin-bottom: 12rpx; }
.rd-k { flex-shrink: 0; width: 130rpx; font-size: 23rpx; color: #7170FF; }
.rd-v { flex: 1; font-size: 25rpx; color: #C7C9D1; line-height: 1.6; }
.rec-del { display: inline-block; margin-top: 6rpx; font-size: 23rpx; color: #E06C6C; }
.rec-empty { text-align: center; padding: 70rpx 0; }
.rec-empty-emoji { display: block; font-size: 72rpx; }
.rec-empty-text { display: block; margin-top: 18rpx; font-size: 28rpx; color: #C7C9D1; }
.rec-empty-tip { display: block; margin-top: 10rpx; font-size: 23rpx; color: #6C6C77; }

.cbt-foot { text-align: center; font-size: 22rpx; color: #6C6C77; padding: 20rpx 0 40rpx; }
</style>


