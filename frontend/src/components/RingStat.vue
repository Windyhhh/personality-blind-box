<template>
  <view class="ring-stat">
    <canvas :canvas-id="cid" :id="cid" class="ring-canvas" :style="{ width: sizePx + 'px', height: sizePx + 'px' }"></canvas>
    <text class="ring-label">{{ label }}</text>
  </view>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, watch, computed } from 'vue'

const props = withDefaults(
  defineProps<{ value: number; label?: string; color?: string; size?: number; max?: number }>(),
  { label: '', color: '#8B7BF5', size: 180, max: 100 }
)

let counter = 0
const cid = 'ring_' + Math.floor(counter++) + '_' + (props.size || 180)
const instance = getCurrentInstance()
const sizePx = computed(() => uni.upx2px(props.size))

function draw() {
  const ctx: any = uni.createCanvasContext(cid, instance?.proxy)
  const W = sizePx.value
  const c = W / 2
  const R = W * 0.38
  const lw = W * 0.09
  const start = -Math.PI / 2
  const ratio = Math.max(0, Math.min(1, props.value / props.max))

  ctx.beginPath()
  ctx.setLineWidth(lw)
  ctx.setStrokeStyle('rgba(255,255,255,0.08)')
  ctx.arc(c, c, R, 0, 2 * Math.PI)
  ctx.stroke()

  ctx.beginPath()
  ctx.setLineWidth(lw)
  ctx.setLineCap('round')
  ctx.setStrokeStyle(props.color)
  ctx.setShadow(0, 0, 10, props.color)
  ctx.arc(c, c, R, start, start + 2 * Math.PI * ratio, false)
  ctx.stroke()
  ctx.setShadow(0, 0, 0, 'transparent')

  ctx.setFontSize(W * 0.28)
  ctx.setFillStyle('#F4F4F6')
  ctx.setTextAlign('center')
  ctx.setTextBaseline('middle')
  ctx.fillText(String(Math.round(props.value)), c, c)
  ctx.draw()
}

onMounted(() => setTimeout(draw, 60))
watch(() => props.value, () => setTimeout(draw, 30))
</script>

<style scoped>
.ring-stat { display: flex; flex-direction: column; align-items: center; }
.ring-canvas { display: block; }
.ring-label { margin-top: 12rpx; font-size: 24rpx; color: #A2A2AD; }
</style>
