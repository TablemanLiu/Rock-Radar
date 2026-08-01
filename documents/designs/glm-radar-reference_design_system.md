# 图灵坐标 · GLM 雷达评测页设计系统

> 依据参考图 `706 × 1260 px` 反向提取。本文中的尺寸与色值均为基于截图的**估算值**，但可以直接用于 HTML/CSS/Canvas 实现。

## 0. 实现边界

- 参考图右侧的**红色手绘线条是外部批注，不属于界面，不得实现**。
- 右上角淡白色“图灵坐标 / bilibili”属于**可选来源水印层**，应独立于正式 UI，可通过配置关闭。
- 本规范只描述竖版单页评测卡，不改变项目现有的数据、场景和时间轴模型。

---

## 1. 视觉概述

界面采用“浅灰蓝纸面 + 白色数据卡 + 蓝色主数据 + 橙色对比数据”的编辑型数据报告风格：

- 整体冷静、克制、专业，接近研究报告或模型榜单海报；
- 大量留白和细线分隔，不使用高饱和大色块；
- 无衬线字体承载产品名、标签与正文，衬线字体承载数字、英文斜体和署名；
- 雷达图是页面视觉中心，卡片阴影很轻，层级主要依靠白底、间距和字号建立；
- 主系列蓝色，对比/平均值使用橙色，语义稳定且全页一致。

关键词：**轻量、理性、学术、编辑感、数据可视化、纸面质感**。

---

## 2. 画布与响应式策略

### 2.1 基准画布

| 项目 | 数值 |
|---|---:|
| 截图原始尺寸 | `706 × 1260 px` |
| 宽高比 | `0.5603`，接近 `9:16` |
| 推荐逻辑画布 | `706 × 1260 px` |
| 页面边框 | `1px solid #15191D` |
| 主内容左右边距 | `43px` |
| 主内容有效宽度 | `620px` |

如需视频级输出，建议将逻辑尺寸整体放大至 `1080 × 1928`，所有尺寸乘以约 `1.53`，不要独立改变字号或卡片比例。

### 2.2 推荐缩放方式

页面优先保持整张海报的构图关系，不在常规设备上重排：

```js
const scale = Math.min(innerWidth / 706, innerHeight / 1260);
```

```css
.stage {
  width: 706px;
  height: 1260px;
  transform: scale(var(--page-scale));
  transform-origin: top center;
}
```

- 桌面端：整页居中，四周背景使用 `#DCE5E9` 或更深一阶灰蓝；
- 移动端：以视口宽度等比缩放，允许纵向滚动；
- 录屏模式：固定逻辑画布，不做组件重排；
- 阅读模式（可选）：小于 `420px` 时，底部 3 列卡片可改为 1 列，但这不是默认海报模式。

---

## 3. 页面结构与布局坐标

以下坐标基于 `706 × 1260` 截图估算。

### 3.1 垂直分区

| 区域 | Y 范围 | 高度 | 说明 |
|---|---:|---:|---|
| 顶部品牌栏 | `28–123` | `95px` | Logo、品牌、水印、分隔线 |
| 模型标题栏 | `158–242` | `84px` | 大标题与状态标签 |
| 双指标卡 | `264–378` | `114px` | 两张并列摘要卡 |
| 雷达主卡 | `404–1031` | `627px` | 图例、标题、雷达图、来源 |
| 元数据卡组 | `1048–1194` | `146px` | 2 行 × 3 列 |
| 页脚 | `1211–1259` | `48px` | 注释、署名、日期 |

### 3.2 横向网格

- 页面主边距：`43px`；
- 主内容宽：`620px`；
- 建议使用 `12` 列辅助网格，列间距 `12px`；
- 摘要卡间距：`17px`；
- 底部卡间距：`13px`；
- 主雷达卡通栏宽，不分栏。

### 3.3 核心矩形

