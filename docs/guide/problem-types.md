# 考公数学计算主要题型

这张表按“看到什么问法，就调用什么关系”整理。它既包括资料型计算，也包括公务员考试中常见的通用数量计算；先判断类别，再进入对应页面学习。

## 通用五步法

<div class="stage-flow five-step">
  <div class="stage-card"><strong>① 圈关键词</strong><small>增长、占比、平均、倍数、预计</small></div>
  <div class="stage-card"><strong>② 定比较基准</strong><small>谁是基期、整体或分母</small></div>
  <div class="stage-card"><strong>③ 写符号关系</strong><small>先写 A、B、r，再放数字</small></div>
  <div class="stage-card"><strong>④ 选择精度</strong><small>看选项决定估算或精算</small></div>
  <div class="stage-card"><strong>⑤ 反向检查</strong><small>数量级、正负、单位和边界</small></div>
</div>

每道题都尽量留下这条短链：**问什么 → 以谁为基准 → 用哪条关系 → 结果应大还是小**。例如“今年 120，同比增长 20%，去年多少”：问基期，以去年为基准，列 `120=B×1.2`，答案应小于 120，所以 `B=100`。

## 用 A、B、r、Δ 标记题干

全站尽量固定使用同一套符号。字母本身不重要，重要的是让每个数字先“就座”，避免看见数字就直接按计算器。

| 标记 | 固定含义 | 常见题干词 |
| --- | --- | --- |
| <span class="math-mark mark-current">A · 现期</span> | 当前或较晚时期的量 | 今年、本期、2026 年 |
| <span class="math-mark mark-base">B · 基期</span> | 用来比较的原值 | 去年、上期、2025 年 |
| <span class="math-mark mark-rate">r · 增长率</span> | 变化量相对基期的比例 | 同比增长、下降、增幅 |
| <span class="math-mark mark-delta">Δ · 增长量</span> | 两期量之差 `A−B` | 增加多少、减少多少 |
| `P / T` | 部分量 / 整体量 | 占、其中、比重 |
| `a / b` | 分子增速 / 分母增速 | 部分与整体、总量与份数的增速 |
| `n` | 实际增长间隔数 | 经过几年、未来几期 |

### 标色读题示例

<div class="question-demo">
  <p><b>题目：</b><span class="math-mark mark-current">今年 A = 120</span>，比<span class="math-mark mark-base">去年 B</span><span class="math-mark mark-rate">增长 r = 20%</span>，求<span class="math-mark mark-delta">去年是多少</span>。</p>
  <ol>
    <li><b>识别：</b>求的是基期 <span class="math-mark mark-base">B</span>。</li>
    <li><b>列式：</b><code>A=B(1+r)</code>，所以 <code>B=A/(1+r)</code>。</li>
    <li><b>代入：</b><code>B=120/1.2=100</code>。</li>
    <li><b>检查：</b>增长率为正，基期应小于现期；100 小于 120，方向合理。</li>
  </ol>
</div>

### “谁比谁高”先圈比较基准

设<span class="math-mark mark-base">去年 B=120</span>、<span class="math-mark mark-current">今年 A=100</span>：

| 问法 | 关系式 | 结果 |
| --- | --- | ---: |
| 去年比今年**高多少单位** | `B−A` | 20 |
| 去年比今年**高百分之几** | `(B−A)/A`，以“今年”为基准 | 20% |
| 今年比去年**少多少单位** | `B−A` | 20 |
| 今年比去年**少百分之几** | `(B−A)/B`，以“去年”为基准 | 16.7% |

<div class="key-rule"><b>标黄规则：</b>“甲比乙高/低百分之几”时，把“比”字后面的 <b>乙</b> 标成比较基准，它就是分母。问“高/低多少单位”只求差，不需要除法。</div>

## 题型识别图

<div class="formula-map">
<svg viewBox="0 0 900 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="type-title type-desc">
  <title id="type-title">考公数学计算题型识别流程</title>
  <desc id="type-desc">从题目所问出发，分别进入变化、部分整体、单位平均、倍数和预测五类关系。</desc>
  <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#d97706"/></marker></defs>
  <rect x="340" y="20" width="220" height="58" rx="16" fill="#b45309"/><text x="450" y="55" text-anchor="middle" fill="white" font-size="20" font-weight="700">题目最终问什么？</text>
  <g fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="2">
    <rect x="25" y="145" width="150" height="70" rx="14"/><rect x="200" y="145" width="150" height="70" rx="14"/><rect x="375" y="145" width="150" height="70" rx="14"/><rect x="550" y="145" width="150" height="70" rx="14"/><rect x="725" y="145" width="150" height="70" rx="14"/>
  </g>
  <g text-anchor="middle" fill="var(--vp-c-text-1)" font-size="17" font-weight="700"><text x="100" y="177">增减或前期</text><text x="275" y="177">占总体多少</text><text x="450" y="177">平均每一个</text><text x="625" y="177">是几倍</text><text x="800" y="177">未来是多少</text></g>
  <g text-anchor="middle" fill="var(--vp-c-text-2)" font-size="13"><text x="100" y="199">增长体系</text><text x="275" y="199">比重体系</text><text x="450" y="199">平均数体系</text><text x="625" y="199">倍数体系</text><text x="800" y="199">条件预测</text></g>
  <g stroke="#d97706" stroke-width="2.5" fill="none" marker-end="url(#arrow)"><path d="M430 78 105 142"/><path d="M440 78 278 142"/><path d="M450 78V142"/><path d="M460 78 622 142"/><path d="M470 78 795 142"/></g>
  <g fill="var(--vp-c-bg)" stroke="#f59e0b" stroke-width="2"><rect x="25" y="285" width="150" height="90" rx="14"/><rect x="200" y="285" width="150" height="90" rx="14"/><rect x="375" y="285" width="150" height="90" rx="14"/><rect x="550" y="285" width="150" height="90" rx="14"/><rect x="725" y="285" width="150" height="90" rx="14"/></g>
  <g text-anchor="middle" fill="var(--vp-c-text-1)" font-size="15"><text x="100" y="320">A = B(1+r)</text><text x="100" y="347">Δ = A−B</text><text x="275" y="320">部分 ÷ 整体</text><text x="275" y="347">先统一口径</text><text x="450" y="320">总量 ÷ 份数</text><text x="450" y="347">明确单位</text><text x="625" y="320">A ÷ B</text><text x="625" y="347">“多”要减 1</text><text x="800" y="320">A(1+r)ⁿ</text><text x="800" y="347">先写明假设</text></g>
  <g stroke="var(--vp-c-divider)" stroke-width="2" fill="none" marker-end="url(#arrow)"><path d="M100 215V282"/><path d="M275 215V282"/><path d="M450 215V282"/><path d="M625 215V282"/><path d="M800 215V282"/></g>
