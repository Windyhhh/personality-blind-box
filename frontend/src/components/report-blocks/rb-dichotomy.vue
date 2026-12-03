<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '四维天平' }}</view>
    <view v-for="it in block.items" :key="it.leftCode" class="dc-row">
      <view class="dc-heads">
        <text class="dc-pole" :class="{ 'dc-dom': it.dominantSide === 'left' }">{{ it.leftName }} {{ it.leftPct }}%</text>
        <text class="dc-pole dc-right" :class="{ 'dc-dom': it.dominantSide === 'right' }">{{ it.rightPct }}% {{ it.rightName }}</text>
      </view>
      <view class="dc-track">
        <view class="dc-fill-l" :style="{ width: it.leftPct + '%' }"></view>
        <view class="dc-fill-r" :style="{ width: it.rightPct + '%' }"></view>
      </view>
      <text class="dc-note">{{ it.note }}</text>
    </view>
    <view class="fig-cap">图 · 四维天平 · 每对维度此消彼长，百分比示相对倾向</view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string }>()
</script>

<style lang="scss" scoped>
.dc-row { margin-bottom: 30rpx; }
.dc-heads { display: flex; justify-content: space-between; margin-bottom: 10rpx; }
.dc-pole { font-size: 25rpx; color: $text-3; }
.dc-pole.dc-right { text-align: right; }
.dc-dom { color: $text; font-weight: 700; }
.dc-track { display: flex; height: 20rpx; border-radius: 10rpx; overflow: hidden; background: rgba(255,255,255,0.06); }
.dc-fill-l { height: 100%; background: linear-gradient(90deg, $violet-2, $violet); transition: width 0.7s $ease-out-quart; }
.dc-fill-r { height: 100%; background: linear-gradient(90deg, $gold, $gold-2); transition: width 0.7s $ease-out-quart; }
.dc-note { display: block; margin-top: 10rpx; font-size: 22rpx; color: $text-3; }
</style>
