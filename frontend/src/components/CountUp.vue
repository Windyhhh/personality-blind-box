<template>
  <text ref="rootEl" class="count-up">{{ prefix }}{{ display }}{{ suffix }}</text>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    duration?: number
    decimals?: number
    prefix?: string
    suffix?: string
  }>(),
  { duration: 900, decimals: 0, prefix: '', suffix: '' }
)

function fmt(n: number): string {
  return props.decimals > 0 ? n.toFixed(props.decimals) : String(Math.round(n))
}

const display = ref(fmt(0))
const rootEl = ref<any>(null)

// #ifdef H5
let io: IntersectionObserver | null = null
let raf = 0
let played = false

function animate() {
  if (played) return
  played = true
  const target = Number(props.value) || 0
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || target < 0 || props.duration <= 0) {
    display.value = fmt(target)
    return
  }
  const start = performance.now()
  const dur = props.duration
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur)
    const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
    display.value = fmt(target * eased)
    if (t < 1) raf = requestAnimationFrame(tick)
    else display.value = fmt(target)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  const el = rootEl.value && (rootEl.value.$el || rootEl.value)
  if (typeof IntersectionObserver === 'undefined' || !el) {
    display.value = fmt(Number(props.value) || 0)
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          animate()
          io && io.disconnect()
        }
      }
    },
    { threshold: 0.3 }
  )
  io.observe(el)
})
watch(
  () => props.value,
  () => {
    played = false
    animate()
  }
)
onBeforeUnmount(() => {
  if (io) io.disconnect()
  if (raf) cancelAnimationFrame(raf)
})
// #endif

// #ifndef H5
onMounted(() => (display.value = fmt(Number(props.value) || 0)))
watch(
  () => props.value,
  () => (display.value = fmt(Number(props.value) || 0))
)
// #endif
</script>

<style scoped>
.count-up { font: inherit; color: inherit; }
</style>
