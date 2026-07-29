---
title: "博客模板样式"
description: "博客模板速查手册样式对照"
pubDate: 2026-06-29
tags: ["入门指南"]
subgroup: "她·觉醒"
---
# 📝 文章模板速查手册样式对照
> 本文档列出所有可在 `.md` 文章中使用的排版/媒体/组件模板。  
每个模板都可以直接复制粘贴，自由拼接。
>

---

## 📝 正文样式
### 标题
# 一级标题（文章标题）
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

### 引用
> 这里是用 Markdown 的引用语法。引用块自动带有左侧粉色边框和灰色背景。适合摘录名言、文献引用或重要观点强调。

---

## 🖼️ 图片
### 普通图片
![1](../../../assets/images/高校隐形语言歧视案例.png)
```html
![替代文字](图片URL)
```

### 带标题的图片

<figure>
  <img src="../../../assets/images/高校隐形语言歧视案例.png" alt="2024年性别薪酬差距图表" />
  <figcaption>▲ 数据来源：世界经济论坛《2024全球性别差距报告》</figcaption>
</figure>



### 宽度控制（左/右/全宽）

<img src="../../../assets/images/高校隐形语言歧视案例.png" alt="人物肖像" style="width:280px;border-radius:12px;" />

<img src="../../../assets/images/高校隐形语言歧视案例.png" alt="宽图表" style="width:100%;" />


### 图片对比（双栏）
```html
<div class="card-grid">
  <figure>
    <img src="../../../assets/images/高校隐形语言歧视案例.png" alt="变化前" />
    <figcaption>▲ 2010 年</figcaption>

  </figure>

  <figure>
    <img src="../../../assets/images/高校隐形语言歧视案例.png" alt="变化后" />
    <figcaption>▲ 2024 年</figcaption>

  </figure>

</div>

```
<div class="card-grid">
  <figure>
    <img src="../../../assets/images/高校隐形语言歧视案例.png" alt="变化前" />
    <figcaption>▲ 2010 年</figcaption>

  </figure>

  <figure>
    <img src="../../../assets/images/高校隐形语言歧视案例.png" alt="变化后" />
    <figcaption>▲ 2024 年</figcaption>

  </figure>

</div>
---

## 🎵 音频
```html
<figure>
  <figcaption>🎧 相关播客：女性职场困境对话</figcaption>

  <audio controls src="/media/podcast-ep1.mp3">
    您的浏览器不支持音频播放
  </audio>

</figure>

```
<figure>
  <figcaption>🎧 相关播客：女性职场困境对话</figcaption>

  <audio controls src="https://music.163.com/#/playlist?id=2025564881&_hash=songlist-3024189">
    您的浏览器不支持音频播放
  </audio>

</figure>


---

## 🎬 视频
### 自托管视频
```html
<figure>
  <video controls width="100%" poster="/media/video-cover.jpg">
    <source src="/media/interview.mp4" type="video/mp4" />
    您的浏览器不支持视频播放
  </video>

  <figcaption>▲ 视频说明文字</figcaption>

</figure>

```

### YouTube 嵌入
```html
<div class="media-embed">
  <iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="视频标题"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>

</div>

```

### Bilibili 嵌入
```html
<div class="media-embed">
  <iframe
    src="//player.bilibili.com/player.html?bvid=BV1xx411c7mD&page=1&high_quality=1"
    title="B站视频标题"
    frameborder="0"
    allowfullscreen>
  </iframe>

</div>

```

### 腾讯视频嵌入
```html
<div class="media-embed">
  <iframe
    src="https://v.qq.com/txp/iframe/player.html?vid=VIDEO_ID"
    title="腾讯视频标题"
    frameborder="0"
    allowfullscreen>
  </iframe>

</div>

```

---

## 🎞️ GIF 动图
```html
<figure>
  <img src="/media/timeline-animation.gif" alt="时间线动画演示" style="width:100%;" />
  <figcaption>▲ 动画演示：全球女性选举权获取时间线</figcaption>

</figure>

```

