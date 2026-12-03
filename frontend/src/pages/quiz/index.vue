<template>
  <view class="quiz-page" v-if="quiz">
    <!-- 人口学前置屏（requireDemographics 驱动，通用；big5_120 用于常模选表） -->
    <view v-if="showDemo" class="demo-screen">
      <view class="demo-card">
        <text class="demo-title">开始前，先了解一下你</text>
        <text class="demo-sub">这份测评会结合你的性别与年龄段，给出更准确的人群百分位参照。信息仅用于本次计分。</text>

        <text class="demo-label">性别</text>
        <view class="demo-opts">
          <view
            v-for="opt in SEX_OPTS"
            :key="opt.value"
            class="demo-opt"
            :class="{ on: demoSex === opt.value }"
            @tap="demoSex = opt.value"
          >{{ opt.label }}</view>
        </view>

        <text class="demo-label">年龄</text>
        <input
          class="demo-age"
          type="number"
          v-model="demoAge"
          placeholder="请输入 16–99 之间的年龄"
          :maxlength="3"
        />

        <button class="demo-btn" :class="{ off: !demoValid }" @tap="confirmDemo">开始答题</button>
        <text class="demo-note">选择「不便透露」将使用男女合并常模。</text>
      </view>
    </view>

    <template v-else>
    <!-- 顶部悬浮：返回 + 章节标签 + 进度 + 题目标题 -->
    <view class="quiz-top">
      <view class="top-head">
        <view class="back-btn" :class="{ hidden: currentIndex === 0 }" @tap="prevQuestion"><text class="back-arrow">‹</text></view>
        <text class="top-stage">{{ currentQuestionTag }}</text>
        <text class="top-count">{{ currentIndex + 1 }} / {{ questions.length }}</text>
      </view>
      <view class="progress-bar"><view class="progress-inner" :style="{ width: progressPct + '%' }"></view></view>
      <view class="q-title">{{ currentQuestion.content }}</view>
    </view>

    <!-- 中部选项区（仅超长时内部滚动） -->
    <scroll-view scroll-y class="quiz-body">
      <view v-if="inviteToken" class="invite-banner">
        <app-icon name="user-plus" :size="30" color="#8B7BF5" style="margin-right:10rpx" />
        <text class="invite-text">好友邀你来测 · 测完生成你俩的契合度报告</text>
      </view>

      <view class="opt-wrap" :class="dir === 'back' ? 'q-in-back' : 'q-in-fwd'" :key="currentQuestion.id">
        <!-- 单选 -->
        <view v-if="currentQuestion.qtype === 'single_choice'" class="option-list">
          <view
            v-for="opt in currentQuestion.options"
            :key="opt.id"
            class="option-item"
            :class="{ selected: selectedMap[currentQuestion.id] === opt.id }"
            @tap="selectSingle(opt.id)"
          >
            <text class="option-text">{{ opt.content }}</text>
            <view v-if="selectedMap[currentQuestion.id] === opt.id" class="option-check"><text class="check-icon">✓</text></view>
          </view>
        </view>

        <!-- 多选 -->
        <view v-else-if="currentQuestion.qtype === 'multi_choice'" class="option-list">
          <view
            v-for="opt in currentQuestion.options"
            :key="opt.id"
            class="option-item"
            :class="{ selected: (selectedMap[currentQuestion.id] || []).includes(opt.id) }"
            @tap="toggleMulti(opt.id)"
          >
            <text class="option-text">{{ opt.content }}</text>
            <view v-if="(selectedMap[currentQuestion.id] || []).includes(opt.id)" class="option-check"><text class="check-icon">☑</text></view>
          </view>
          <view class="multi-tip">可多选（{{ (selectedMap[currentQuestion.id] || []).length }} 项）</view>
        </view>

        <!-- 量表 -->
        <view v-else-if="currentQuestion.qtype === 'opinion_scale'" class="option-list">
          <view
            v-for="(opt, idx) in currentQuestion.options"
            :key="opt.id"
            class="option-item scale-item"
            :class="{ selected: selectedMap[currentQuestion.id] === opt.id }"
            :style="scaleStyle(idx, currentQuestion.options.length, selectedMap[currentQuestion.id] === opt.id)"
            @tap="selectScale(opt.id)"
          >
            <text class="scale-badge">{{ ['😠', '🙁', '😐', '🙂', '😄'][idx] || '•' }}</text>
            <text class="option-text">{{ opt.content }}</text>
          </view>
        </view>

        <!-- 评分 -->
        <view v-else-if="currentQuestion.qtype === 'rating'" class="rating-wrap">
          <view class="rating-stars">
            <text v-for="i in 5" :key="i" class="star" :class="{ active: (selectedMap[currentQuestion.id] || 0) >= i }" @tap.stop="selectRating(i)">⭐</text>
          </view>
          <text class="rating-hint">点击星星评分（1~5）</text>
        </view>

        <!-- 文本 -->
        <view v-else class="text-input-wrap">
          <textarea class="text-input" v-model="textAnswer" placeholder="说说你的想法…" :maxlength="500" />
          <view class="text-count">{{ textAnswer.length }}/500</view>
        </view>
      </view>
    </scroll-view>

    <!-- 底部悬浮按钮 -->
    <view class="quiz-bottom">
      <button class="act-btn" :class="{ off: !canNext }" @tap="onPrimary">{{ isLast ? (quiz.config?.submitText || '查看报告') : '下一题' }}</button>
    </view>
    </template>
  </view>

  <!-- 加载失败 -->
  <view v-else-if="loadError" class="load-error">
    <app-icon name="info" :size="72" color="#6C6C77" />
    <text class="le-text">题目加载失败，请检查网络后重试</text>
    <button class="btn-ghost le-retry" @tap="reloadQuestions">重试</button>
  </view>

  <!-- 加载中 -->
  <view v-else class="quiz-loading">
    <view class="loading-spinner"></view>
    <text class="loading-text">正在加载题目…</text>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { onLoad, onBackPress } from '@dcloudio/uni-app'
