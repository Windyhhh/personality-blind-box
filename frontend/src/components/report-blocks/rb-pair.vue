<template>
  <view class="block-card pair-card">
    <text>{{ block.text }}</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any }>()
</script>

<style lang="scss" scoped>
.pair-card { background: rgba(139, 123, 245, 0.1); border: 1rpx solid rgba(139, 123, 245, 0.3); color: $text-2; }
</style>