> 建议：GIF 文件尽量控制在 2MB 以内。更推荐用 `<video>` 标签代替 GIF（体积更小）。
>

---

## 📊 表格
```markdown
| 地区 | 女性收入占男性比例 | 数据年份 |
|------|-------------------|----------|
| 全球平均 | ~77% | 2024 |
| 欧盟 | ~87% | 2024 |
| 美国 | ~83% | 2024 |
| 中国 | ~80%（估算） | 2024 |
| 北欧 | ~90%+ | 2024 |
```
| 地区 | 女性收入占男性比例 | 数据年份 |
|------|-------------------|----------|
| 全球平均 | ~77% | 2024 |
| 欧盟 | ~87% | 2024 |
| 美国 | ~83% | 2024 |
| 中国 | ~80%（估算） | 2024 |
| 北欧 | ~90%+ | 2024 |
---

## 💬 Callout 提示框（5 种样式）
### 信息框（蓝）
```html
<div class="callout callout-info">
💡 <strong>你知道吗？</strong><br/>
《妇女权益保障法》于 2023 年 1 月 1 日起施行修订版，新增了职场性骚扰防治、人格权益保护等内容。
</div>

```
<div class="callout callout-info">
💡 <strong>你知道吗？</strong><br/>
《妇女权益保障法》于 2023 年 1 月 1 日起施行修订版，新增了职场性骚扰防治、人格权益保护等内容。
</div>

### 警告框（黄）
```html
<div class="callout callout-warning">
⚠️ <strong>需要注意</strong><br/>
本文引用的中国薪酬差距数据为第三方研究机构估算值，国家统计局尚未发布官方性别薪酬差距统计。
</div>

```
<div class="callout callout-warning">
⚠️ <strong>需要注意</strong><br/>
本文引用的中国薪酬差距数据为第三方研究机构估算值，国家统计局尚未发布官方性别薪酬差距统计。
</div>

### 提示框（绿）
```html
<div class="callout callout-tip">
✅ <strong>行动建议</strong><br/>
如果遭遇职场性别歧视，你可以：1) 保留证据（邮件、聊天记录）；2) 向工会或人社部门投诉；3) 拨打 12338 妇女维权热线。
</div>

```
<div class="callout callout-tip">
✅ <strong>行动建议</strong><br/>
如果遭遇职场性别歧视，你可以：1) 保留证据（邮件、聊天记录）；2) 向工会或人社部门投诉；3) 拨打 12338 妇女维权热线。
</div>

### 引用框（粉）
```html
<div class="callout callout-quote">
💬 <strong>她说</strong><br/>
"妇女能顶半边天。这句话说了几十年，但真正的半边天，不仅在工作岗位的数量上，更在决策桌上。"
</div>

```
<div class="callout callout-quote">
💬 <strong>她说</strong><br/>
"妇女能顶半边天。这句话说了几十年，但真正的半边天，不仅在工作岗位的数量上，更在决策桌上。"
</div>

### 警示框（红）
```html
<div class="callout callout-danger">
🚫 <strong>避坑提醒</strong><br/>
注意：不要将"性别薪酬差距"与"同工不同酬"混为一谈。前者是宏观统计概念，后者是违法行为。两者都需要关注，但分析框架不同。
</div>

```
<div class="callout callout-danger">
🚫 <strong>避坑提醒</strong><br/>
注意：不要将"性别薪酬差距"与"同工不同酬"混为一谈。前者是宏观统计概念，后者是违法行为。两者都需要关注，但分析框架不同。
</div>

---

