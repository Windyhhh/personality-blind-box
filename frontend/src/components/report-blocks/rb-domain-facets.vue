<template>
  <view class="block-card">
    <view class="block-title">
      <text class="sec-no">{{ secNo }}</text>{{ block.name }}
      <text class="df-level" :class="'lv-' + block.level">{{ levelText(block.level) }}</text>
    </view>

    <!-- domain 概览：大号百分位 + T 分 -->
    <view class="df-head">
      <view class="df-metric">
        <text class="df-pct">{{ block.pct }}<text class="df-unit">{{ hasT ? '%' : '' }}</text></text>
        <text class="df-metric-cap">{{ hasT ? '人群百分位' : '相对位置' }}</text>
      </view>
      <view v-if="hasT" class="df-metric df-metric-t">
        <text class="df-t">T {{ block.t }}</text>
        <text class="df-metric-cap">标准分（均值50）</text>
      </view>
    </view>
    <text class="df-summary">{{ block.summary }}</text>

    <!-- 6 个 facet 横条 -->
    <view class="df-facets">
      <view v-for="f in block.facets" :key="f.code" class="df-facet">
        <view class="df-facet-top">
          <text class="df-facet-name">{{ f.name }}</text>
          <text class="df-facet-pct" :class="'lv-' + f.level">{{ f.pct }}{{ hasT ? '%' : '' }}</text>
        </view>
        <view class="df-track">
          <view class="df-fill" :class="'fill-' + f.level" :style="{ width: clamp(f.pct) + '%' }"></view>
        </view>
        <text v-if="f.desc" class="df-facet-desc">{{ f.desc }}</text>
      </view>
    </view>

    <view class="fig-cap">
      图 · {{ block.name }} 及 6 个细分面 · {{ hasT ? '数值为人群百分位' : '数值为本测内相对位置' }}
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ block: any; secNo?: string }>()

/** 有 T 分（>0）即为常模模式；降级模式 t=0 */
const hasT = computed(() => Number(props.block?.t) > 0)

function levelText(level: string): string {
  return level === 'high' ? '偏高' : level === 'low' ? '偏低' : '中等'
}
function clamp(v: number): number {
  return Math.max(0, Math.min(100, Number(v) || 0))
}
</script>

<style lang="scss" scoped>
.df-level {
  margin-left: auto;
  font-size: 22rpx;
  font-weight: 600;
  padding: 2rpx 16rpx;
  border-radius: 999rpx;
}
.lv-high { color: $gold; }
.lv-low { color: $violet-lite; }
.lv-mid, .lv-average { color: $text-3; }
.df-level.lv-high { background: rgba(217, 179, 130, 0.14); }
.df-level.lv-low { background: rgba(139, 123, 245, 0.14); }
.df-level.lv-mid, .df-level.lv-average { background: rgba(255, 255, 255, 0.06); color: $text-2; }

.df-head { display: flex; gap: 48rpx; align-items: flex-end; margin-bottom: 12rpx; }
.df-metric { display: flex; flex-direction: column; }
.df-pct { font-size: 64rpx; font-weight: 800; color: $text-1; line-height: 1; font-family: 'JetBrains Mono', ui-monospace, monospace; }
.df-unit { font-size: 28rpx; font-weight: 600; color: $text-3; }
.df-t { font-size: 36rpx; font-weight: 700; color: $text-2; font-family: 'JetBrains Mono', ui-monospace, monospace; }
.df-metric-cap { font-size: 20rpx; color: $text-4; margin-top: 6rpx; }

.df-summary { display: block; font-size: 26rpx; line-height: 1.7; color: $text-2; margin: 16rpx 0 8rpx; white-space: pre-line; }

.df-facets { margin-top: 20rpx; }
.df-facet { margin-bottom: 22rpx; }
.df-facet-top { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 8rpx; }
.df-facet-name { font-size: 26rpx; color: $text-1; font-weight: 600; }
.df-facet-pct { font-size: 24rpx; font-weight: 700; font-family: 'JetBrains Mono', ui-monospace, monospace; }
.df-track { height: 12rpx; background: rgba(255, 255, 255, 0.08); border-radius: 6rpx; overflow: hidden; }
.df-fill { height: 100%; border-radius: 6rpx; transition: width 0.5s ease; }
.fill-high { background: linear-gradient(90deg, $gold-2, $gold); }
.fill-low { background: linear-gradient(90deg, $violet-2, $violet-lite); }
.fill-mid, .fill-average { background: rgba(255, 255, 255, 0.28); }
.df-facet-desc { display: block; font-size: 22rpx; color: $text-3; margin-top: 6rpx; line-height: 1.5; }
</style>
