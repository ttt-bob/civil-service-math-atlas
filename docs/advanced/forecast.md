# 趋势与合理预测

## 读图的四层信息

1. **方向**：总体上升、下降还是波动。
2. **速度**：斜率或增速在加快还是放缓。
3. **转折**：极值与方向改变发生在哪期。
4. **口径**：纵轴是否从 0 开始、是否为指数、累计值或当期值。

## 合理外推

若明确假设未来 n 期保持增长率 r，情景值为 `A(1+r)^n`。这是一种复合增长情景，不是对未来的保证。

<div class="formula-map">
<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="trend-title trend-desc">
  <title id="trend-title">历史数据和预测区间示意图</title>
  <desc id="trend-desc">前三期是实线历史值，之后是假设恒定增速下的虚线情景，预测区间逐渐变宽。</desc>
  <rect x="0" y="0" width="720" height="250" rx="14" fill="var(--vp-c-bg-soft)"/>
  <path d="M60 200H675M60 25V200" stroke="var(--vp-c-divider)" stroke-width="2"/>
  <path d="M70 175 190 150 310 120 430 86" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
  <path d="M430 86 550 58 670 35" fill="none" stroke="#f59e0b" stroke-width="5" stroke-dasharray="10 9"/>
  <path d="M430 86 550 38 670 10 670 72 550 78Z" fill="#f59e0b" opacity=".18"/>
  <line x1="430" y1="25" x2="430" y2="200" stroke="var(--vp-c-text-3)" stroke-dasharray="5 6"/>
  <text x="185" y="228" fill="var(--vp-c-text-2)" font-size="15">已观察</text><text x="535" y="228" fill="var(--vp-c-text-2)" font-size="15">假设情景</text>
</svg>
</div>

## 三类常见陷阱

- **基数效应**：上年异常低会让同比增速显得很高。
- **季节性**：原始月度环比不一定能直接外推。
- **样本太少**：两三个点不足以证明长期趋势。

因此“明年预估”题应只在题目给定假设下计算；开放判断题应使用“若……保持不变，则……”的条件表述。