import { quizApi, answerApi, relationApi } from '@/api'
import { useUserStore } from '@/store/user'
import type { QuizDTO, QuestionDTO } from '@/api/types'

const quizId = ref(0)
const quiz = ref<QuizDTO & { config?: any } | null>(null)
const questions = ref<QuestionDTO[]>([])
const loadError = ref(false)
const currentIndex = ref(0)
const recordId = ref(0)
/** 切题方向：fwd 前进（左滑入）/ back 后退（右滑入） */
const dir = ref<'fwd' | 'back'>('fwd')
const cheered = ref<Set<number>>(new Set())
const MILESTONES: [number, string][] = [
  [25, '开了个好头 🚀'],
  [50, '过半啦，稳住 💪'],
  [75, '胜利在望 ✨']
]
/** 里程碑鼓励：25/50/75% 各触发一次（轻量 Toast） */
function checkMilestone() {
  for (const [pct, msg] of MILESTONES) {
    if (progressPct.value >= pct && !cheered.value.has(pct)) {
      cheered.value.add(pct)
      uni.showToast({ title: msg, icon: 'none', duration: 1200 })
      break
    }
  }
}
/** 被邀请场景：邀请方的分享 token（测完后据此匹配契合度） */
const inviteToken = ref('')

/* ===== 人口学前置屏（requireDemographics 通用能力；big5_120 常模选表用） ===== */
const SEX_OPTS: Array<{ value: 'M' | 'F' | 'N'; label: string }> = [
  { value: 'M', label: '男' },
  { value: 'F', label: '女' },
  { value: 'N', label: '不便透露' }
]
const demoSex = ref<'M' | 'F' | 'N' | ''>('')
const demoAge = ref('')
const demoDone = ref(false)
const needDemo = computed(() => !!(quiz.value?.config as any)?.requireDemographics)
const showDemo = computed(() => needDemo.value && !demoDone.value)
const demoValid = computed(() => {
  const a = Number(demoAge.value)
  return demoSex.value !== '' && Number.isFinite(a) && a >= 16 && a <= 99
})
function confirmDemo() {
  if (!demoValid.value) {
    uni.showToast({ title: '请选择性别并填写 16–99 的年龄', icon: 'none' })
    return
  }
  demoDone.value = true
}

/* ===== 中途离开确认：减少误退与孤儿记录 ===== */
// #ifndef H5
onBackPress(() => {
  if (!hasProgress.value) return false
  uni.showModal({
    title: '确定离开？',
    content: '进度尚未保存，离开后需要重新作答。',
    confirmText: '离开',
    cancelText: '继续答题',
    success: (r) => {
      if (r.confirm) {
        submitted.value = true
        uni.navigateBack()
      }
    }
  })
  return true // 拦截默认返回
})
// #endif

