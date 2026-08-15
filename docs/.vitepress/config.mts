import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '考公数学计算 Atlas',
  description: '公务员考试数学计算、数量关系与资料计算的中文学习地图',
  base: process.env.GITHUB_ACTIONS ? '/civil-service-math-atlas/' : '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#b45309' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '考公数学计算 Atlas',
    nav: [
      { text: '知识地图', link: '/' },
      { text: '主要题型', link: '/guide/problem-types' },
      { text: '公式计算器', link: '/tools/calculator' },
      { text: '公式速查', link: '/guide/cheatsheet' },
      { text: '官方来源', link: '/resources/sources' },
    ],
    sidebar: [
      { text: '开始学习', items: [
        { text: '知识地图', link: '/' },
        { text: '主要题型总览', link: '/guide/problem-types' },
        { text: '学习路线', link: '/guide/roadmap' },
        { text: '公式速查表', link: '/guide/cheatsheet' },
        { text: '浏览器计算器', link: '/tools/calculator' },
      ]},
      { text: '01 · 基础计算', collapsed: false, items: [
        { text: '乘除法与速算', link: '/basics/arithmetic' },
        { text: '百分比与百分点', link: '/basics/percentage' },
        { text: '估算、截位与误差', link: '/skills/estimation' },
      ]},
      { text: '02 · 增长与时间比较', collapsed: false, items: [
        { text: '增长量与增长率', link: '/growth/rate-and-amount' },
        { text: '现期与基期', link: '/growth/base-current' },
        { text: '同比与环比', link: '/growth/yoy-mom' },
        { text: '隔年增长', link: '/growth/two-year' },
        { text: '年均增长', link: '/growth/annual-average' },
      ]},
      { text: '03 · 比例与结构', collapsed: false, items: [
        { text: '比重与比重变化', link: '/structure/proportion' },
        { text: '平均数与两期平均', link: '/structure/average' },
        { text: '倍数与翻番', link: '/structure/multiple' },
      ]},
      { text: '04 · 综合题型', collapsed: false, items: [
        { text: '贡献率与拉动增长', link: '/advanced/contribution' },
        { text: '混合增长率', link: '/advanced/mixture' },
        { text: '两期比较', link: '/advanced/two-period' },
        { text: '趋势与合理预测', link: '/advanced/forecast' },
      ]},
      { text: '05 · 工具与说明', collapsed: false, items: [
        { text: '官方大纲观察', link: '/resources/exam-outline' },
        { text: '来源与版权', link: '/resources/sources' },
      ]},
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新', formatOptions: { dateStyle: 'medium' } },
    darkModeSwitchLabel: '切换主题',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    search: { provider: 'local', options: { translations: {
      button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
      modal: { noResultsText: '没有找到相关内容', resetButtonTitle: '清除查询', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } },
    }}},
    socialLinks: [{ icon: 'github', link: 'https://github.com/ttt-bob/civil-service-math-atlas' }],
    footer: { message: '原创学习摘要 · 考试安排与统计口径以官方资料为准', copyright: 'Code MIT · Content CC BY 4.0' },
  },
  sitemap: { hostname: 'https://ttt-bob.github.io/civil-service-math-atlas/' },
})
