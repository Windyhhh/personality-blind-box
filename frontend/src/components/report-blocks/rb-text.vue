<template>
  <view class="block-card">
    <view class="block-title" v-if="block.title">
      <text class="sec-no">{{ secNo }}</text>{{ block.title }}
    </view>
    <view :class="['rt-body', collapsible && !open ? 'rt-collapsed' : '']">
      <text class="block-text">{{ block.content }}</text>
      <view v-if="collapsible && !open" class="rt-fade"></view>
    </view>
    <view v-if="collapsible" class="rt-toggle" @tap="open = !open">
      {{ open ? '收起 ▴' : '展开全文 ▾' }}
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{ block: any; secNo?: string }>()
const open = ref(false)

/** 元信息类块（可信度/方法论/免责）默认折叠；个人叙事保持展开 */
const META_RE = /可信度|如何理解|参照|关于科学|关于这份|说明|温馨提示|免责/
const collapsible = computed(
  () => props.block?.collapsible === true || META_RE.test(String(props.block?.title || ''))
)
</script>

<style lang="scss" scoped>
.rt-body { position: relative; }
.rt-collapsed {
  max-height: 132rpx;
  overflow: hidden;
}
.rt-fade {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 72rpx;
  background: linear-gradient(180deg, rgba(20, 20, 28, 0), rgba(20, 20, 28, 0.9));
  pointer-events: none;
}
.rt-toggle {
  margin-top: 16rpx;
  font-size: 24rpx;
  color: $gold;
  letter-spacing: 0.04em;
}
.rt-toggle:active { opacity: 0.7; }
</style>
