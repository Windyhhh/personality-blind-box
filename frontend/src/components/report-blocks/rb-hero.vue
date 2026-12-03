<template>
  <view class="block-hero" :style="{ boxShadow: '0 20rpx 60rpx ' + themeColor + '40' }">
    <view class="orb float" :style="{ width: '240rpx', height: '240rpx', top: '-70rpx', right: '-50rpx', background: themeColor + '40' }"></view>
    <view class="orb float-2" :style="{ width: '170rpx', height: '170rpx', bottom: '-50rpx', left: '-40rpx', background: 'rgba(217,179,130,0.20)' }"></view>
    <view class="hero-decor hd-1" :style="{ background: themeColor + '55' }"></view>
    <view class="hero-decor hd-2"></view>
    <view class="mono-cap hero-eyebrow">PERSONALITY REPORT</view>
    <image v-if="personaAvatar" class="hero-avatar" :src="personaAvatar" mode="aspectFit" @error="$emit('avatar-error')" @tap="$emit('avatar-tap')" :style="{ borderColor: themeColor, boxShadow: '0 0 30rpx ' + themeColor + '80' }" />
    <view class="hero-label">{{ block.label }}</view>
    <view class="hero-subtitle">{{ block.subtitle }}</view>
    <view v-if="rarityBadge" class="rarity-badge scale-in" :class="'rb-' + rarityBadge.tierKey">
      <text class="rb-star">✦</text>
      <text class="rb-tier">{{ rarityBadge.tier }}</text>
      <text class="rb-pct">超越 <count-up :value="rarityBadge.beat" suffix="%" /> 的人</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import CountUp from '@/components/CountUp.vue'
defineProps<{ block: any; themeColor?: string; personaAvatar?: string; rarityBadge?: any }>()
defineEmits<{ (e: 'avatar-error'): void; (e: 'avatar-tap'): void }>()
</script>
<!-- __APPEND_HERO_STYLE__ -->
<style lang="scss" scoped>
.block-hero {
  position: relative;
  background: radial-gradient(600rpx 400rpx at 30% 0%, rgba(139, 123, 245, 0.35), transparent 60%),
    radial-gradient(500rpx 400rpx at 100% 100%, rgba(217, 179, 130, 0.18), transparent 55%),
    rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: $radius;
  padding: 90rpx 40rpx;
  text-align: center;
  color: $text;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.5);
}
.hero-decor { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.06); filter: blur(10rpx); }
.hd-1 { width: 160rpx; height: 160rpx; top: -40rpx; right: -30rpx; }
.hd-2 { width: 80rpx; height: 80rpx; bottom: 20rpx; left: 40rpx; }
.hero-label {
  position: relative;
  z-index: 1;
  font-family: $font-serif;
  letter-spacing: -0.02em;
  font-size: 84rpx;
  font-weight: 800;
  color: $text;
}
.hero-subtitle { position: relative; z-index: 1; margin-top: 16rpx; font-size: 28rpx; color: $text-2; }
.hero-avatar { position: relative; z-index: 1; width: 200rpx; height: 200rpx; margin: 0 auto 20rpx; display: block; border-radius: 50%; border: 3rpx solid transparent; }
.hero-eyebrow { position: relative; z-index: 1; margin-bottom: 24rpx; }
.rarity-badge {
  display: inline-flex;
  align-items: center;
  gap: 10rpx;
  margin-top: 20rpx;
  padding: 12rpx 28rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 700;
  border: 1rpx solid rgba(255, 255, 255, 0.18);
}
.rb-star { font-size: 26rpx; }
.rb-tier { letter-spacing: 0.04em; }
.rb-pct { font-weight: 500; font-size: 22rpx; opacity: 0.85; }
.rb-ssr { background: linear-gradient(100deg, rgba(217,179,130,0.30), rgba(113,112,255,0.30)); color: #F0D9B5; box-shadow: 0 0 24rpx rgba(217,179,130,0.45); }
.rb-sr { background: linear-gradient(100deg, rgba(113,112,255,0.26), rgba(113,112,255,0.10)); color: #C9C7FF; box-shadow: 0 0 18rpx rgba(113,112,255,0.4); }
.rb-r { background: rgba(255,255,255,0.06); color: $text-2; }
</style>