| 元素 | X | Y | W | H |
|---|---:|---:|---:|---:|
| Logo | `47` | `42` | `50` | `50` |
| 品牌名 | `117` | `51` | `100` | `31` |
| 顶部分隔线 | `43` | `122` | `630` | `1` |
| 主标题 | `44` | `159` | `390` | `69` |
| 推荐标签 | `598` | `158` | `74` | `34` |
| 开源标签 | `598` | `199` | `74` | `33` |
| 左摘要卡 | `44` | `264` | `306` | `114` |
| 右摘要卡 | `367` | `264` | `305` | `114` |
| 雷达主卡 | `44` | `404` | `628` | `627` |
| 底部卡组 | `44` | `1048` | `628` | `146` |

---

## 4. 设计 Token

### 4.1 色彩

```css
:root {
  /* surfaces */
  --rr-page-bg: #E7EEF1;
  --rr-page-bg-deep: #DCE6EA;
  --rr-card-bg: #FFFEFC;
  --rr-card-bg-muted: #FBFAF7;

  /* text */
  --rr-text-primary: #161719;
  --rr-text-secondary: #4D4944;
  --rr-text-muted: #8E867C;
  --rr-text-faint: #A9A39A;

  /* blue series */
  --rr-blue-700: #356EAD;
  --rr-blue-600: #437DBA;
  --rr-blue-500: #5A8FC7;
  --rr-blue-200: #C8D9E8;
  --rr-blue-100: #E8F0F7;
  --rr-blue-fill: rgba(61, 111, 169, 0.54);

  /* orange comparison */
  --rr-orange-700: #D94F14;
  --rr-orange-500: #D98058;
  --rr-orange-200: #EDC6B4;
  --rr-orange-fill: rgba(217, 128, 88, 0.18);

  /* green status */
  --rr-green-700: #438F70;
  --rr-green-200: #B7D5C9;
  --rr-green-100: #DCEBE5;

  /* borders and shadow */
  --rr-rule: #CDD8DD;
  --rr-grid: #C9D7DF;
  --rr-card-border: rgba(122, 140, 148, 0.09);
  --rr-page-border: #171A1C;
  --rr-shadow: 0 7px 18px rgba(78, 98, 108, 0.10);
}
```

> 所有颜色为估算。实现时优先保证关系：灰蓝背景、暖白卡片、蓝色主系列、橙色平均值、绿色开源状态。

### 4.2 字体

建议无需强制下载 Web Font，使用系统字体组合：

```css
--rr-font-sans: "Inter", "SF Pro Text", "PingFang SC", "Noto Sans SC",
  "Microsoft YaHei", Arial, sans-serif;
--rr-font-serif: "Iowan Old Style", "Baskerville", "Times New Roman",
  "Songti SC", "Noto Serif SC", serif;
--rr-font-mono: "SFMono-Regular", "JetBrains Mono", Consolas, monospace;
```

| 文本角色 | 字体 | 字号 | 字重 | 行高 | 备注 |
|---|---|---:|---:|---:|---|
| Logo 品牌名 | Sans | `25px` | `700` | `1.1` | “智谱·AI” |
| 页面大标题 | Sans | `67px` | `400` | `1` | 字距 `-2px` |
| 状态胶囊 | Sans | `15px` | `500` | `1` | 蓝/绿 |
| 摘要英文眉题 | Serif Italic | `16px` | `400` | `1.2` | 棕灰色 |
| 摘要中文标题 | Sans | `15px` | `500` | `1.2` | 右对齐 |
| 摘要主数字 | Serif | `38px` | `400` | `1` | 1471 / 50.67 |
| 排名数字 | Serif/Sans | `27px` | `600` | `1` | 蓝色 |
| 图例 | Sans | `17px` | `400` | `1.2` | 深棕灰 |
| 雷达维度名 | Sans | `16px` | `400` | `1.2` | 深色 |
| 雷达数值 | Sans | `15px` | `600` | `1` | 蓝/橙 |
| 排名胶囊 | Sans | `14px` | `600` | `1` | 蓝色 |
| 元数据标签 | Sans | `13px` | `400` | `1.2` | 灰棕 |
| 元数据值 | Serif/Sans | `17px` | `400` | `1.2` | 数字偏衬线 |
| 页脚 | Serif/Sans | `13px` | `400` | `1.3` | 注释可用宋体感 |

