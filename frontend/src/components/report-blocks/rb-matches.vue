<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '最佳匹配' }}</view>
    <view class="match-row">
      <view v-for="m in block.items" :key="m.type" class="match-chip" @tap="$emit('invite')">
        <text v-if="isMbtiCode(m.type)" class="mc-type">{{ m.type }}</text>
        <text class="mc-name" :class="{ 'mc-name-lg': !isMbtiCode(m.type) }">{{ m.name }}</text>
        <text class="mc-heart">♥</text>
      </view>
    </view>
    <view class="match-hint" @tap="$emit('invite')">叫上 TA 一起测，看看你俩的契合度有多高 →</view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string }>()
defineEmits<{ (e: 'invite'): void }>()
function isMbtiCode(t: string): boolean {
  return /^[EI][NS][TF][JP]$/.test(String(t || ''))
}
</script>

<style lang="scss" scoped>
.match-row { display: flex; gap: 16rpx; flex-wrap: wrap; }
.match-chip {
  flex: 1;
  min-width: 180rpx;
  position: relative;
  background: rgba(113, 112, 255, 0.10);
  border: 1rpx solid rgba(113, 112, 255, 0.35);
  border-radius: 16rpx;
  padding: 24rpx 20rpx;
  text-align: center;
}
.mc-type { display: block; font-family: $font-serif; font-size: 40rpx; font-weight: 800; color: $violet; }
.mc-name { display: block; font-size: 24rpx; color: $text-2; margin-top: 6rpx; }
.mc-name-lg { font-family: $font-serif; font-size: 36rpx; font-weight: 800; color: $violet; margin-top: 0; }
.mc-heart { position: absolute; top: 12rpx; right: 16rpx; font-size: 24rpx; color: $gold; }
.match-hint { margin-top: 18rpx; font-size: 22rpx; color: $text-3; text-align: center; }
</style>