// #ifdef H5
function onBeforeUnload(e: BeforeUnloadEvent) {
  if (!hasProgress.value) return
  e.preventDefault()
  e.returnValue = ''
}
onMounted(() => {
  if (typeof window !== 'undefined') window.addEventListener('beforeunload', onBeforeUnload)
})
onUnmounted(() => {
  if (typeof window !== 'undefined') window.removeEventListener('beforeunload', onBeforeUnload)
})
// #endif

/** 单选/量表：qid -> optId；多选：qid -> optId[]；rating：qid -> 分数 */
const selectedMap = ref<Record<number, any>>({})
const textAnswer = ref('')
const answerCount = computed(() => Object.keys(selectedMap.value).length + (textAnswer.value ? 1 : 0))
/** 已提交标记：提交后放行返回，不再弹确认 */
const submitted = ref(false)
/** 有未保存进度：已作答且未提交 */
const hasProgress = computed(() => answerCount.value > 0 && !submitted.value)

const currentQuestion = computed(() => questions.value[currentIndex.value])
const progressPct = computed(() => ((currentIndex.value + 1) / Math.max(questions.value.length, 1)) * 100)

const currentQuestionTag = computed(() => {
  const idx = currentIndex.value
  if (idx < Math.ceil(questions.value.length / 3)) return '先热身一下'
  if (idx < Math.ceil((questions.value.length * 2) / 3)) return '渐入佳境'
  return '最后几题啦'
})

const canNext = computed(() => {
  const q = currentQuestion.value
  if (!q) return false
  if (['single_choice', 'opinion_scale'].includes(q.qtype)) return selectedMap.value[q.id] !== undefined
  if (q.qtype === 'multi_choice') return (selectedMap.value[q.id] || []).length > 0
  if (q.qtype === 'rating') return (selectedMap.value[q.id] || 0) > 0
  if (q.qtype === 'text') return textAnswer.value.trim().length > 0
  return false
})
const isLast = computed(() => currentIndex.value >= questions.value.length - 1)

/* ===== 答题草稿：本地自动保存 + 断点续答（跨端 uni.storage） ===== */
const DRAFT_TTL = 7 * 24 * 3600 * 1000 // 7 天
const restoring = ref(false)
function draftKey(): string {
  return `quiz_draft_${quizId.value}`
}
/** 题库签名：题数 + 首题 id；改版（qid 变化）后签名不符则弃用旧草稿 */
function draftSig(): string {
  return `${questions.value.length}:${questions.value[0]?.id ?? 0}`
}
let saveTimer: any = null
function saveDraft() {
  if (restoring.value || submitted.value) return
  if (!(answerCount.value > 0 || demoDone.value)) return
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    try {
      uni.setStorageSync(draftKey(), {
        recordId: recordId.value,
        index: currentIndex.value,
        answers: selectedMap.value,
        text: textAnswer.value,
        demoDone: demoDone.value,
        demoSex: demoSex.value,
        demoAge: demoAge.value,
        sig: draftSig(),
        savedAt: Date.now()
      })
    } catch (e) {
      /* 存储异常静默，不阻塞答题 */
    }
  }, 300)
}
function clearDraft() {
  try {
    uni.removeStorageSync(draftKey())
  } catch (e) {
    /* ignore */
  }
}
/** 读取有效草稿（存在 + 签名匹配 + 未过期 + 有进度）；否则 null */
function readDraft(): any | null {
  try {
    const d: any = uni.getStorageSync(draftKey())
    if (!d || typeof d !== 'object') return null
    if (d.sig !== draftSig()) return null
    if (!d.savedAt || Date.now() - d.savedAt > DRAFT_TTL) return null
    const hasProg = (d.answers && Object.keys(d.answers).length > 0) || d.demoDone
    return hasProg ? d : null
  } catch (e) {
    return null
  }
}
/** 恢复草稿：过滤掉已不存在的 qid，复用 recordId */
function applyDraft(d: any) {
  restoring.value = true
  const validIds = new Set(questions.value.map((q) => q.id))
  const restored: Record<number, any> = {}
  for (const [qid, v] of Object.entries(d.answers || {})) {
    if (validIds.has(Number(qid))) restored[Number(qid)] = v
  }
  selectedMap.value = restored
  textAnswer.value = d.text || ''
  demoSex.value = d.demoSex || ''
  demoAge.value = d.demoAge || ''
  demoDone.value = !!d.demoDone
  currentIndex.value = Math.min(Math.max(0, d.index || 0), questions.value.length - 1)
  if (d.recordId) recordId.value = d.recordId
  // 已答里程碑不再重复弹
  for (const [pct] of MILESTONES) if (progressPct.value >= pct) cheered.value.add(pct)
  setTimeout(() => (restoring.value = false), 0)
}

