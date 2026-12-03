<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '认知功能栈' }}</view>
    <view v-for="(f, idx) in block.items" :key="f.code" class="fs-row" :class="'fs-' + idx">
      <text class="fs-badge">{{ f.code }}</text>
      <view class="fs-main">
        <view class="fs-head"><text class="fs-level">{{ f.level }}</text><text class="fs-name">{{ f.name }}</text></view>
        <text class="fs-desc">{{ f.desc }}</text>
      </view>
    </view>
    <text class="fig-cap">基于荣格认知功能理论 · 越靠上越主导</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string }>()
</script>

<style lang="scss" scoped>
.fs-row { display: flex; align-items: flex-start; gap: 20rpx; padding: 20rpx; border-radius: 16rpx; margin-bottom: 14rpx; background: rgba(255,255,255,0.03); }
.fs-badge { flex-shrink: 0; width: 72rpx; height: 72rpx; border-radius: 16rpx; display: flex; align-items: center; justify-content: center; font-family: $font-serif; font-size: 32rpx; font-weight: 800; color: #1a1420; }
.fs-0 .fs-badge { background: linear-gradient(135deg, #F0D9B5, $gold); }
.fs-1 .fs-badge { background: linear-gradient(135deg, rgba(217,179,130,0.75), rgba(217,179,130,0.5)); }
.fs-2 .fs-badge { background: rgba(113,112,255,0.35); color: #E6E5FF; }
.fs-3 .fs-badge { background: rgba(255,255,255,0.10); color: $text-2; }
.fs-main { flex: 1; }
.fs-head { display: flex; align-items: baseline; gap: 14rpx; }
.fs-level { font-size: 22rpx; color: $text-3; }
.fs-name { font-size: 28rpx; font-weight: 700; color: $text; }
.fs-desc { display: block; margin-top: 6rpx; font-size: 24rpx; line-height: 1.6; color: $text-2; }
</style>
