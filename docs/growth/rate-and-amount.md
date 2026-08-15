# 增长量与增长率

## 四个量

- 现期量 `A`：题目正在描述的时期。
- 基期量 `B`：作为比较基础的时期。
- 增长量 `Δ=A−B`。
- 增长率 `r=(A−B)/B`。

核心等式是 `A=B×(1+r)`。增长率为负表示下降。

<div class="question-demo compact-demo">
  <b>读题就标：</b>
  <span class="math-mark mark-current">现期 A</span>
  <span class="math-mark mark-base">基期 B</span>
  <span class="math-mark mark-rate">增长率 r</span>
  <span class="math-mark mark-delta">增长量 Δ</span>
  <span>。已知其中两个或三个量，就从 <code>A=B(1+r)</code> 变形。</span>
</div>

## 公式关系图

<div class="formula-map">
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="growth-title growth-desc">
  <title id="growth-title">基期、现期、增长量和增长率关系图</title>
  <desc id="growth-desc">基期乘一加增长率得到现期，现期减基期得到增长量，右侧曲线展示正增长、零增长和负增长。</desc>
  <defs><marker id="growth-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#d97706"/></marker></defs>
  <rect width="760" height="300" rx="16" fill="var(--vp-c-bg-soft)"/>
  <g fill="var(--vp-c-bg)" stroke="#d97706" stroke-width="2"><rect x="30" y="55" width="140" height="58" rx="13"/><rect x="260" y="55" width="140" height="58" rx="13"/><rect x="145" y="190" width="140" height="58" rx="13"/></g>
  <g text-anchor="middle" fill="var(--vp-c-text-1)" font-size="18" font-weight="700"><text x="100" y="90">基期 B</text><text x="330" y="90">现期 A</text><text x="215" y="225">增长量 Δ</text></g>
  <g stroke="#d97706" stroke-width="3" fill="none" marker-end="url(#growth-arrow)"><path d="M170 84H257"/><path d="M300 114 238 188"/><path d="M169 188 112 116"/></g>
  <g fill="var(--vp-c-text-2)" font-size="14"><text x="181" y="68">×(1+r)</text><text x="275" y="154">A−B</text><text x="82" y="154">Δ÷B</text></g>
  <path d="M460 245H730M460 35V245" stroke="var(--vp-c-divider)" stroke-width="2"/>
  <path d="M470 215 C545 195 625 125 720 45" fill="none" stroke="#16a34a" stroke-width="4"/><path d="M470 165H720" stroke="#64748b" stroke-width="3"/><path d="M470 110 C560 125 640 185 720 220" fill="none" stroke="#dc2626" stroke-width="4"/>
  <g fill="var(--vp-c-text-2)" font-size="13"><text x="655" y="40">r &gt; 0：增长</text><text x="655" y="158">r = 0：不变</text><text x="650" y="240">−100% &lt; r &lt; 0：下降</text><text x="575" y="278">时间</text></g>
</svg>
</div>

读图时先看 `r` 的正负判断方向，再看绝对值判断变化幅度。曲线只是关系示意；真实数据不一定平滑。

## 已知现期与增长率求增长量

由 `B=A/(1+r)` 得：

`Δ=A−A/(1+r)=A×r/(1+r)`。

例：本年 540，同比增长 8%，则增长量为 `540×8%/108%=40`。

## 增长率与发展速度

发展速度是 `A/B=1+r`。增长 12% 对应发展速度 112%；下降 12% 对应 88%。国家统计局的概念说明也强调，两者相差 1。

## 典型例题

### 例 1：已知两期量

上期 800，本期 920：增长量 `920−800=120`，增长率 `120/800=15%`。

### 例 2：已知现期和增速

本期 1250，同比增长 25%。基期为 `1250/1.25=1000`，增长量为 250；也可直接算 `1250×25%/125%=250`。

### 例 3：负增长

本期 960，同比下降 20%。基期为 `960/0.8=1200`，带符号增长量为 `960−1200=−240`；若问“减少量”，答 240。

### 例 4：增速回落不等于下降

上年增长 18%，今年增长 8%。今年增速回落 10 个百分点，但 8% 仍为正，所以今年的绝对量仍高于上年。

## 易错检查

1. 增长率分母一定是基期。
2. “减少量”通常取正的绝对差；“增长量”在下降时为负。
3. `r` 若以百分数书写，代入时换为小数。

延伸阅读：[国家统计局：增长速度](https://www.stats.gov.cn/zs/tjll/sjxl/202307/t20230720_1941411.html)。