// 作答/进度变化即存草稿
watch([selectedMap, textAnswer, currentIndex, demoDone], saveDraft, { deep: true })

onLoad(async (options) => {
  quizId.value = Number(options?.id || 0)
  inviteToken.value = String(options?.token || '')

  // 被邀请落地提示
  if (inviteToken.value) {
    uni.showToast({ title: '好友邀你来测，测完看你俩契合度', icon: 'none', duration: 2500 })
  }

  // 1. 加载题目
  const ok = await loadQuestions()
  if (!ok) return

  // 2. 断点续答：有有效草稿则询问是否恢复
  const draft = readDraft()
  if (draft) {
    await new Promise<void>((resolve) => {
      uni.showModal({
        title: '继续上次作答？',
        content: '检测到你有未完成的作答，是否从上次的位置继续？',
        confirmText: '继续',
        cancelText: '重新开始',
        success: (r) => {
          if (r.confirm) applyDraft(draft)
          else clearDraft()
          resolve()
        },
        fail: () => resolve()
      })
    })
  }

  // 3. 确保已登录并创建答题会话（续答复用了 recordId 则跳过新建）
  await ensureRecord()
})

/** 加载题目：成功置 loadError=false 返回 true；失败置 true 返回 false */
async function loadQuestions(): Promise<boolean> {
  try {
    const res = await quizApi.questions(quizId.value)
    quiz.value = { ...res.quiz, config: (res as any).config }
    questions.value = res.questions
    loadError.value = false
    return true
  } catch (e) {
    loadError.value = true
    return false
  }
}

/** 加载失败后重试：重新拉题并接续续答/建会话流程 */
async function reloadQuestions() {
  const ok = await loadQuestions()
  if (!ok) return
  const draft = readDraft()
  if (draft) applyDraft(draft)
  await ensureRecord()
}

/**
 * 确保存在答题会话记录。
 * 先保证已静默登录（token 就绪），再创建会话；失败返回 false。
 */
async function ensureRecord(): Promise<boolean> {
  if (recordId.value) return true
  const userStore = useUserStore()
  if (!userStore.token) {
    await userStore.trySilentLogin()
  }
  try {
    const start = await answerApi.start(quizId.value)
    recordId.value = start.recordId
    return true
  } catch (e) {
    console.warn('start record failed', e)
    return false
  }
}

/** 底部主按钮：未选中拦截并提示；否则推进/提交 */
function onPrimary() {
  if (!canNext.value) {
    uni.showToast({ title: '请选择一项答案', icon: 'none', duration: 2000 })
    return
  }
  if (isLast.value) submitAnswers()
  else nextQuestion()
}

function selectSingle(optId: number) {
  const qid = currentQuestion.value.id
  // 再次点击同一项 → 取消选择
  selectedMap.value[qid] = selectedMap.value[qid] === optId ? undefined : optId
}

function selectScale(optId: number) {
  const qid = currentQuestion.value.id
  selectedMap.value[qid] = selectedMap.value[qid] === optId ? undefined : optId
}

/** 量表情感化配色：按位置从冷到暖取色，任意档数自适应 */
const SCALE_STOPS = ['#F56C6C', '#F5985C', '#E6C15C', '#A5D65C', '#5CC98A']
function scaleColor(idx: number, len: number): string {
  const pos = len <= 1 ? 0.5 : idx / (len - 1)
  return SCALE_STOPS[Math.round(pos * (SCALE_STOPS.length - 1))]
}
function scaleStyle(idx: number, len: number, selected: boolean) {
  const c = scaleColor(idx, len)
  return selected
    ? { borderColor: c, background: c + '2E', boxShadow: `0 8rpx 30rpx ${c}55` }
    : { borderColor: c + '3A', background: c + '12' }
}

function selectRating(score: number) {
  const qid = currentQuestion.value.id
  // 再次点击相同分值 → 取消
  selectedMap.value[qid] = selectedMap.value[qid] === score ? undefined : score
}

