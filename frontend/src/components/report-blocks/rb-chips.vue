<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '关键词' }}</view>
    <view class="chip-row">
      <text v-for="c in block.items" :key="c" class="chip-tag" :style="{ color: themeColor, borderColor: themeColor + '55' }">{{ c }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string; themeColor?: string }>()
</script>

<style lang="scss" scoped>
.chip-row { display: flex; flex-wrap: wrap; gap: 16rpx; }
.chip-tag {
  font-size: 24rpx;
  padding: 10rpx 24rpx;
  border-radius: 999rpx;
  border: 1rpx solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
}
</style>
