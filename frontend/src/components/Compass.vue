<template>
  <view class="compass">
    <canvas :canvas-id="cid" :id="cid" class="compass-canvas" :style="{ width: sizePx + 'px', height: sizePx + 'px' }"></canvas>
    <text v-if="quadrant" class="compass-quadrant">{{ quadrant }}</text>
  </view>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, watch, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    x: number
    y: number
    labels?: Record<string, string>
    quadrant?: string
    size?: number
  }>(),
  { labels: () => ({ top: '上', bottom: '下', left: '左', right: '右' }), quadrant: '', size: 520 }
)

let counter = 0
const cid = 'compass_' + Math.floor(counter++) + '_' + (props.size || 520)
const instance = getCurrentInstance()
const sizePx = computed(() => uni.upx2px(props.size))

function draw() {
  const ctx: any = uni.createCanvasContext(cid, instance?.proxy)
  const W = sizePx.value
  const c = W / 2
  const R = W * 0.36
  // 背景圆
  ctx.setFillStyle('rgba(255,255,255,0.02)')
  ctx.beginPath(); ctx.arc(c, c, R, 0, 2 * Math.PI); ctx.fill()
  // 同心环
  ctx.setStrokeStyle('rgba(255,255,255,0.10)')
  ctx.setLineWidth(1)
  for (const ratio of [0.33, 0.66, 1]) {
    ctx.beginPath(); ctx.arc(c, c, R * ratio, 0, 2 * Math.PI); ctx.stroke()
  }
  // 十字轴
  ctx.setStrokeStyle('rgba(255,255,255,0.14)')
  ctx.beginPath(); ctx.moveTo(c - R, c); ctx.lineTo(c + R, c); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(c, c - R); ctx.lineTo(c, c + R); ctx.stroke()
  // 轴标签
  ctx.setFillStyle('#8A8F98')
  ctx.setFontSize(W * 0.05)
  ctx.setTextAlign('center')
  ctx.setTextBaseline('middle')
  ctx.fillText(props.labels.top || '', c, c - R - W * 0.05)
  ctx.fillText(props.labels.bottom || '', c, c + R + W * 0.05)
  ctx.setTextAlign('right'); ctx.fillText(props.labels.left || '', c - R - W * 0.02, c)
  ctx.setTextAlign('left'); ctx.fillText(props.labels.right || '', c + R + W * 0.02, c)
  // 定位点（y 向上为正）
  const px = c + Math.max(-1, Math.min(1, props.x)) * R
  const py = c - Math.max(-1, Math.min(1, props.y)) * R
  // 连接线
  ctx.setStrokeStyle('rgba(113,112,255,0.5)')
  ctx.setLineWidth(2)
  ctx.beginPath(); ctx.moveTo(c, c); ctx.lineTo(px, py); ctx.stroke()
  // 光点
  ctx.setFillStyle('#7170FF')
  ctx.setShadow(0, 0, 16, '#7170FF')
  ctx.beginPath(); ctx.arc(px, py, W * 0.028, 0, 2 * Math.PI); ctx.fill()
  ctx.setShadow(0, 0, 0, 'transparent')
  ctx.draw()
}

onMounted(() => setTimeout(draw, 60))
watch(() => [props.x, props.y], () => setTimeout(draw, 30))
</script>

<style scoped>
.compass { display: flex; flex-direction: column; align-items: center; }
.compass-canvas { display: block; }
.compass-quadrant {
  margin-top: 16rpx; font-size: 26rpx; font-weight: 700; color: #7170FF;
  padding: 8rpx 24rpx; border: 1rpx solid rgba(113,112,255,0.4); border-radius: 999rpx;
}
</style>