function toggleMulti(optId: number) {
  const qid = currentQuestion.value.id
  const cur: number[] = selectedMap.value[qid] || []
  if (cur.includes(optId)) {
    selectedMap.value[qid] = cur.filter((x) => x !== optId)
  } else {
    selectedMap.value[qid] = [...cur, optId]
  }
}

function prevQuestion() {
  if (currentIndex.value > 0) {
    dir.value = 'back'
    currentIndex.value--
  }
}

function nextQuestion() {
  if (currentIndex.value < questions.value.length - 1) {
    dir.value = 'fwd'
    currentIndex.value++
    checkMilestone()
  }
}

async function submitAnswers() {
  // 兜底：若会话未创建成功（如落地时登录尚未就绪），提交前再补建一次，避免答题白做
  if (!recordId.value) {
    uni.showLoading({ title: '正在创建会话…' })
    const ok = await ensureRecord()
    uni.hideLoading()
    if (!ok) {
      uni.showToast({ title: '会话创建失败，请检查网络后重试', icon: 'none' })
      return
    }
  }

  // 组装 answers: { [qid]: {optionIds:[...]} / {value:"5"} / {text:"..."} }
  const answers: Record<string, any> = {}
  for (const q of questions.value) {
    if (['single_choice', 'opinion_scale'].includes(q.qtype)) {
      const optId = selectedMap.value[q.id]
      const opt = q.options.find((o) => o.id === optId)
      answers[q.id] = { optionIds: [optId], value: opt?.value || undefined }
    } else if (q.qtype === 'multi_choice') {
      answers[q.id] = { optionIds: selectedMap.value[q.id] || [] }
    } else if (q.qtype === 'rating') {
      answers[q.id] = { value: String(selectedMap.value[q.id]) }
    } else if (q.qtype === 'text') {
      answers[q.id] = { text: textAnswer.value }
    }
  }
  // 人口学信息随答案一起上报（保留键，后端据此查常模；缺失则降级为量表内相对位置）
  if (needDemo.value && demoSex.value) {
    answers['__demo'] = { sex: demoSex.value, age: Number(demoAge.value) }
  }

  uni.showLoading({ title: '生成报告中…' })
  try {
    let record
    try {
      record = await answerApi.submit(recordId.value, answers)
    } catch (err: any) {
      // 续答复用的 recordId 可能已被服务端清理 → 新建一次并重试
      const msg = String(err?.message || err?.errMsg || '')
      if (/记录不存在|不存在|404/.test(msg)) {
        recordId.value = 0
        const ok = await ensureRecord()
        if (!ok) throw err
        record = await answerApi.submit(recordId.value, answers)
      } else {
        throw err
      }
    }
    uni.hideLoading()
    clearDraft() // 提交成功，清理草稿

    // 高危提示（后端已标记）
    if (record.riskFlag === 1) {
      uni.showModal({
        title: '温馨提示',
        content: '你的回答显示近期可能有些情绪困扰。请记住：你并不孤单。如需专业帮助，可拨打全国心理援助热线 12356（24小时）。本测试仅供自我探索参考，不能替代专业医疗诊断。',
        showCancel: false,
        confirmText: '我知道了',
        success: () => afterSubmit(record.id)
      })
    } else {
      afterSubmit(record.id)
    }
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '提交失败，请重试', icon: 'none' })
  }
}

/** 提交后分流：被邀请 → 匹配契合度；否则 → 普通结果页 */
async function afterSubmit(id: number) {
  submitted.value = true
  if (!inviteToken.value) {
    goResult(id)
    return
  }
  uni.showLoading({ title: '正在匹配契合度…' })
  try {
    const match = await relationApi.matchByToken(inviteToken.value, id)
    uni.hideLoading()
    uni.redirectTo({ url: `/pages/match/index?matchId=${match.id}&recordId=${id}` })
  } catch (e: any) {
    uni.hideLoading()
    const msg = e?.message || e?.errMsg || ''
    if (String(msg).includes('同一')) {
      uni.showToast({ title: '需和好友测同一个测试才能匹配', icon: 'none' })
    } else {
      uni.showToast({ title: '邀请已失效，先看你的结果', icon: 'none' })
    }
    // 匹配失败仍展示自己的单人结果
    setTimeout(() => goResult(id), 1200)
  }
}

function goResult(id: number) {
  uni.redirectTo({ url: `/pages/result/index?recordId=${id}` })
}
</script>