</svg>
</div>

::: tip 无法归类时
把题目最后一句改写成“求谁与谁的关系”。求差是增长量，求差除以原值是增长率，求部分除以总体是比重，求总量除以个数是平均数，求一个量除以另一个量是倍数。
:::

| 一级类别 | 常见问法或信号 | 核心关系 | 最容易错的地方 |
| --- | --- | --- | --- |
| 基础计算 | 约为多少、相差多少、提高几个百分点 | 四则运算、百分数互化、误差方向 | 数量级、单位、百分比与百分点混淆 |
| 增长计算 | 比上年增多少、上年是多少、增速多少 | `A=B(1+r)` | 增长率分母是基期 |
| 时间比较 | 同比、环比、隔年、年均 | 同口径比较、发展速度连乘 | 比较期错位、把年份数当间隔数 |
| 比例结构 | 占比、平均每个、是几倍 | 部分/整体、总量/份数、A/B | 分子分母和单位放反 |
| 综合关系 | 贡献、拉动、总体增速、两期变化 | 增量占比、基期加权、分子分母增速比较 | 错用现期权重、只看一个增速 |
| 条件预测 | 若保持增速、照此趋势、预计 | `A(1+r)^n` 或等差外推 | 把假设情景当成确定事实 |

## 01 · 基础计算

- [乘除法与速算](/basics/arithmetic)：拆分、凑整、直除、分数比较与数量级检查。
- [百分比与百分点](/basics/percentage)：相对变化、比例差、连续涨跌与恢复率。
- [估算、截位与误差](/skills/estimation)：根据选项距离选择精度，并控制误差方向。

## 02 · 增长与时间比较

- [增长量与增长率](/growth/rate-and-amount)：四个基本量和统一等式。
- [现期与基期](/growth/base-current)：正向推算与反推。
- [同比与环比](/growth/yoy-mom)：明确比较对象，区分绝对量与增速。
- [隔年增长](/growth/two-year)：多个发展速度连乘。
- [年均增长](/growth/annual-average)：复合增长的几何平均。

## 03 · 比例与结构

- [比重与比重变化](/structure/proportion)：部分和整体，以及两期占比变化。
- [平均数与两期平均](/structure/average)：总量和份数，以及加权平均。
- [倍数与翻番](/structure/multiple)：倍数、“多几倍”、增长率和翻番互换。

## 04 · 综合计算

- [贡献率与拉动增长](/advanced/contribution)：部分增量对整体增量或整体基期的影响。
- [混合增长率](/advanced/mixture)：用基期权重合并不同部分增速。
- [两期比较](/advanced/two-period)：先判断比值变化方向，再比较大小。
- [趋势与合理预测](/advanced/forecast)：只在题目给定条件下外推，并说明边界。

## 一分钟识别练习

1. “2026 年为 360，比 2025 年增长 20%，2025 年是多少？”——反推**基期量**：`360/1.2=300`。
2. “甲占总体的比例由 25% 升至 30%”——**比重变化**：上升 5 个百分点，相对提高 20%。
3. “甲增长 8%、乙增长 20%，合计增长 12%”——**混合增长率**：总体增速应在两者之间，且更靠近基期权重较大的一组。
4. “2022 年至 2026 年年均增长多少”——**年均增长**：有 4 个增长间隔，不是 5 个。
5. “若未来两年保持每年 10%”——**条件预测**：乘 `1.1²`，结论只在该假设成立时有效。

::: tip 推荐顺序
基础薄弱时按 01→04 学；已有基础时先做上面的识别练习，再只补自己判断错误或列式慢的类别。
:::

## 做完题如何总结

不要只抄答案。每道错题压缩成四行，后续才能迁移到同类题：

```text
题型：基期量反推
识别词：今年为 A，同比增长 r
核心式：B=A/(1+r)
本题错因：把增长 r 写成 A/(1−r)
```

如果同一错因出现三次，就回到对应类别重做例题；如果公式正确但计算慢，则去练[乘除法与速算](/basics/arithmetic)和[估算](/skills/estimation)。