## 🃏 卡片网格
### 双栏卡片
```html
<div class="card-grid">
  <div class="info-card">
    <h4>📊 关键数据</h4>

    <p>中国女性劳动参与率约 61%，高于全球平均水平 47%，但管理层占比仅约 23%。</p>

  </div>

  <div class="info-card">
    <h4>⚖️ 法律依据</h4>

    <p>《劳动法》第 13 条、《就业促进法》第 27 条均明确规定禁止就业性别歧视。</p>

  </div>

</div>

```
<div class="card-grid">
  <div class="info-card">
    <h4>📊 关键数据</h4>

    <p>中国女性劳动参与率约 61%，高于全球平均水平 47%，但管理层占比仅约 23%。</p>

  </div>

  <div class="info-card">
    <h4>⚖️ 法律依据</h4>

    <p>《劳动法》第 13 条、《就业促进法》第 27 条均明确规定禁止就业性别歧视。</p>

  </div>

</div>

### 三栏卡片
```html
<div class="card-grid-3">
  <div class="info-card">
    <h4>📋 政策</h4>

    <p>2023 年新修订《妇女权益保障法》</p>

  </div>

  <div class="info-card">
    <h4>📈 数据</h4>

    <p>全球性别差距报告显示中国排名第 106 位</p>

  </div>

  <div class="info-card">
    <h4>🌍 国际</h4>

    <p>冰岛连续 14 年位居性别平等榜首</p>

  </div>

</div>

```
<div class="card-grid-3">
  <div class="info-card">
    <h4>📋 政策</h4>

    <p>2023 年新修订《妇女权益保障法》</p>

  </div>

  <div class="info-card">
    <h4>📈 数据</h4>

    <p>全球性别差距报告显示中国排名第 106 位</p>

  </div>

  <div class="info-card">
    <h4>🌍 国际</h4>

    <p>冰岛连续 14 年位居性别平等榜首</p>

  </div>

</div>

---

## ⏳ 时间线
```html
<div class="timeline">
  <div class="timeline-item">
    <div class="timeline-date">1949 年</div>

    <div class="timeline-body">
      <p>新中国成立，确立男女平等作为基本政策</p>

    </div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">1992 年</div>

    <div class="timeline-body">
      <p>《妇女权益保障法》颁布实施</p>

    </div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">2005 年</div>

    <div class="timeline-body">
      <p>修订《妇女权益保障法》，增加禁止性骚扰条款</p>

    </div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">2023 年</div>

    <div class="timeline-body">
      <p>《妇女权益保障法》重大修订，强化职场保护与人格权益</p>

    </div>

  </div>

</div>

```
div class="timeline">
  <div class="timeline-item">
    <div class="timeline-date">1949 年</div>

    <div class="timeline-body">
      <p>新中国成立，确立男女平等作为基本政策</p>

    </div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">1992 年</div>

    <div class="timeline-body">
      <p>《妇女权益保障法》颁布实施</p>

    </div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">2005 年</div>

    <div class="timeline-body">
      <p>修订《妇女权益保障法》，增加禁止性骚扰条款</p>

    </div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">2023 年</div>

    <div class="timeline-body">
      <p>《妇女权益保障法》重大修订，强化职场保护与人格权益</p>

    </div>

  </div>

</div>

---

## 📊 数据大数字
```html
<div class="stat-row">
  <div class="stat-item">
    <div class="stat-number">61%</div>

    <div class="stat-label">中国女性<br/>劳动参与率</div>

  </div>

  <div class="stat-item">
    <div class="stat-number">23%</div>

    <div class="stat-label">管理层<br/>女性占比</div>

  </div>

  <div class="stat-item">
    <div class="stat-number">169 年</div>

    <div class="stat-label">消除经济性别<br/>差距预计需时</div>

  </div>

</div>

```
<div class="stat-row">
  <div class="stat-item">
    <div class="stat-number">61%</div>

    <div class="stat-label">中国女性<br/>劳动参与率</div>

  </div>

  <div class="stat-item">
    <div class="stat-number">23%</div>

    <div class="stat-label">管理层<br/>女性占比</div>

  </div>

  <div class="stat-item">
    <div class="stat-number">169 年</div>

    <div class="stat-label">消除经济性别<br/>差距预计需时</div>

  </div>