### 4.3 间距、圆角与描边

```css
--rr-space-4: 4px;
--rr-space-6: 6px;
--rr-space-8: 8px;
--rr-space-12: 12px;
--rr-space-16: 16px;
--rr-space-20: 20px;
--rr-space-24: 24px;
--rr-space-32: 32px;
--rr-space-44: 44px;

--rr-radius-sm: 7px;
--rr-radius-md: 13px;
--rr-radius-lg: 17px;
--rr-radius-pill: 999px;

--rr-stroke-hairline: 1px;
--rr-stroke-series: 3px;
```

- 摘要卡圆角：`15px`；
- 雷达主卡圆角：`20px`；
- 底部元数据卡圆角：`12px`；
- 状态标签：胶囊圆角；
- 阴影统一轻量：`0 7px 18px rgba(78,98,108,.10)`；
- 不使用明显黑色厚阴影。

---

## 5. 组件规范

### 5.1 顶部品牌栏

#### Logo
- `50 × 50px` 深灰圆角方块，圆角约 `7px`；
- 内部为白色几何“Z”符号；
- 如果没有现成 SVG，使用项目品牌图片，禁止用 emoji 替代；
- Logo 与品牌名间距约 `20px`。

#### 品牌名
- 文案格式：`智谱·AI`；
- `25px / 700`；
- 垂直居中于 Logo。

#### 可选水印
- 右上对齐，建议 `position:absolute`；
- 白色，透明度 `0.45–0.70`；
- 可由两行字标或图片组成；
- `pointer-events:none`，不参与布局；
- 配置项建议：`showSourceWatermark: false`。

#### 分隔线
- 距页面左右约 `43px`；
- `1px solid #CDD8DD`；
- 位于品牌栏底部。

### 5.2 模型标题与状态标签

#### 大标题
- 文案如 `GLM 5.2`；
- `67px` 常规字重；
- 左对齐；
- 字母与数字保持紧凑，不加渐变、描边或阴影。

#### 状态标签
- 右侧纵向排列；
- 推荐：`74 × 34px`；开源：`74 × 33px`；
- 胶囊边框 `1px`；
- 左侧 `6px` 实心圆点；
- 推荐：浅蓝底、蓝字、蓝边；
- 开源：浅绿底、绿字、绿边；
- 两个标签间距 `7px`。

### 5.3 双摘要指标卡

#### 外观
- 尺寸约 `306 × 114px`；
- 暖白背景；
- 圆角 `15px`；
- 内边距 `20px 21px 16px`；
- 轻阴影；
- 两卡间距 `17px`。

#### 内部布局
1. 顶行：左侧英文斜体眉题，右侧中文释义；
2. 中行：左侧主数字与小注，右侧蓝色排名；
3. 底行：一条横向进度线。

#### 进度线
- 轨道高 `4px`，浅蓝灰；
- 激活段蓝色；
- 圆角端点；
- 左卡激活比例约 `60%`，右卡约 `59%`，应由数据驱动。

### 5.4 雷达主卡

- 尺寸：`628 × 627px`；
- 圆角：`20px`；
- 背景：暖白；
- 内边距：顶部 `17px`，左右 `20px`，底部 `13px`；
- 阴影略强于小卡，但仍需克制；
- 内容分为：图例/标题行、雷达区、数据来源行。

#### 顶部图例
- 左上纵向两项；
- 每项由 `22 × 18px` 圆角描边方块和文字组成；
- 主系列方块：蓝边 + 浅蓝填充；
- 平均值方块：橙边 + 浅橙填充；
- 两行间距约 `7px`。

#### 卡片标题
- 右上：`主客观混合雷达图`；
- `15px / 500`；
- 与图例顶边对齐。

### 5.5 数据来源行

