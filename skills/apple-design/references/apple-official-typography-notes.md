# Apple 官方字体与排版资料：可用要点

整理日期：2026-12-16。适用于 Apple 风格网页与中文界面的字号、字重、光学尺寸和对齐。官方来源见每节。

## 1. HIG Typography：字重与层级

来源：https://developer.apple.com/design/human-interface-guidelines/typography
本地 tracking / Dynamic Type 表：`typography-tracking.md`

官方可用要点：
- 避免过细字重：**Prefer Regular, Medium, Semibold, or Bold**；不要用 Ultralight、Thin、Light，尤其不能用于小字号。
- 层级优先通过**字号、颜色、间距**建立，不是把所有东西都加粗。
- 系统字体 UIKit / SwiftUI 会根据语义字号自动处理 tracking 和 leading；自定义字体模拟时应读取官方 tracking 表。
- 中文等 CJK 字形复杂，过粗/过细都影响可读性；界面正文优先 Regular，强调用 Semibold，不要全页 Bold。

## 2. Apple Fonts：SF Pro 的光学尺寸与动态字距

来源：https://developer.apple.com/fonts/

官方可用要点：
- **San Francisco** 使用 size-specific outlines 和 dynamic tracking，在不同字号下保持可读性。
- **SF Pro** 有 nine weights、variable optical sizes、four widths，以及 rounded 变体；大字号与正文不应机械使用同一套字距。
- Apple 系统在 Apple 设备上自动选择 SF Pro Text / SF Pro Display 与光学尺寸；Web 上写 `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text"` 即可，无需强制加载字体。
- 数字默认 proportional；价格/数量这类对齐数据应额外使用 `font-variant-numeric: tabular-nums`。

## 3. 中文 Web 的落地规则（本插件采用）

### 字体栈
```css
:root {
  --font: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text",
          "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}
body {
  font-family: var(--font);
  font-optical-sizing: auto;
}
```
- Apple 设备走 SF Pro / PingFang；Windows 走 Microsoft YaHei 回退。
- 不要为了「设计感」引入装饰性衬线/手写体作为正文；New York 只适合明确的编辑性标题且要单独验证中文回退。
- PingFang SC 没有真正的 Bold/Heavy 字重；**中文不要用 700/800 作为默认强调**，浏览器会合成粗体，看起来笨重、像 AI 模板。跨平台中文优先 500，Apple 设备最多 600；标签 500，正文 400。
- Windows 的 Microsoft YaHei 通常只有 Regular/Bold：`600` 可能映射成 Bold，看起来比 Mac 上重很多。**跨平台中文大标题优先用 500（Medium/Regular），按钮/小标签用 500，只有极少数需要强强调的短文本用 600**；上线前在 Windows 实机看一遍。

### 推荐字重使用
| 角色 | 字重 | 原因 |
|---|---|---|
| 正文、说明 | 400 | 可读、不过度抢层级 |
| 导航、标签、次级按钮、元数据 | 500 | 清晰但不假装标题 |
| 页面标题、章节标题、主按钮、价格 | 500（跨平台）/ 600（Apple 设备） | HIG 允许 Medium/Semibold；中文跨平台优先 500，避免 Windows 合成粗体 |
| 已选中/当前项 | 500–600 + 颜色/底色 | 不只加粗，配合状态背景 |
| 极小字（11–12px） | 500 | 不要 Light/Thin |

### 推荐字号（Web 中文）
- Hero 标题：`clamp(54px, 6.6vw, 80px)`，**500（跨平台中文）或 600（Apple 设备）**，行高 1.05；移动端 `44–56px`。不要 96px + 700。
- Hero 副标题：`clamp(20px, 2.3vw, 26px)`，500，行高 1.35。
- 章节标题：28–34px，500（中文跨平台）或 600，行高 1.18；不要每个 section 都 700。
- 正文：17px，400，行高 1.75（中文 Web 宽松一点）。
- 元数据/说明：13px，500，行高 1.3–1.4。
- 导航：13px，500；iOS Tab 标签：10px，500。
- 主按钮：17px，500（Apple 设备可用 600）；商品名：15px，500；价格：15px，500–600（tabular-nums）。
- FAQ 问题：16px，500；答案：15px，400，行高 1.7。

### 字距
- 中文正文与标题：`letter-spacing: 0`；不要给中文加 0.1em/0.2em「高级感」字距。
- 英文小标签（如 `QUIET SEASON`、`LOOKBOOK`）：可用 0.06–0.1em tracking，并且不要重复堆满全页。
- 大号 SF Pro：使用 HIG tracking 表（越大越紧）；不要用同一 tracking 跑所有字号。
- 中文标题可用 `text-wrap: balance` 优化换行。

## 4. 「一看就是 AI」的排版反模式

- Hero 96px + 700/800，整页所有标题都 700。
- 正文和标题重、标签也重，所有东西都在喊；没有 400/500/600 的层次。
- 中文加宽字距、英文全大写小标签满屏重复。
- 每个区块都用同一种「小灰标题 + 大粗标题 + 两行灰字」模板。
- 使用 `Light/Thin` 字体追求高级感，结果小字发虚。
- 价格/数量不是等宽数字，列表跳动。
- 所有按钮都是黑底/蓝底大字，没有次级、文本链接和纯导航的层级。
- 用渐变文字、超大胶囊标签、随机粗体混搭来制造「设计感」。

## 5. 交付前排版检查

- [ ] 页面是否只有 400 / 500 / 600 三档主要字重，而不是 700/800 满屏？
- [ ] Windows 实机上中文大标题是否没有被 600 合成成粗暴 Bold？跨平台中文标题优先 500。
- [ ] 中文是否没有额外 letter-spacing？
- [ ] 标题是否使用 500/600，且移动端字号不会压过内容？
- [ ] 正文是否 17px 左右、行高 ≥1.6，颜色不是纯黑刺眼？
- [ ] 页面主视觉是否没有 96px + 700 的 AI 海报感？
- [ ] 价格、数量、合计是否 `font-variant-numeric: tabular-nums`？
- [ ] 按钮/链接/标签/静态文字是否有清晰的字重与颜色层级，而不是全都像按钮？

官方链接：
- https://developer.apple.com/design/human-interface-guidelines/typography
- https://developer.apple.com/design/human-interface-guidelines/typography.md
- https://developer.apple.com/fonts/
