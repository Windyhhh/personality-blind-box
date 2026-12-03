<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '人格罗盘' }}</view>
    <compass :x="Number(block.x)" :y="Number(block.y)" :labels="block.labels" :quadrant="block.quadrant" :size="520" />
    <view class="fig-cap">你在"任务↔人本 / 外放↔沉稳"两轴上的位置</view>
  </view>
</template>

<script setup lang="ts">
import Compass from '@/components/Compass.vue'
defineProps<{ block: any; secNo?: string }>()
</script>
