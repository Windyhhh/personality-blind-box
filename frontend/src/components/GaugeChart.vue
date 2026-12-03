<template>
  <view class="chart-wrap" :style="{ width: sizePx + 'px', height: sizePx + 'px' }">
    <canvas :canvas-id="cid" :id="cid" class="chart-canvas" :style="{ width: sizePx + 'px', height: sizePx + 'px' }"></canvas>
  </view>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, watch, computed } from 'vue'

const props = withDefaults(
  defineProps<{ value: number; label?: string; color?: string; size?: number; max?: number }>(),
  { label: '', color: '#D9B382', size: 460, max: 100 }
)

let counter = 0
const cid = 'gauge_' + Math.floor(counter++) + '_' + (props.size || 460)
const instance = getCurrentInstance()
const sizePx = computed(() => uni.upx2px(props.size))

function draw() {
  const ctx: any = uni.createCanvasContext(cid, instance?.proxy)
  const W = sizePx.value
  const cx = W / 2
  const cy = W / 2 + W * 0.06
  const R = W * 0.36
  const start = Math.PI * 0.75
  const total = Math.PI * 1.5
  const ratio = Math.max(0, Math.min(1, props.value / props.max))

  // 底弧
  ctx.beginPath()
  ctx.setLineWidth(W * 0.055)
  ctx.setLineCap('round')
  ctx.setStrokeStyle('rgba(255,255,255,0.08)')
  ctx.arc(cx, cy, R, start, start + total, false)
  ctx.stroke()

  // 刻度点
  for (let i = 0; i <= 10; i++) {
    const a = start + (total * i) / 10
    const x1 = cx + (R - W * 0.09) * Math.cos(a)
    const y1 = cy + (R - W * 0.09) * Math.sin(a)
    ctx.beginPath()
    ctx.arc(x1, y1, 1.5, 0, 2 * Math.PI)
    ctx.setFillStyle('rgba(255,255,255,0.25)')
    ctx.fill()
  }

  // 进度弧（渐变 + 辉光）
  const grad = ctx.createLinearGradient(cx - R, cy, cx + R, cy)
  grad.addColorStop(0, '#8B7BF5')
  grad.addColorStop(1, props.color)
  ctx.beginPath()
  ctx.setLineWidth(W * 0.055)
  ctx.setLineCap('round')
  ctx.setStrokeStyle(grad)
  ctx.setShadow(0, 0, 14, props.color)
  ctx.arc(cx, cy, R, start, start + total * ratio, false)
  ctx.stroke()
  ctx.setShadow(0, 0, 0, 'transparent')

  // 中心大数字
  ctx.setFontSize(W * 0.22)
  ctx.setFillStyle(props.color)
  ctx.setTextAlign('center')
  ctx.setTextBaseline('middle')
  ctx.fillText(String(Math.round(props.value)), cx, cy - W * 0.02)
  // 标签
  if (props.label) {
    ctx.setFontSize(W * 0.06)
    ctx.setFillStyle('rgba(162,162,173,0.95)')
    ctx.fillText(props.label, cx, cy + W * 0.16)
  }
  ctx.draw()
}

onMounted(() => setTimeout(draw, 60))
watch(() => props.value, () => setTimeout(draw, 30))
</script>

<style scoped>
.chart-wrap { margin: 0 auto; }
.chart-canvas { display: block; }
</style>