- 位于主卡底部中央；
- 文案：`数据来源  arena.ai  ·  artificialanalysis.ai`；
- 中文与站点名之间约 `8px`；
- 站点名用衬线斜体 `15px`；
- 来源 Logo 使用实际 SVG/图片，尺寸约 `17–20px`；
- 禁止使用 emoji 代替来源图标。

### 5.6 底部元数据卡

布局：`2 行 × 3 列`。

- 总宽 `628px`；
- 列间距 `13px`；
- 行间距 `13px`；
- 第一行单卡约 `201 × 66px`；
- 第二行单卡约 `201 × 66px`；
- 背景暖白，圆角 `12px`；
- 内边距 `12px 17px`；
- 默认无明显阴影或仅极轻阴影。

内容结构：
- 标签：顶部，`13px` 灰棕色；
- 值：底部，`17px` 深色；
- 排名：右上浅蓝胶囊；
- 单位：跟随数值，`13px` 灰棕色；
- 模态图标：单色线性图标，米灰色，间距 `7px`。

### 5.7 页脚

- 顶部有 `1px` 分隔线；
- 左侧为注释，右侧为署名与日期；
- 距页面左右 `43px`；
- 垂直居中；
- 左侧字号 `12px`，右侧 `14px`；
- 署名和日期之间约 `20px`。

---

## 6. 六维雷达图规范

### 6.1 几何

- 雷达中心估算：相对于页面 `(358, 739)`，相对于主卡 `(314, 335)`；
- 外接半径：约 `183px`；
- 6 个轴，从顶部开始，顺时针排列；
- 顶点角度：`-90°, -30°, 30°, 90°, 150°, 210°`；
- 同心六边形层数：`5`；
- 外框和网格均为 `1px #C9D7DF`；
- 轴线同色，不加虚线；
- 中心纵轴保持垂直。

推荐 Canvas 公式：

```js
const angle = -Math.PI / 2 + index * Math.PI * 2 / 6;
const x = cx + Math.cos(angle) * radius * normalizedValue;
const y = cy + Math.sin(angle) * radius * normalizedValue;
```

### 6.2 数据系列

#### 主系列：模型值
- 描边 `#356EAD`，宽 `3px`；
- 填充 `rgba(61,111,169,.54)`；
- 顶点可不画圆点，保持截图中的平面感；
- 接缝使用 `round`。

#### 对比系列：平均值
- 描边 `#D98058`，宽 `1.5px`；
- 填充 `rgba(217,128,88,.18)`；
- 绘制顺序在主系列之前，避免压住蓝色轮廓。

绘制顺序：网格 → 坐标轴 → 平均值填充/描边 → 主系列填充/描边 → DOM 标签。

### 6.3 六维标签布局

标签使用独立 DOM 层，不直接画在 Canvas 中，以保证中文排版和排名胶囊清晰。

| 方位 | 维度 | 布局 |
|---|---|---|
| 顶 | 学术认知边界 | 排名胶囊在最上；数值与维度名同一行；平均值紧随其后 |
| 右上 | 长文本推理 | 维度名居中；蓝/橙数值上下或同组；排名胶囊置右 |
| 右下 | 指令遵循 | 同右上 |
| 底 | 工具调用 | 数值和维度名在外框下方；排名胶囊再下一行 |
| 左下 | 代码编程 | 镜像右下布局 |
| 左上 | 事实可靠性 | 镜像右上布局 |

数值语义：
- 蓝色数字 = 当前模型；
- 橙色数字 = 平均值；
- 排名胶囊 = 该维度名次。

### 6.4 排名胶囊

- 高度约 `22px`；
- 最小宽度 `32px`；
- 横向内边距 `7px`；
- 背景 `#E8F0F7`；
- 字色 `#356EAD`；
- `14px / 600`；
- 圆角 `999px`；
- 不使用边框或只用极淡蓝边。

### 6.5 防碰撞

- 标签距离最外层雷达网格至少 `18px`；
- 标签与主卡边缘至少 `16px`；
- 右上与右下标签应预留足够内收空间，**不能延伸到卡片外**；
- 长中文名不换行；空间不足时先减少标签组间距，不缩小到 `14px` 以下；
- 红色批注线所指区域仅用于提醒右侧标签边界，批注本身不实现。

