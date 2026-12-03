<template>
  <view class="app-icon" :style="{ width: px + 'px', height: px + 'px', color }">
    <!-- #ifdef H5 -->
    <view class="ai-svg" v-html="svg"></view>
    <!-- #endif -->
    <!-- #ifndef H5 -->
    <image :src="dataUri" :style="{ width: px + 'px', height: px + 'px' }" mode="widthFix" />
    <!-- #endif -->
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ICONS } from './icons-data'

const props = withDefaults(
  defineProps<{ name: string; size?: number; color?: string }>(),
  { size: 40, color: 'currentColor' }
)

const px = computed(() => uni.upx2px(props.size))

function svgMarkup(stroke: string) {
  const inner = ICONS[props.name] || ''
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%" ` +
    `fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`
  )
}

const svg = computed(() => svgMarkup('currentColor'))
// 小程序：用 image 承载 svg（stroke 用具体色，默认取传入 color 或浅色）
const dataUri = computed(() => {
  const stroke = props.color === 'currentColor' ? '%23F4F4F6' : encodeURIComponent(props.color)
  const raw = svgMarkup(decodeURIComponent(stroke))
  return 'data:image/svg+xml,' + encodeURIComponent(raw)
})
</script>

<style scoped>
.app-icon { display: inline-flex; align-items: center; justify-content: center; line-height: 0; }
.ai-svg { width: 100%; height: 100%; display: inline-flex; }
.ai-svg :deep(svg) { display: block; }
</style>
