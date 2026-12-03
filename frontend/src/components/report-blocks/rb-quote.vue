<template>
  <view class="block-quote">
    <text class="quote-mark">“</text>
    <text class="quote-text">{{ block.text }}</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any }>()
</script>

<style lang="scss" scoped>
.block-quote {
  position: relative;
  margin: 8rpx 0 28rpx;
  padding: 24rpx 32rpx 24rpx 40rpx;
  border-left: 4rpx solid $gold;
  background: linear-gradient(90deg, rgba(217, 179, 130, 0.08), rgba(217, 179, 130, 0));
  border-radius: 0 16rpx 16rpx 0;
}
.quote-mark {
  font-family: $font-serif;
  font-size: 64rpx;
  line-height: 1;
  color: rgba(217, 179, 130, 0.5);
  margin-right: 8rpx;
  vertical-align: -20rpx;
}
.quote-text { font-family: $font-serif; font-style: italic; font-size: 30rpx; line-height: 1.7; color: $text; letter-spacing: 0.02em; }
</style>