<style lang="scss" scoped>
.quiz-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: transparent;
  overflow: hidden;
  box-sizing: border-box;
}

/* 顶部悬浮：返回 + 章节 + 进度 + 题目标题 */
.quiz-top {
  flex: none;
  padding: calc(24rpx + constant(safe-area-inset-top)) 32rpx 20rpx;
  padding-top: calc(24rpx + env(safe-area-inset-top));
  background: rgba(11, 11, 15, 0.92);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.05);
}
.top-head { display: flex; align-items: center; gap: 16rpx; margin-bottom: 18rpx; }
.back-btn {
  width: 56rpx; height: 56rpx; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255, 255, 255, 0.06);
}
.back-btn.hidden { visibility: hidden; }
.back-arrow { font-size: 44rpx; line-height: 1; color: $text-2; margin-top: -6rpx; }
.top-stage { flex: 1; font-size: 24rpx; font-weight: 700; color: $gold; }
.top-count { font-size: 24rpx; color: $text-3; }
.progress-bar {
  height: 10rpx;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 999rpx;
  overflow: hidden;
}
.progress-inner {
  height: 100%;
  background: linear-gradient(90deg, $gold-2, $gold);
  border-radius: 999rpx;
  box-shadow: 0 0 16rpx rgba(217, 179, 130, 0.6);
  transition: width 0.5s $ease-out-quart;
}
.q-title {
  margin-top: 18rpx;
  font-family: $font-serif;
  letter-spacing: -0.01em;
  font-size: 40rpx;
  font-weight: 700;
  line-height: 1.4;
  color: $text;
  max-height: 3.2em;
  overflow: hidden;
}

/* 中部选项区：仅超长时内部滚动 */
.quiz-body {
  flex: 1;
  height: 1px; /* 让 flex:1 在小程序下正确撑满并可滚 */
  padding: 28rpx 32rpx 20rpx;
  box-sizing: border-box;
}
.opt-wrap { width: 100%; }
.q-in-fwd { animation: qFade 0.2s $ease-out-quart; }
.q-in-back { animation: qFade 0.2s $ease-out-quart; }
@keyframes qFade {
  from { opacity: 0; transform: translateY(8rpx); }
  to { opacity: 1; transform: translateY(0); }
}

