<template>
  <view class="block-tagline">
    <text class="tl-quote">❝</text>
    <text class="tl-text">{{ block.text }}</text>
    <text class="tl-copy" @tap="$emit('copy', block.text)">复制这句 · 去晒 →</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any }>()
defineEmits<{ (e: 'copy', text: string): void }>()
</script>

<style lang="scss" scoped>
.block-tagline {
  position: relative;
  margin-bottom: 24rpx;
  padding: 40rpx 36rpx 32rpx;
  border-radius: 24rpx;
  background: linear-gradient(135deg, rgba(113,112,255,0.16), rgba(217,179,130,0.10));
  border: 1rpx solid rgba(255,255,255,0.10);
  box-shadow: 0 16rpx 48rpx rgba(0,0,0,0.4);
  text-align: center;
}
.tl-quote { display: block; font-family: $font-serif; font-size: 52rpx; line-height: 1; color: rgba(217,179,130,0.6); margin-bottom: 8rpx; }
.tl-text { display: block; font-family: $font-serif; font-size: 40rpx; font-weight: 800; line-height: 1.5; letter-spacing: -0.01em; color: $text; }
.tl-copy { display: inline-block; margin-top: 24rpx; font-size: 24rpx; color: $violet; border: 1rpx solid rgba(113,112,255,0.5); border-radius: 999rpx; padding: 10rpx 28rpx; }
</style>
