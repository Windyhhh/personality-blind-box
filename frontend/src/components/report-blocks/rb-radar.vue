<template>
  <view class="block-card">
    <view class="block-title"><text class="sec-no">{{ secNo }}</text>{{ block.title || '维度画像' }}</view>
    <radar-chart :indicators="radarNames(block)" :series="radarSeries(block)" :size="560" />
    <view class="radar-legend">
      <text class="lg-item"><text class="lg-dot lg-you"></text>你</text>
      <text class="lg-item"><text class="lg-dot lg-avg"></text>群体平均</text>
    </view>
    <view class="fig-cap">图 1 · 维度画像 · 数值越高代表该倾向越强</view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ block: any; secNo?: string }>()

const DIM_NAMES: Record<string, string> = {
  openness: '开放性', conscientiousness: '尽责性', extraversion: '外向性', agreeableness: '宜人性', neuroticism: '神经质',
  E: '外向(E)', I: '内向(I)', S: '实感(S)', N: '直觉(N)', T: '思考(T)', F: '情感(F)', J: '判断(J)', P: '感知(P)',
  psych_age: '心理年龄', secure: '安全型', anxious: '焦虑型', avoidant: '回避型', fearful: '恐惧型',
  red: '红色', yellow: '黄色', blue: '蓝色', green: '绿色',
  analytical: '分析型', intuitive: '直觉型', decisive: '果断型', collaborative: '协商型'
}
function dimName(code: string) {
  return DIM_NAMES[code] || code
}

const MBTI_PAIRS = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']]
function isMbtiBlock(block: any): boolean {
  const keys: string[] = block?.dimensions || []
  return keys.length > 0 && keys.every((k) => k.length === 1 && 'EISNTFJP'.includes(k))
}
function radarData(block: any): { names: string[]; data: number[] } {
  if (isMbtiBlock(block)) {
    const vals = block.values || {}
    const dims: string[] = []
    const data: number[] = []
    for (const [a, b] of MBTI_PAIRS) {
      const va = vals[a]
      const vb = vals[b]
      const pa = va != null ? Number(va) : vb != null ? 100 - Number(vb) : 50
      dims.push(a, b)
      data.push(pa, 100 - pa)
    }
    return { names: dims.map(dimName), data }
  }
  const dims: string[] = block?.dimensions || []
  const nm = (d: string) => block?.names?.[d] || dimName(d)
  return { names: dims.map(nm), data: dims.map((d) => Number(block.values?.[d] ?? 50)) }
}
function radarNames(block: any): string[] {
  return radarData(block).names
}
function radarSeries(block: any) {
  const d = radarData(block)
  const baseline: number[] = Array.isArray(block?.baseline) ? block.baseline : d.data.map(() => 50)
  return [
    { name: '你', color: '#7170FF', data: d.data },
    { name: '群体平均', color: '#8A8F98', baseline: true, data: baseline }
  ]
}
</script>

<style lang="scss" scoped>
.radar-legend { display: flex; justify-content: center; gap: 32rpx; margin-top: 8rpx; }
.lg-item { display: inline-flex; align-items: center; font-size: 22rpx; color: $text-3; }
.lg-dot { width: 18rpx; height: 18rpx; border-radius: 50%; margin-right: 10rpx; }
.lg-you { background: #7170FF; }
.lg-avg { background: #8A8F98; }
</style>
