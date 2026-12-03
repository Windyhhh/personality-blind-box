<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>天赋 &amp; 成长边界</view>
    <view class="vs-heads">
      <text class="vs-tag vs-tag-l">✦ {{ block.left.title }}</text>
      <text class="vs-tag vs-tag-r">{{ block.right.title }} ◇</text>
    </view>
    <view class="vs-chips">
      <view class="vs-side">
        <text v-for="t in block.left.items" :key="'l' + traitName(t)" class="vs-chip vs-chip-l">{{ traitName(t) }}</text>
      </view>
      <view class="vs-side vs-side-r">
        <text v-for="t in block.right.items" :key="'r' + traitName(t)" class="vs-chip vs-chip-r">{{ traitName(t) }}</text>
      </view>
    </view>
    <view class="vs-detail">
      <view v-for="t in block.left.items" :key="'ld' + traitName(t)" class="vs-line vs-line-l">
        <text class="vs-name">{{ traitName(t) }}</text><text v-if="traitDesc(t)" class="vs-desc"> —— {{ traitDesc(t) }}</text>
      </view>
      <view v-for="t in block.right.items" :key="'rd' + traitName(t)" class="vs-line vs-line-r">
        <text class="vs-name">{{ traitName(t) }}</text><text v-if="traitDesc(t)" class="vs-desc"> —— {{ traitDesc(t) }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string }>()
function traitName(t: any): string {
  return typeof t === 'string' ? t : t?.name || ''
}
function traitDesc(t: any): string {
  return typeof t === 'string' ? '' : t?.desc || ''
}
</script>

<style lang="scss" scoped>
.vs-heads { display: flex; gap: 16rpx; margin-bottom: 16rpx; }
.vs-tag { flex: 1; text-align: center; font-size: 26rpx; font-weight: 700; padding: 12rpx 0; border-radius: 12rpx; }
.vs-tag-l { color: $gold; background: rgba(217,179,130,0.14); }
.vs-tag-r { color: $text-2; background: rgba(255,255,255,0.06); }
.vs-chips { display: flex; gap: 16rpx; margin-bottom: 20rpx; }
.vs-side { flex: 1; display: flex; flex-wrap: wrap; gap: 12rpx; align-content: flex-start; }
.vs-side-r { justify-content: flex-end; }
.vs-chip { font-size: 22rpx; padding: 8rpx 18rpx; border-radius: 999rpx; }
.vs-chip-l { color: $gold; border: 1rpx solid rgba(217,179,130,0.5); }
.vs-chip-r { color: $text-3; border: 1rpx solid rgba(255,255,255,0.14); }
.vs-detail { border-top: 1rpx solid rgba(255,255,255,0.06); padding-top: 18rpx; }
.vs-line { font-size: 25rpx; line-height: 1.7; padding-left: 20rpx; margin-bottom: 12rpx; border-left: 4rpx solid transparent; }
.vs-line-l { border-left-color: rgba(217,179,130,0.7); }
.vs-line-r { border-left-color: rgba(255,255,255,0.18); }
.vs-name { color: $text; font-weight: 700; }
.vs-desc { color: $text-2; }
</style>