---

## 7. 图标规范

- 使用细线、低对比的单色图标；
- 基准尺寸 `14 × 14px`，来源 Logo 可为 `18 × 18px`；
- 线宽 `1.25–1.5px`；
- 默认色 `#C1B9AD`；
- 禁止使用彩色 emoji；
- 图片、音频、视频等模态图标必须保持统一视觉尺寸和 `7px` 间距；
- Logo/来源标识优先使用原始 SVG，并提供 `aria-label` 或可读替代文本。

---

## 8. 交互与动效

该页面以展示和录制为主，交互应弱化。

### 8.1 页面进入

1. 卡片整体淡入：`280ms ease-out`；
2. 雷达网格先显示；
3. 两个数据多边形从中心展开到目标值：`700ms cubic-bezier(.22,.8,.25,1)`；
4. 数字和排名胶囊延迟 `120ms` 淡入。

### 8.2 数据切换

- 标题交叉淡入淡出：`220ms`；
- 摘要数字可使用 `400–600ms` 数字补间；
- 雷达顶点使用现有 `requestAnimationFrame` 插值；
- 卡片位置不移动，避免录屏时画面跳动；
- 不使用弹跳、3D 翻转或强烈发光。

### 8.3 悬停与焦点

若卡片可交互：
- hover 仅将阴影提升到 `0 9px 22px rgba(78,98,108,.14)`；
- focus-visible：`2px solid #437DBA; outline-offset: 3px`；
- 状态标签不可交互时不显示手型光标。

### 8.4 减弱动画

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    transition-duration: 1ms !important;
  }
}
```

---

## 9. 无障碍要求

- 主正文与背景对比度至少 `4.5:1`；
- 蓝/橙数据除颜色外，还通过图例、位置或文本含义区分；
- Canvas 提供可访问名称，并在 DOM 中提供六维数据表作为屏幕阅读器替代；
- 页面缩放到 `200%` 时，文字不可被卡片裁切；
- 最小正文不小于基准画布 `12px`；
- 水印设置 `aria-hidden="true"`；
- 纯装饰图标设置空 `alt`，信息图标必须提供替代文本。

---

## 10. 建议 HTML 结构

```html
<main class="model-report" aria-labelledby="model-title">
  <header class="brand-header">
    <div class="brand-lockup">...</div>
    <div class="source-watermark" aria-hidden="true">...</div>
  </header>

  <section class="model-heading">
    <h1 id="model-title">GLM 5.2</h1>
    <div class="status-stack">...</div>
  </section>

  <section class="summary-grid" aria-label="核心指标">
    <article class="summary-card">...</article>
    <article class="summary-card">...</article>
  </section>

  <section class="radar-card" aria-labelledby="radar-title">
    <header class="radar-card__header">
      <div class="radar-legend">...</div>
      <h2 id="radar-title">主客观混合雷达图</h2>
    </header>
    <div class="radar-stage">
      <canvas class="radar-canvas"></canvas>
      <div class="radar-label-layer">...</div>
    </div>
    <footer class="radar-sources">...</footer>
  </section>

  <section class="metadata-grid" aria-label="模型元数据">...</section>

  <footer class="report-footer">
    <p class="report-note">...</p>
    <p class="report-signature">...</p>
  </footer>
</main>
```

---

## 11. 响应式断点

### 海报模式（默认）

```css
.report-shell {
  width: min(100vw, calc(100vh * 706 / 1260));
  aspect-ratio: 706 / 1260;
}
```

- `>= 706px`：以原始逻辑尺寸显示或整体放大；
- `420–705px`：整页等比缩小，结构不变；
- `< 420px`：默认仍等比缩小，保证视觉还原。

### 阅读模式（可选类名 `.is-reading-mode`）

- `< 600px`：摘要卡改为单列；
- `< 600px`：元数据卡改为两列；
- `< 420px`：元数据卡改单列；
- 雷达图区保持正方形，标签可改为图下数据表；
- 阅读模式和录屏海报模式必须分开，不能自动破坏录屏构图。

---

## 12. 可直接落地的 CSS 骨架

```css
.model-report {
  box-sizing: border-box;
  position: relative;
  width: 706px;
  min-height: 1260px;
  padding: 28px 43px 0;
  overflow: hidden;
  color: var(--rr-text-primary);
  background: var(--rr-page-bg);
  border: 1px solid var(--rr-page-border);
  font-family: var(--rr-font-sans);
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 17px;
}

