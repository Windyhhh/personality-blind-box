<template>
  <view class="block-card rb-insights">
    <view class="block-title" v-if="block.title">
      <text class="title-dot"></text>{{ block.title }}
    </view>
    <view v-for="(it, i) in block.items" :key="i" class="ins-row">
      <view class="ins-icon" :class="'ik-' + it.kind">
        <app-icon :name="iconOf(it.kind)" :size="34" :color="colorOf(it.kind)" />
      </view>
      <view class="ins-main">
        <text class="ins-eyebrow">{{ it.label }}</text>
        <text class="ins-head">{{ it.head }}</text>
        <text class="ins-desc">{{ it.desc }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any }>()

const ICONS: Record<string, string> = { peak: 'flame', gift: 'sparkles', growth: 'sprout' }
const COLORS: Record<string, string> = { peak: '#D9B382', gift: '#D9B382', growth: '#8B7BF5' }
function iconOf(kind: string) {
  return ICONS[kind] || 'sparkles'
}
function colorOf(kind: string) {
  return COLORS[kind] || '#D9B382'
}
</script>

<style lang="scss" scoped>
.ins-row {
  display: flex;
  align-items: flex-start;
  gap: 22rpx;
  padding: 22rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}
.ins-row:last-child { border-bottom: none; }
.ins-icon {
  flex-shrink: 0;
  width: 68rpx;
  height: 68rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ik-peak, .ik-gift { background: rgba(217, 179, 130, 0.14); }
.ik-growth { background: rgba(139, 123, 245, 0.14); }
.ins-main { flex: 1; min-width: 0; }
.ins-eyebrow {
  display: inline-block;
  font-size: 20rpx;
  letter-spacing: 0.16em;
  color: $text-3;
}
.ins-head {
  display: block;
  margin-top: 6rpx;
  font-size: 30rpx;
  font-weight: 700;
  color: $text;
}
.ins-desc {
  display: block;
  margin-top: 8rpx;
  font-size: 25rpx;
  line-height: 1.6;
  color: $text-2;
}
</style>