</div>

---

## 📦 折叠面板（FAQ/附录）
```html
<details>
  <summary>常见问题：性别薪酬差距和同工不同酬有什么区别？</summary>

  <p>性别薪酬差距是一个宏观统计概念，指所有男性和所有女性平均收入之间的差异。同工不同酬是指在同一岗位做同样的工作但薪酬不同，这在大多数国家是违法的。前者反映的是结构性不平等（如行业隔离、晋升差距），后者是直接的歧视行为。</p>

</details>

<details>
  <summary>本文使用的数据来源</summary>

  <ul>
    <li>世界经济论坛《2024 年全球性别差距报告》</li>

    <li>国家统计局《中国妇女发展纲要》统计监测报告</li>

    <li>国际劳工组织（ILO）性别工资差距数据</li>

  </ul>

</details>

```
<details>
  <summary>常见问题：性别薪酬差距和同工不同酬有什么区别？</summary>

  <p>性别薪酬差距是一个宏观统计概念，指所有男性和所有女性平均收入之间的差异。同工不同酬是指在同一岗位做同样的工作但薪酬不同，这在大多数国家是违法的。前者反映的是结构性不平等（如行业隔离、晋升差距），后者是直接的歧视行为。</p>

</details>

<details>
  <summary>本文使用的数据来源</summary>

  <ul>
    <li>世界经济论坛《2024 年全球性别差距报告》</li>

    <li>国家统计局《中国妇女发展纲要》统计监测报告</li>

    <li>国际劳工组织（ILO）性别工资差距数据</li>

  </ul>

</details>

---

## 🎨 分隔线
```html
<p class="section-divider">· · ·</p>

```
<p class="section-divider">· · ·</p>

---

## 📎 引用块
```markdown
> 这里是用 Markdown 的引用语法。引用块自动带有左侧粉色边框和灰色背景。适合摘录名言、文献引用或重要观点强调。

> 可以写多段引用。
>
> 段与段之间保留空行，效果更好。
```
> 这里是用 Markdown 的引用语法。引用块自动带有左侧粉色边框和灰色背景。适合摘录名言、文献引用或重要观点强调。

> 可以写多段引用。
>
> 段与段之间保留空行，效果更好。

---

## 🔢 列表
### 有序列表
```markdown
1. 第一点
2. 第二点
   1. 子要点（缩进 3 空格）
   2. 另一个子要点
3. 第三点
```
1. 第一点
2. 第二点
   1. 子要点（缩进 3 空格）
   2. 另一个子要点
3. 第三点

### 无序列表
```markdown
- 要点 A
- 要点 B
  - 子要点（缩进 2 空格）
  - 另一个子要点
- 要点 C
```
- 要点 A
- 要点 B
  - 子要点（缩进 2 空格）
  - 另一个子要点
- 要点 C

---

## 🔗 脚注
```markdown
根据世界经济论坛的报告[^1]，全球性别差距需要 131 年才能消除。

女性在无偿照料劳动上的时间是男性的三倍以上[^2]。

[^1]: 世界经济论坛《2024年全球性别差距报告》
[^2]: 国际劳工组织（ILO）统计数据
```
根据世界经济论坛的报告[^1]，全球性别差距需要 131 年才能消除。

女性在无偿照料劳动上的时间是男性的三倍以上[^2]。

[^1]: 世界经济论坛《2024年全球性别差距报告》
[^2]: 国际劳工组织（ILO）统计数据

---

## 📌 完整文章骨架示例
以下是一个典型的女性权益科普文章完整骨架，展示各模板如何拼接：