.summary-card,
.radar-card,
.metadata-card {
  background: var(--rr-card-bg);
  border: 1px solid var(--rr-card-border);
  box-shadow: var(--rr-shadow);
}

.summary-card { border-radius: 15px; }
.radar-card { border-radius: 20px; }
.metadata-card { border-radius: 12px; }

.metadata-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px;
}
```

---

## 13. 实现验收清单

### 画布与构图

- [ ] 基准页面为 `706 × 1260`，缩放后保持相同比例。
- [ ] 左右主边距约 `43px`，所有主要卡片左、右边缘对齐。
- [ ] 页面顺序严格为：品牌栏 → 标题 → 双摘要 → 雷达主卡 → 六张元数据卡 → 页脚。
- [ ] 右侧红色手绘线完全不存在于实现中。
- [ ] 右上水印可独立开关，不影响布局。

### 视觉

- [ ] 页面背景是浅灰蓝，卡片是暖白，不得误做成深色主题。
- [ ] 主文字近黑，辅助文字灰棕。
- [ ] 主系列始终使用蓝色，对比平均值始终使用橙色。
- [ ] 阴影轻柔，无明显黑边或玻璃拟态高光。
- [ ] 大标题 `GLM 5.2` 约 `67px`，字重偏常规而非粗黑。

### 卡片

- [ ] 两张摘要卡等宽，间距约 `17px`。
- [ ] 雷达主卡约 `628 × 627px`，圆角约 `20px`。
- [ ] 元数据区域为 2 行 × 3 列，间距约 `13px`。
- [ ] 卡片内文字在 200% 缩放时不被截断。

### 雷达图

- [ ] 6 个维度、5 层同心六边形、6 条径向轴线。
- [ ] 平均值先绘制，蓝色主系列后绘制。
- [ ] 主系列描边约 `3px`，填充透明度约 `0.54`。
- [ ] 标签层使用 DOM，与 Canvas 解耦。
- [ ] 右侧两组标签不越过主卡右边缘。
- [ ] 六个维度均显示模型值、平均值与排名（数据存在时）。

### 字体与图标

- [ ] 中西文字体有系统降级栈。
- [ ] 英文眉题和来源站点名使用衬线斜体。
- [ ] 所有图标为统一线性风格，不使用 emoji。
- [ ] 排名胶囊为浅蓝底、蓝字、全圆角。

### 动效与无障碍

- [ ] 雷达展开动画在 `700ms` 左右，不卡顿。
- [ ] `prefers-reduced-motion` 下动画可关闭。
- [ ] Canvas 有文字替代或隐藏数据表。
- [ ] 蓝/橙系列不只依赖颜色进行区分。
- [ ] 键盘焦点清晰可见。

---

## 14. 与 Butter Radar 当前项目的映射建议

- 保留 `index.html` 现有 `tick()`、场景切换和 Canvas 插值机制；
- 将此规范作为 `RADAR` 场景的新视觉皮肤，不改动 `INTRO / CG / ENDING` 的时间轴语义；
- 将蓝色主系列、橙色平均值、背景、卡片和文字颜色抽成主题 token；
- `window.GAME_LIST` 或运行时 `games` 中增加客观指标、平均值、维度排名、模型元数据字段；
- 雷达网格和数据面继续由 Canvas 绘制，六组外部标签改用 DOM 覆盖层；
- 水印、数据来源和底部注释均应配置化，避免写死在绘制函数中。
