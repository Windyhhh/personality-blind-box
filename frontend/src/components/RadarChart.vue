<template>
  <view class="chart-wrap" :style="{ width: sizePx + 'px', height: sizePx + 'px' }">
    <canvas :canvas-id="cid" :id="cid" class="chart-canvas" :style="{ width: sizePx + 'px', height: sizePx + 'px' }"></canvas>
  </view>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, watch, computed } from 'vue'

interface Series { name?: string; color: string; data: number[]; baseline?: boolean }

const props = withDefaults(
  defineProps<{ indicators: string[]; series: Series[]; size?: number; max?: number }>(),
  { size: 560, max: 100 }
)

const instance = getCurrentInstance()
// 用实例 uid 保证同页多实例 canvas-id 唯一（修复双雷达冲突）
const cid = 'radar_' + (instance?.uid ?? Math.floor(Math.random() * 1e6))
const sizePx = computed(() => uni.upx2px(props.size))

function rgba(hex: string, a: number) {
  const h = hex.replace('#', '')
  const n = parseInt(h, 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

function draw() {
  const N = props.indicators.length
  if (!N) return
  const ctx: any = uni.createCanvasContext(cid, instance?.proxy)
  const W = sizePx.value
  const cx = W / 2
  const cy = W / 2
  const R = W * 0.32
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N

  // 网格环
  const rings = 4
  for (let r = 1; r <= rings; r++) {
    ctx.beginPath()
    for (let i = 0; i <= N; i++) {
      const rr = (R * r) / rings
      const x = cx + rr * Math.cos(ang(i % N))
      const y = cy + rr * Math.sin(ang(i % N))
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.setStrokeStyle(rgba('#ffffff', 0.08 + r * 0.01))
    ctx.setLineWidth(1)
    ctx.stroke()
  }
  // 轴线
  for (let i = 0; i < N; i++) {
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + R * Math.cos(ang(i)), cy + R * Math.sin(ang(i)))
    ctx.setStrokeStyle(rgba('#ffffff', 0.08))
    ctx.setLineWidth(1)
    ctx.stroke()
  }
  // 轴标签
  ctx.setFontSize(11)
  ctx.setFillStyle('rgba(162,162,173,0.95)')
  for (let i = 0; i < N; i++) {
    const lx = cx + (R + 16) * Math.cos(ang(i))
    const ly = cy + (R + 16) * Math.sin(ang(i))
    const c = Math.cos(ang(i))
    ctx.setTextAlign(c > 0.3 ? 'left' : c < -0.3 ? 'right' : 'center')
    ctx.setTextBaseline('middle')
    ctx.fillText(props.indicators[i], lx, ly)
  }
  // 数据序列
  for (const s of props.series) {
    const isBase = !!s.baseline
    ctx.beginPath()
    for (let i = 0; i < N; i++) {
      const v = Math.max(0, Math.min(1, (s.data[i] ?? 0) / props.max))
      const x = cx + R * v * Math.cos(ang(i))
      const y = cy + R * v * Math.sin(ang(i))
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.setFillStyle(rgba(s.color, isBase ? 0.06 : 0.18))
    ctx.fill()
    // baseline（群体平均）：虚线、低透明、无发光；主序列：实线 + 发光 + 端点
    if (isBase && typeof ctx.setLineDash === 'function') ctx.setLineDash([6, 4])
    ctx.setStrokeStyle(isBase ? rgba(s.color, 0.5) : s.color)
    ctx.setLineWidth(isBase ? 1 : 2)
    if (!isBase) ctx.setShadow(0, 0, 10, s.color)
    ctx.stroke()
    ctx.setShadow(0, 0, 0, 'transparent')
    if (typeof ctx.setLineDash === 'function') ctx.setLineDash([])
    if (!isBase) {
      for (let i = 0; i < N; i++) {
        const v = Math.max(0, Math.min(1, (s.data[i] ?? 0) / props.max))
        ctx.beginPath()
        ctx.arc(cx + R * v * Math.cos(ang(i)), cy + R * v * Math.sin(ang(i)), 3, 0, 2 * Math.PI)
        ctx.setFillStyle(s.color)
        ctx.fill()
      }
    }
  }
  ctx.draw()
}

onMounted(() => setTimeout(draw, 60))
watch(() => props.series, () => setTimeout(draw, 30), { deep: true })
</script>

<style scoped>
.chart-wrap { margin: 0 auto; }
.chart-canvas { display: block; }
</style>