/* 底部悬浮按钮 */
.quiz-bottom {
  flex: none;
  padding: 20rpx 32rpx calc(24rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: rgba(11, 11, 15, 0.92);
  border-top: 1rpx solid rgba(255, 255, 255, 0.05);
}
.act-btn {
  width: 100%; height: 92rpx; line-height: 92rpx; border-radius: 46rpx;
  font-size: 30rpx; font-weight: 600; color: #fff; border: none;
  background: linear-gradient(100deg, $violet, $violet-2);
  box-shadow: 0 10rpx 40rpx rgba(113, 112, 255, 0.4);
  transition: opacity 0.2s ease, transform 0.15s ease;
}
.act-btn::after { border: none; }
.act-btn:active { transform: scale(0.98); }
.act-btn.off {
  background: rgba(255, 255, 255, 0.08);
  color: $text-4;
  box-shadow: none;
}

.invite-banner {
  display: flex;
  align-items: center;
  gap: 12rpx;
  background: rgba(108, 92, 231, 0.08);
  border: 1rpx solid rgba(108, 92, 231, 0.2);
  border-radius: 16rpx;
  padding: 14rpx 22rpx;
  margin-bottom: 20rpx;
}
.invite-text { font-size: 23rpx; color: #8B7BF5; }

.option-list { display: flex; flex-direction: column; gap: 20rpx; }
.option-item {
  @include glass(0.05);
  border-radius: 22rpx;
  padding: 28rpx 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.28);
  transition: transform 0.15s $ease-out-quart, background 0.15s $ease-out-quart,
    border-color 0.15s $ease-out-quart, box-shadow 0.15s $ease-out-quart;
}
.option-item:active { transform: scale(0.98); }
.option-item.selected {
  border-color: rgba(139, 123, 245, 0.7);
  background: rgba(139, 123, 245, 0.14);
  transform: scale(1.01);
  @include glow($violet, 0.4);
}
.option-text { font-size: 30rpx; color: $text; }
.option-check {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, $violet, $violet-2);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pop 0.28s $spring-soft;
}
@keyframes pop {
  from { transform: scale(0.4); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.check-icon { color: #fff; font-size: 26rpx; font-weight: 700; }

.multi-tip { text-align: right; font-size: 22rpx; color: $text-3; }

.scale-item { padding: 24rpx 32rpx; }
.scale-badge { font-size: 36rpx; margin-right: 20rpx; }

.rating-wrap { display: flex; flex-direction: column; align-items: center; padding: 60rpx 0; }
.rating-stars { display: flex; gap: 24rpx; }
.star { font-size: 72rpx; opacity: 0.3; transition: all 0.2s; }
.star.active { opacity: 1; transform: scale(1.1); }
.rating-hint { margin-top: 30rpx; color: $text-2; font-size: 26rpx; }

.text-input-wrap { margin-top: 20rpx; position: relative; }
.text-input {
  width: 100%;
  min-height: 240rpx;
  @include glass(0.05);
  color: $text;
  border-radius: 24rpx;
  padding: 24rpx;
  box-sizing: border-box;
  font-size: 28rpx;
}
.text-count { position: absolute; bottom: 16rpx; right: 20rpx; font-size: 22rpx; color: $text-3; }

.bottom-bar {
  display: flex;
  gap: 24rpx;
  padding-top: 30rpx;
}
.btn {
  flex: 1;
  border-radius: 44rpx;
  font-size: 30rpx;
  font-weight: 600;
  border: none;
}
.btn::after { border: none; }
.btn-prev { background: rgba(255, 255, 255, 0.08); color: $text-2; }
.btn-next {
  background: linear-gradient(100deg, $violet, $violet-2);
  color: #fff;
  box-shadow: 0 10rpx 40rpx rgba(139, 123, 245, 0.45);
}
.btn-submit {
  background: linear-gradient(100deg, $violet, $violet-2);
  color: #fff;
  box-shadow: 0 10rpx 40rpx rgba(139, 123, 245, 0.45);
}
.btn[disabled] { opacity: 0.5; box-shadow: none; }

.quiz-loading {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}.loading-spinner {
  width: 60rpx;
  height: 60rpx;
  border: 6rpx solid #eee;
  border-top-color: #6C5CE7;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
.loading-text { margin-top: 20rpx; color: #999; font-size: 26rpx; }

/* ===== 人口学前置屏 ===== */
.demo-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48rpx 32rpx calc(48rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
}
.demo-card {
  width: 100%;
  @include glass(0.05);
  border-radius: $r-lg;
  padding: 48rpx 40rpx;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.32);
}
.demo-title { display: block; font-family: $font-serif; font-size: 44rpx; font-weight: 700; color: $text; }
.demo-sub { display: block; margin-top: 16rpx; font-size: 25rpx; line-height: 1.7; color: $text-3; }
.demo-label { display: block; margin: 40rpx 0 18rpx; font-size: 27rpx; font-weight: 600; color: $text-2; }
.demo-opts { display: flex; gap: 20rpx; }
.demo-opt {
  flex: 1;
  text-align: center;
  padding: 26rpx 0;
  font-size: 28rpx;
  color: $text-2;
  border-radius: $r-md;
  background: rgba(255, 255, 255, 0.05);
  border: 1rpx solid $line;
  transition: all 0.15s ease;
}
.demo-opt.on {
  color: #fff;
  border-color: rgba(139, 123, 245, 0.7);
  background: rgba(139, 123, 245, 0.16);
  box-shadow: 0 8rpx 24rpx rgba(113, 112, 255, 0.3);
}
.demo-age {
  width: 100%;
  box-sizing: border-box;
  padding: 26rpx 28rpx;
  font-size: 30rpx;
  color: $text;
  background: rgba(255, 255, 255, 0.05);
  border: 1rpx solid $line;
  border-radius: $r-md;
}
.demo-btn {
  width: 100%;
  height: 92rpx;
  line-height: 92rpx;
  margin-top: 48rpx;
  border-radius: 46rpx;
  font-size: 30rpx;
  font-weight: 600;
  color: #fff;
  border: none;
  background: linear-gradient(100deg, $violet, $violet-2);
  box-shadow: 0 10rpx 40rpx rgba(113, 112, 255, 0.4);
}
.demo-btn::after { border: none; }
.demo-btn.off { background: rgba(255, 255, 255, 0.08); color: $text-4; box-shadow: none; }
.demo-note { display: block; margin-top: 20rpx; text-align: center; font-size: 22rpx; color: $text-4; }
</style>