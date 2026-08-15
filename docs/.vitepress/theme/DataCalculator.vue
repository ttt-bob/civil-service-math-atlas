<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'

type Mode = 'growth' | 'base' | 'current' | 'share' | 'annual' | 'forecast'

const mode = ref<Mode>('growth')
const values = reactive({ a: '120', b: '100', rate: '20', years: '3', part: '36', total: '240' })

const definitions: Record<Mode, { title: string; fields: [string, keyof typeof values, string][]; formula: string; boundary: string }> = {
  growth: { title: '增长率与增长量', fields: [['现期量 A', 'a', '例如 120'], ['基期量 B', 'b', '例如 100']], formula: '增长量 = A − B；增长率 = (A − B) ÷ B', boundary: '基期量不能为 0；正负号表示增长或下降。' },
  base: { title: '由现期反推基期', fields: [['现期量 A', 'a', '例如 120'], ['增长率 r（%）', 'rate', '例如 20']], formula: '基期量 = A ÷ (1 + r)', boundary: '增长率必须大于 −100%，否则不存在有限且同口径的正基期量。' },
  current: { title: '由基期推算现期', fields: [['基期量 B', 'b', '例如 100'], ['增长率 r（%）', 'rate', '例如 20']], formula: '现期量 = B × (1 + r)', boundary: '适用于同口径的一期变化；下降 20% 应输入 −20。' },
  share: { title: '比重', fields: [['部分量', 'part', '例如 36'], ['整体量', 'total', '例如 240']], formula: '比重 = 部分量 ÷ 整体量', boundary: '整体量不能为 0；常规组成关系下部分量与整体量应同号且 |部分| ≤ |整体|。' },
  annual: { title: '年均增长率', fields: [['末期量 A', 'a', '例如 133.1'], ['初期量 B', 'b', '例如 100'], ['间隔数 n', 'years', '2022→2025 为 3']], formula: '年均增长率 = (A ÷ B)^(1/n) − 1', boundary: 'A、B、n 必须为正。n 是增长发生次数，不是材料中出现的年份个数。' },
  forecast: { title: '复合增长预测', fields: [['当前量 A', 'a', '例如 100'], ['假设年增长率 r（%）', 'rate', '例如 8'], ['向后期数 n', 'years', '例如 3']], formula: '预测值 = A × (1 + r)^n', boundary: '这只是“增速保持不变”的情景外推，不是事实预测；r > −100%，n 为非负数。' },
}

const number = (key: keyof typeof values) => values[key].trim() === '' ? Number.NaN : Number(values[key])
const format = (value: number) => Number.isFinite(value) ? value.toLocaleString('zh-CN', { maximumFractionDigits: 4 }) : '—'

const calculation = computed(() => {
  const a = number('a'), b = number('b'), r = number('rate') / 100
  const n = number('years'), part = number('part'), total = number('total')
  const required = definitions[mode.value].fields.map(([, key]) => number(key))
  if (required.some(value => !Number.isFinite(value))) return { error: '请填写有效数字。', lines: [] as string[] }
  switch (mode.value) {
    case 'growth':
      if (b === 0) return { error: '基期量不能为 0。', lines: [] }
      return { error: '', lines: [`增长量：${format(a - b)}`, `增长率：${format((a - b) / b * 100)}%`] }
    case 'base':
      if (r <= -1) return { error: '增长率必须大于 −100%。', lines: [] }
      return { error: '', lines: [`基期量：${format(a / (1 + r))}`] }
    case 'current':
      if (r <= -1) return { error: '增长率必须大于 −100%。', lines: [] }
      return { error: '', lines: [`现期量：${format(b * (1 + r))}`, `增长量：${format(b * r)}`] }
    case 'share':
      if (total === 0) return { error: '整体量不能为 0。', lines: [] }
      return { error: '', lines: [`比重：${format(part / total * 100)}%`, `每 100 单位整体中约有 ${format(part / total * 100)} 单位`] }
    case 'annual':
      if (a <= 0 || b <= 0 || n <= 0 || !Number.isInteger(n)) return { error: '初期量、末期量必须大于 0；间隔数必须为正整数。', lines: [] }
      return { error: '', lines: [`年均增长率：${format((Math.pow(a / b, 1 / n) - 1) * 100)}%`, `总增长率：${format((a / b - 1) * 100)}%`] }
    case 'forecast':
      if (r <= -1 || n < 0 || !Number.isInteger(n)) return { error: '增长率须大于 −100%，期数必须为非负整数。', lines: [] }
      return { error: '', lines: [`情景预测值：${format(a * Math.pow(1 + r, n))}`, `累计变化：${format((Math.pow(1 + r, n) - 1) * 100)}%`] }
  }
})

watch(mode, next => {
  if (next === 'share') Object.assign(values, { part: '36', total: '240' })
})
</script>

<template>
  <div class="data-calc">
    <div class="calc-tabs" role="tablist" aria-label="计算类型">
      <button v-for="(item, key) in definitions" :key="key" type="button" :class="{ active: mode === key }" @click="mode = key as Mode">{{ item.title }}</button>
    </div>
    <div class="calc-grid">
      <section class="calc-panel">
        <h3>{{ definitions[mode].title }}</h3>
        <label v-for="([label, key, placeholder]) in definitions[mode].fields" :key="key">
          <span>{{ label }}</span>
          <input v-model="values[key]" inputmode="decimal" :placeholder="placeholder" />
        </label>
      </section>
      <section class="calc-panel calc-result" aria-live="polite">
        <small>即时结果</small>
        <p v-if="calculation.error" class="calc-error">{{ calculation.error }}</p>
        <strong v-for="line in calculation.lines" :key="line">{{ line }}</strong>
        <div class="calc-formula"><b>公式</b>{{ definitions[mode].formula }}</div>
        <div class="calc-boundary"><b>边界</b>{{ definitions[mode].boundary }}</div>
      </section>
    </div>
    <p class="calc-note">所有计算都在当前浏览器中完成，不上传输入。结果最多显示 4 位小数；做选择题时应结合选项精度。</p>
  </div>
</template>
