<template>
  <view
    v-for="(block, i) in blocks"
    :key="i"
    :id="'blk-' + i"
    class="block-wrap reveal js-reveal"
    :style="{ transitionDelay: Math.min(i, 6) * 70 + 'ms' }"
  >
    <rb-hero
      v-if="block.type === 'hero'"
      :block="block"
      :theme-color="themeColor"
      :persona-avatar="personaAvatar"
      :rarity-badge="rarityBadge"
      @avatar-error="$emit('avatar-error')"
      @avatar-tap="$emit('avatar-tap')"
    />
    <rb-quote v-else-if="block.type === 'quote'" :block="block" />
    <rb-tagline v-else-if="block.type === 'tagline'" :block="block" @copy="(t: string) => $emit('copy', t)" />
    <rb-insights v-else-if="block.type === 'insights'" :block="block" />
    <rb-radar v-else-if="block.type === 'radar'" :block="block" :sec-no="secNo(i)" />
    <rb-domain-facets v-else-if="block.type === 'domain_facets'" :block="block" :sec-no="secNo(i)" />
    <rb-compass v-else-if="block.type === 'compass'" :block="block" :sec-no="secNo(i)" />
    <rb-dichotomy v-else-if="block.type === 'dichotomy'" :block="block" :sec-no="secNo(i)" />
    <rb-versus v-else-if="block.type === 'versus'" :block="block" :sec-no="secNo(i)" />
    <rb-funcstack v-else-if="block.type === 'funcstack'" :block="block" :sec-no="secNo(i)" />
    <rb-bar v-else-if="block.type === 'bar'" :block="block" :sec-no="secNo(i)" />
    <rb-text v-else-if="block.type === 'text'" :block="block" :sec-no="secNo(i)" />
    <rb-pair v-else-if="block.type === 'pair'" :block="block" />
    <rb-chips v-else-if="block.type === 'chips'" :block="block" :sec-no="secNo(i)" :theme-color="themeColor" />
    <rb-matches v-else-if="block.type === 'matches'" :block="block" :sec-no="secNo(i)" @invite="$emit('invite')" />
    <rb-text v-else :block="block" />
  </view>
</template>

<script setup lang="ts">
const props = defineProps<{ blocks: any[]; themeColor?: string; personaAvatar?: string; rarityBadge?: any }>()
defineEmits<{
  (e: 'invite'): void
  (e: 'copy', text: string): void
  (e: 'avatar-error'): void
  (e: 'avatar-tap'): void
}>()

/** 报告分节序号：仅统计真正显示序号的块类型，保证序号连续无跳号 */
const NUMBERED = new Set([
  'radar', 'domain_facets', 'compass', 'dichotomy', 'versus', 'funcstack', 'bar', 'text', 'chips', 'matches'
])
function secNo(i: number): string {
  const content = props.blocks || []
  let n = 0
  for (let k = 0; k <= i; k++) {
    if (content[k] && NUMBERED.has(content[k].type)) n++
  }
  return String(n).padStart(2, '0')
}
</script>

<style lang="scss" scoped>
.block-wrap { margin-bottom: 24rpx; }
</style>
