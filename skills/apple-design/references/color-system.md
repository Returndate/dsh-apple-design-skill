# Apple 配色逻辑与系统颜色

来源：Apple Human Interface Guidelines · Color（2026-12-16 抓取官方页面与 Markdown）。本文件把 HIG 的颜色原则、iOS/macOS 语义颜色、Liquid Glass 配色和 Apple.com 营销配色整理成可执行的规则。

## 1. 核心配色逻辑

Apple 的配色不是「挑几个好看的色相」，而是**语义 + 克制 + 环境适配**：

1. **颜色承担含义，不承担装饰**
   - 同一个颜色不要同时表示不同含义；例如强调色用于可交互控件，就不要拿它来装饰不可点击的文字。
   - 控件、状态、链接、危险操作各有语义颜色；不要为了「丰富」增加无含义的色块。
2. **先中性色，再强调色**
   - 界面主体是中性背景和文字层级；颜色留给**可交互**或**需要强调**的元素。
   - 一屏通常只有一个主要填充强调动作；两个以上会稀释主次。
3. **必须同时适配浅色、深色、增强对比度**
   - 自定义颜色要为浅色、深色、Increase Contrast 各提供变体（或使用系统动态颜色）。
   - 即使产品只有一种外观，也要为 Liquid Glass 自适应准备另一套颜色。
4. **颜色不能是唯一信息载体**
   - 状态同时用文字、图标、形状或位置表达；考虑色盲用户与不同文化语境（如红/绿涨跌在部分市场含义不同）。
5. **透明度、材质、周边内容会改变颜色观感**
   - 同一颜色放在玻璃、模糊、彩色图片或不同光照下会变；重要内容用不透明底或提高对比度。
6. **原生使用系统颜色 API，不硬编码**
   - HIG 给出的 RGB/HEX 只是设计参考；运行时用 SwiftUI `Color`、UIKit `UIColor`、AppKit `NSColor`，让系统随外观/对比度/透明度设置更新。
7. **色彩管理**
   - 默认使用 sRGB；有 wide color 的图片/状态可用 Display P3，并嵌入配置文件；P3 渐变在 sRGB 显示器上可能裁切，必要时提供两套资源。

## 2. Liquid Glass 配色规则（iOS 26+）

- Liquid Glass **默认没有固有色**，会折射/透出下方内容的颜色；小元素（tab bar、toolbar）随下方内容在浅/深外观间切换，符号默认单色。
- 不要在玻璃内容层大面积上色；玻璃只用于导航和控制等**功能层**。
- 强调时只给**一个**主要动作的玻璃背景染色（例如 Done 按钮），并优先染背景而不是染符号/文字。
- 不要给多个工具按钮同时加彩色玻璃背景；错例是工具栏所有按钮都有蓝底，对例是只有 Done 有蓝底。
- 彩色内容在玻璃下方滚动时，默认/静止状态仍要保持控件文字与背景对比；背景太花时控件用单色或足够区分的强调色。
- 大元素（侧栏等）的 Liquid Glass 更不透明，以保障可读性；不要为了「通透」牺牲内容可读性。

## 3. iOS / iPadOS 语义颜色

背景：
- System 背景：light `#FFFFFF` / `#F2F2F7` / `#FFFFFF`；dark `#000000` / `#1C1C1E` / `#2C2C2E`。
- Grouped 背景：light `#F2F2F7` 页面 / `#FFFFFF` cell；dark `#000000` 页面 / `#1C1C1E` cell。
- 使用顺序：primary 用于整体视图，secondary 用于分组，tertiary 用于二级元素内的再分组。

文字/前景：
- `label`：light `#000000`，dark `#FFFFFF`。
- `secondaryLabel`：`rgba(60,60,67,.60)` / `rgba(235,235,245,.60)`。
- `tertiaryLabel`：`.30` 透明度；`quaternaryLabel`：`.18` / `.16`。
- `separator`：`rgba(60,60,67,.29)` / `rgba(84,84,88,.60)`。
- `link`：系统蓝色；`placeholderText` 使用 tertiary 语义。

> 不要把 separator 当文字色，也不要把 secondaryLabel 当背景色；不要重定义系统动态颜色的语义。

## 4. 系统颜色值（参考，运行时请用 API）

iOS/iPadOS 默认值（浅色 / 深色），来自 HIG Color 2025-12 更新：

| 颜色 | Light | Dark |
|---|---|---|
| Red | `#FF383C` | `#FF4245` |
| Orange | `#FF8D28` | `#FF9230` |
| Yellow | `#FFCC00` | `#FFD600` |
| Green | `#34C759` | `#30D158` |
| Mint | `#00C8B3` | `#00DAC3` |
| Teal | `#00C3D0` | `#00D2E0` |
| Cyan | `#00C0E8` | `#3CD3FE` |
| Blue | `#0088FF` | `#0091FF` |
| Indigo | `#6155F5` | `#6D7CFF` |
| Purple | `#CB30E0` | `#DB34F2` |
| Pink | `#FF2D55` | `#FF375F` |
| Brown | `#AC7F5E` | `#B78A66` |

