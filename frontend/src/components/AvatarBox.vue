<template>
  <view
    class="avatar-box"
    :style="{ width: size + 'rpx', height: size + 'rpx', borderRadius: radius + 'rpx' }"
  >
    <image
      v-if="src && !broken"
      :src="src"
      class="avatar-img"
      mode="aspectFill"
      @error="broken = true"
    />
    <app-icon v-else :name="fallbackIcon" :size="Math.round(size * 0.5)" :color="fallbackColor" />
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    src?: string
    size?: number
    radius?: number
    fallbackIcon?: string
    fallbackColor?: string
  }>(),
  { size: 120, radius: 999, fallbackIcon: 'user', fallbackColor: '#F4F4F6' }
)

const broken = ref(false)
// 切换 src（例如换用户）时重置失败态，避免残留兜底图标
watch(
  () => props.src,
  () => {
    broken.value = false
  }
)
</script>

<style scoped>
.avatar-box {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.08);
}
.avatar-img {
  width: 100%;
  height: 100%;
}
</style>
