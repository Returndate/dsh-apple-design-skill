# Apple Store 官网多级菜单（globalnav flyout）观察记录

观察日期：2026-12-16。来源：https://www.apple.com.cn/store（Apple Store 在线商店）。使用 1440×900 与 375×812 的浏览器窗口直接观察 DOM、计算样式、过渡与实际展开画面；下列数字来自当次页面，不是对 Apple 源码的复制。

## 1. 桌面端实际结构

- 导航高度：44px。
- 触发方式：鼠标悬停或点击导航项右侧的目录按钮；点击品牌/导航文字本身会进入商店首页。
- 面板：绝对定位在导航下方（`top: 44px`），全宽，横向贯穿整个视口（实测 1425px，等于 1440 减 15px 滚动条）。
- 面板背景：`rgb(250, 250, 252)`（`#fafafc`）；无边框、无投影。
- 面板高度：Store 菜单 490px（含 8 个 elevated 链接）；`overflow: hidden`。
- 面板过渡：`height 0.24s cubic-bezier(0.4, 0, 0.6, 1)`。
- 内容容器：`max-width: 1024px`，水平居中；`display: flex`；`padding: 40px 22px 84px`。
- 分组：
  - 第一组 `globalnav-submenu-group-elevated`：右侧留 `88px`；
  - 其余组：右侧留 `44px`；
  - 分组不是等宽 grid，而是由内容宽度 + 组内右内边距决定。
- 第一组（Store 示例）标题「选购」，大号链接：
  - 字号 24px，字重 600，行高 28px；
  - 颜色 `#333336`；
  - letter-spacing `0.216px`；
  - padding `9px 11px 7px`，单项高度 44px；
  - 共 8 项（选购好礼、Mac、iPad、iPhone、Apple Watch、Apple Vision Pro、AirPods、配件）。
- 其余组（Store 示例）：
  - 标题「快速链接」：查找零售店、订单状态、Apple Trade In 换购计划、分期付款、个人设置辅导；
  - 标题「专属商店选购」：认证的翻新产品、教育、商务；
  - 小号链接：12px，字重 600，行高 16px，颜色 `#333336`，padding `7px 11px`。
- 分组标题：12px，字重 400，行高 16px，颜色 `#6e6e73`。
- 链接 hover 过渡：`color 0.32s cubic-bezier(0.4, 0, 0.6, 1)`。
- 链接从左侧略微缩进（padding 11px 配合负 margin 对齐文本），标题与链接文字左边缘一致。

## 2. 桌面端帘幕（curtain）

- 全屏固定元素，覆盖面板下方页面；z-index 位于导航/面板之下。
- 背景：`rgba(232, 232, 237, 0.4)`。
- 背景模糊：`backdrop-filter: blur(20px)`（截图确认页面内容被整屏模糊，导航与面板保持清晰）。
- 过渡：`opacity 0.32s cubic-bezier(0.4, 0, 0.6, 1) 0.08s, visibility 0.32s steps(1, start) 0.08s`。
- 点击帘幕可关闭菜单（实际交互应以页面行为为准）。

## 3. 动效资料（直接观察 + 公开提取）

直接观察/计算样式：
- 面板高度过渡：`height 0.24s cubic-bezier(0.4, 0, 0.6, 1)`。
- 帘幕淡入延迟 80ms，持续 320ms。
- 链接颜色过渡：320ms。
- 面板内所有内容为同一层级，无自定义两栏主菜单；属于「顶部导航 → 分组 flyout（首组大号链接 + 小号快捷链接）」的多级结构。

公开设计提取的补充（非 Apple 官方源码，作为动效线索）：
- `globalnav-flyout-slide-forward-next`：0% opacity 0 + translateX(8px) → 100% opacity 1 + translateX(0)。
- `globalnav-flyout-slide-back-next`：反向 8px。
- `globalnav-chevron-slide-in-hover`：opacity 0 + translateX(-4px) → opacity 1 + translateX(0)。
- `globalnav-fade-in`：opacity 0 → 1。
- 提取资料提到链接 opacity 时长约 0.5s、菜单关闭延迟约 0.12s、菜单横向间距 88px。
- 来源：https://layout.design/gallery/apple 与 https://github.com/manavarya09/design-extract 的 Apple 设计语言提取；这些是第三方观察，不是 Apple 官方规范。

## 4. 移动端实际观察

来源：https://www.apple.com.cn/store，375×812，触摸模式。
- 点击菜单按钮后，主菜单容器为全屏 375×812。
- 页面滚动被锁定（body/html 加上 `globalnav-noscroll`）。
- 画面右上角是关闭按钮；导航打开时仍保持全屏白底。
- 同一时间只显示一个主菜单/子菜单，一级项点击后进入自己的全屏子列表。
- 视觉上属于「全屏下拉 + 可进入的列表页」，不是底部 Sheet。

## 5. 可执行重做配方（服装电商适配）

```css
.nav-flyout {
  position: absolute; top: 100%; left: 0; right: 0;
  height: 0; overflow: hidden;
  background: #fafafc;
  transition: height .24s cubic-bezier(.4, 0, .6, 1);
}
.nav-flyout-content {
  display: flex; align-items: flex-start;
  width: min(1024px, 100%); margin: 0 auto;
  padding: 40px 22px 84px;
}
.nav-flyout-group { flex: 0 0 auto; padding-right: 44px; }
.nav-flyout-group-elevated { padding-right: 88px; }
.nav-flyout-heading { font-size: 12px; font-weight: 400; color: #6e6e73; }
.nav-flyout-link { font-size: 12px; font-weight: 600; color: #333336; padding: 7px 11px; }
.nav-flyout-link-elevated { font-size: 24px; line-height: 28px; padding: 9px 11px 7px; letter-spacing: .216px; }
.nav-curtain {
  position: fixed; inset: 0; z-index: 40;
  background: rgba(232, 232, 237, .4);
  backdrop-filter: blur(20px) saturate(1.8);
  opacity: 0; visibility: hidden;
  transition: opacity .32s cubic-bezier(.4, 0, .6, 1) .08s,
              visibility .32s steps(1, start) .08s;
}
.nav-curtain.is-open { opacity: 1; visibility: visible; }
```

JS 关键点：
- 打开：显示面板 → 高度设为 0 → 强制回流 → 测量 `scrollHeight` → 设置 px 高度 + 加 `.is-open`；同时打开帘幕与 `aria-expanded`。
- 关闭：高度设回 0 → 移除 `.is-open` 与帘幕；240ms 后再 `hidden=true`。
- 悬停打开用约 80ms 延迟，离开导航/面板约 120ms 后关闭；点击触发按钮也可切换。
- Esc、点击外部、点击帘幕都会关闭；焦点返回触发按钮。
- 一级大链接可直接筛选/跳转；小号组提供快捷链接；不要把所有一级分类都做成独立下拉。

## 6. 与本插件旧规则的关系

此前本插件写的「左栏一级、右栏二级」是自创的两栏选择器；Apple Store 实际是多列分组 flyout：**第一组用 24px 大号链接，其余组用 12px 小号链接，下面整屏模糊帘幕**。制作 Apple.com 风格时应优先使用本文件的结构与动效，不要把自创两栏 UI 当作 Apple 原版。