系统灰阶（iOS/iPadOS，浅色 / 深色）：

| 名称 | Light | Dark |
|---|---|---|
| systemGray | `#8E8E93` | `#8E8E93` |
| Gray 2 | `#AEAEB2` | `#636366` |
| Gray 3 | `#C7C7CC` | `#48484A` |
| Gray 4 | `#D1D1D6` | `#3A3A3C` |
| Gray 5 | `#E5E5EA` | `#2C2C2E` |
| Gray 6 | `#F2F2F7` | `#1C1C1E` |

HIG 还提供 Increase Contrast 的对应值；在需要高对比场景时使用系统动态颜色，不要自行「加亮一点」代替增强对比度适配。

## 5. 应用到网页的映射建议

网页没有 UIKit 的动态颜色 API，设计系统应为每个语义角色定义 light / dark 两套 token：

```css
:root {
  /* App HIG-like semantic tokens — light */
  --label: #000000;
  --label-2: rgba(60, 60, 67, .60);
  --label-3: rgba(60, 60, 67, .30);
  --separator: rgba(60, 60, 67, .29);
  --bg: #ffffff;
  --bg-2: #f2f2f7;
  --bg-3: #ffffff;
  --bg-grouped: #f2f2f7;
  --cell: #ffffff;
  --tint: #0088ff;

  /* Marketing palette — apple.com-like */
  --mk-text: #1d1d1f;
  --mk-muted: #86868b;
  --mk-surface: #f5f5f7;
  --mk-ink: #000000;
  --mk-on-ink: #f5f5f7;
  --mk-on-ink-muted: #a1a1a6;
  --mk-link: #0066cc;
  --mk-link-dark: #2997ff;
  --mk-cta: #0071e3;
  --mk-cta-hover: #0077ed;
}

@media (prefers-color-scheme: dark) {
  :root {
    --label: #ffffff;
    --label-2: rgba(235, 235, 245, .60);
    --label-3: rgba(235, 235, 245, .30);
    --separator: rgba(84, 84, 88, .60);
    --bg: #000000;
    --bg-2: #1c1c1e;
    --bg-3: #2c2c2e;
    --bg-grouped: #000000;
    --cell: #1c1c1e;
    --tint: #0091ff;
  }
}
```

- 文本对比度：正文≥4.5:1，大字≥3:1；深色模式单独检查，不要从浅色推断。
- 浅色 marketing 段落：白 `#fff` 或 `#f5f5f7` 交替；深色段落：纯黑 `#000` + 文本 `#f5f5f7`（不用纯白）+ 次要文本 `#a1a1a6`；链接 #2997ff。
- 不把系统 tint 全部铺到页面上；Apple 页面通常以中性色为主，颜色集中在 CTA、链接、状态与产品图像。

## 6. Apple.com 营销配色逻辑（与 App HIG 区分）

Apple.com 的产品页不是把 HIG 组件放大，而是另一套营销语法：

- **页面中性，产品有色**：页面底色基本是白 / `#f5f5f7` / 纯黑，产品图像、视频和少量强调色提供色彩。
- **只有一个功能性蓝色**：链接 `#0066cc`（浅色）/ `#2997ff`（深色）；CTA `#0071e3`；悬停 `#0077ed`。不要把蓝、紫、荧光绿同时用作按钮色。
- **黑/白/浅灰交替**：功能区块通过背景翻转（白→`#f5f5f7`→黑→白）建立节奏，不靠彩色渐变区分区块。
- **渐变只作为少量营销手法**：Apple 有时用渐变文字/彩色产品光效，但它是特定 campaign 的一两个 moment，不是全站默认。
- **深色区不要纯白大字**：`#f5f5f7`；次要 `#a1a1a6`；卡片 `#1d1d1f` + `rgba(255,255,255,.08)` 细边。
- **不用按钮投影/阴影制造层级**：按钮靠填充、字重和间距；链接文本用蓝色 + 无下划线或阅读页内下划线。
- **页面色彩不超过「中性阶 + 一个品牌蓝」**；产品本身的颜色摄影可以很丰富。

## 7. 配色自检

- [ ] 颜色是否都有语义（背景、文字、强调、危险、链接），而不是凭喜好加色？
- [ ] 是否只有 1 个主要强调色 / 一屏 1 个主要填充动作？
- [ ] 浅色、深色、Increase Contrast 三套是否都检查过？
- [ ] 是否避免让颜色成为唯一状态指示？
- [ ] Liquid Glass 是否只对少数主操作染色，且优先染背景而非符号？
- [ ] 营销页面是否以中性色为主，色彩主要由产品图像/CTA/链接承担？
- [ ] 是否避免紫蓝粉多色渐变和彩虹光斑作为默认主视觉？
- [ ] 是否用系统动态颜色（原生）或语义 token（Web）而不是散落 hex？
- [ ] 图片/渐变是否嵌入合适的 sRGB / P3 色彩管理？
