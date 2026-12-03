<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '详细分析' }}</view>
    <view v-for="item in block.items" :key="item.label" class="bar-row">
      <text class="bar-name">{{ item.label }}</text>
      <view class="bar-track">
        <view class="bar-fill" :style="{ width: item.value + '%' }"></view>
      </view>
      <text class="bar-val">{{ item.value }}%</text>
    </view>
    <view class="fig-cap">图 · {{ block.title || '详细分析' }} · 数值为各项相对得分（0–100）</view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string }>()
</script>

<style lang="scss" scoped>
.bar-row { display: flex; align-items: center; margin-bottom: 16rpx; }
.bar-name { width: 160rpx; font-size: 24rpx; color: $text-2; }
.bar-track { flex: 1; height: 16rpx; background: rgba(255,255,255,0.08); border-radius: 8rpx; overflow: hidden; }
.bar-fill { height: 100%; background: linear-gradient(90deg, $gold-2, $gold); border-radius: 8rpx; transition: width 0.5s ease; }
.bar-val { width: 80rpx; text-align: right; font-size: 24rpx; color: $gold; font-weight: 600; }
</style>