```markdown
---
title: "中国职场女性的四大困境与破局之路"
description: "从薪酬差距、晋升天花板、母职惩罚到职场性骚扰，梳理中国职场女性面临的核心挑战及应对策略。"
pubDate: 2026-06-24
tags: ["中国女权", "社会事件", "女性权利"]
subgroup: "职场权益"
---

<div class="stat-row">
  <div class="stat-item">
    <div class="stat-number">61%</div>

    <div class="stat-label">劳动参与率</div>

  </div>

  <div class="stat-item">
    <div class="stat-number">23%</div>

    <div class="stat-label">管理层占比</div>

  </div>

  <div class="stat-item">
    <div class="stat-number">~80%</div>

    <div class="stat-label">收入比例(vs男性)</div>

  </div>

</div>

## 一、引言：数据背后的故事

中国女性劳动参与率高达 61%，居世界前列。但在高参与率的光鲜数据背后，职场女性面临着一系列结构性困境。

> "我们需要的不只是进入职场的机会，更是在职场中被公平对待的权利。"

## 二、薪酬差距：看不见的"粉红税"

<div class="callout callout-info">
💡 <strong>核心概念</strong><br/>
性别薪酬差距是宏观统计概念，反映结构性问题，与违法的"同工不同酬"应当区分看待。
</div>

| 行业 | 女性占比 | 平均薪资（相对男性） |
|------|---------|---------------------|
| 教育 | 62% | 92% |
| 金融 | 48% | 78% |
| IT | 35% | 85% |
| 制造 | 32% | 75% |

## 三、母职惩罚：生育如何影响职业发展

<figure>
  <img src="/images/motherhood-penalty.png" alt="母职惩罚数据图表" />
  <figcaption>▲ 生育前后女性与男性的收入变化对比</figcaption>

</figure>

<div class="timeline">
  <div class="timeline-item">
    <div class="timeline-date">2016 年</div>

    <div class="timeline-body"><p>"全面二孩"政策实施，隐形就业歧视加剧</p></div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">2021 年</div>

    <div class="timeline-body"><p>"三孩政策"出台，多地延长产假引发争议</p></div>

  </div>

  <div class="timeline-item">
    <div class="timeline-date">2023 年</div>

    <div class="timeline-body"><p>多省份推行"父育假"，分担育儿责任</p></div>

  </div>

</div>

## 四、破局之路：我们能做什么

<div class="card-grid">
  <div class="info-card">
    <h4>📋 个人层面</h4>

    <p>了解自身权利、记录保留证据、勇敢发声</p>

  </div>

  <div class="info-card">
    <h4>🏢 企业层面</h4>

    <p>薪酬透明审计、弹性工作制、反歧视培训</p>

  </div>

  <div class="info-card">
    <h4>⚖️ 制度层面</h4>

    <p>加强执法、推广父育假、配额制度探索</p>

  </div>

  <div class="info-card">
    <h4>🌍 文化层面</h4>

    <p>打破性别刻板印象、媒体责任、教育引导</p>

  </div>

</div>

## 五、结语

<div class="callout callout-quote">
💬 <strong>写在最后</strong><br/>
职场性别平等不是一场零和博弈。当女性获得公平的职场环境，整个社会都会受益。
</div>

<p class="section-divider">· · ·</p>

<details>
  <summary>参考文献与扩展阅读</summary>

  <ul>
    <li>世界经济论坛《2024 年全球性别差距报告》</li>

    <li>智联招聘《中国女性职场现状调查报告 2024》</li>

    <li>国家统计局《中国妇女发展纲要》统计监测报告</li>

  </ul>

</details>

```

---

## 📂 文件组织结构
```plain
src/content/blog/
├── article-slug.md          # 文章
├── another-article.md       # 文章
└── ...

public/media/
├── podcast-ep1.mp3          # 音频
├── interview.mp4            # 视频
└── timeline-animation.gif   # GIF

public/images/
├── chart-2024.png           # 图片（公开引用）
└── ...

src/assets/images/
├── article-cover.jpg        # 图片（Astro 自动优化，需 import）
└── ...
```

> **图片放置建议**：需要 Astro 自动优化的放 `src/assets/images/`，不需要优化的（如 GIF）或需要直接 URL 引用的放 `public/`。
>

---

如需更多模板或样式，随时告诉我！

