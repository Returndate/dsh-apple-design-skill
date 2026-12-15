# 交互可发现性、按钮层级与多级菜单

适用：Apple 风格网页 / 电商。解决「用户不知道哪里能点、哪些只是装饰」和「多级菜单看不见」的问题。官方依据见 `apple-official-components-notes.md`（Buttons / Menus / Sheets / Disclosure / Segmented / Tab bars / Accessibility）；示例实现见 `D:\dsh\clothing-store\index.html`。

## 1. 可点击 / 不可点击的硬规则

### 可点击元素必须有至少两个 cue
- 语义元素：`<button>`、`<a>`、`<details>`、`<summary>`。
- 形状/底色：主按钮实心胶囊；次级按钮灰色填充或描边；文本链接用 accent 色 + 箭头/下划线。
- 状态：`cursor:pointer`、`:hover`、`:active`、`:focus-visible`。
- **hover 要有明显但克制的物理反馈**：按钮/图标按钮至少使用 `filter: brightness(1.04–1.06)` + `transform: scale(1.02–1.06)` 之一，并配合颜色/底色变化；过渡约 0.25s。Apple Store 的导航触发器还会让 chevron 滑入。
- 导航项：Apple Store 桌面导航没有 pill 背景；用颜色/透明度变化 + 轻微放大 + hover 时箭头滑入作为 cue。不要把导航做成满屏胶囊按钮。
- 图标按钮：必须有 `aria-label` 或可见文字；关闭按钮用 X 图标。

### 不可点击元素绝对不能伪装
- 静态图片、Lookbook 卡片、评价卡、装饰图：不要 hover 放大、不要 cursor:pointer、不要按压缩放。
- 不要给非链接标题加蓝色或箭头。
- 非交互卡片不要用阴影抬高/缩放来暗示可点击。
- 如果 Lookbook 图不能点，就保持静态；若要做 hover，必须先把它变成可点击的入口。

### 按钮层级（最多三层）
1. **Primary**：页面主动作（选购、去结算）。实心 accent 胶囊。
2. **Secondary**：次要动作（了解面料、查看详情）。accent 文本 + 箭头，或灰色填充胶囊。
3. **Tertiary / Nav**：导航、菜单、筛选。文字/箭头 hover + 轻微放大 / 分组列表 / 分段控件。
- 同一屏不要超过一个 Primary 蓝色实心按钮（除非是重复的卡片 CTA）。
- 禁用态：降低透明度 + `aria-disabled`，不要只变灰看不清。
- 统一 hover：主按钮/次按钮/图标按钮 `scale(1.02–1.06)` + `brightness(1.04–1.06)`；按压统一 `scale(.97)`；不要水波纹。
- 所有可点击控件都要有过渡时间（约 0.25s），不要瞬间跳变。

## 2. Apple Store 官网多级菜单（实测）

依据：2026-12-16 直接观察 `https://www.apple.com.cn/store`，完整测量与配方见 `apple-official-store-flyout.md`。**不要用自创的左栏一级/右栏二级两栏选择器冒充 Apple 原版。**

### 桌面：Apple Store globalnav flyout
- 导航 44px 高；全宽 flyout 固定在导航下方（`top:100%`），背景 `#fafafc`，无边框、无投影，`overflow:hidden`。
- 内容容器 `max-width:1024px`，`display:flex`，`padding:40px 22px 84px`。
- 分组结构：第一组 `elevated`：24px/600 大号链接，右侧留 88px；其余组 12px/600 小号链接，右侧留 44px；分组标题 12px/400 `#6e6e73`。
- 大号链接行高 28px、padding `9px 11px 7px`、字距 0.216px；小号链接 padding `7px 11px`；链接 hover 颜色过渡 0.32s。
- Apple Store 示例：`选购`（大号 8 项）+ `快速链接`（小号 5 项）+ `专属商店选购`（小号 3 项）；不是每个导航项都有下拉。
- 打开动效：面板高度 `height 0.24s cubic-bezier(.4,0,.6,1)`；链接透明度淡入（可用 0.4–0.5s，短 stagger）；箭头 hover 滑入 4px；公开提取资料记录切换内容使用 ±8px 位移。
- 帘幕：全屏 fixed，`background:rgba(232,232,237,.4)`，`backdrop-filter:blur(20px)`；`opacity .32s cubic-bezier(.4,0,.6,1) .08s`，`visibility .32s steps(1,start) .08s`；帘幕在导航/面板之下，页面内容被模糊。
- 触发：导航项 hover（约 80ms 延迟）或点击目录按钮；离开导航/面板约 120ms 关闭；Esc、点击外部、点击帘幕关闭。
- 触发器：`<button aria-haspopup="true" aria-expanded="false" aria-controls="panel">`；箭头在 hover/open 时滑入；`aria-expanded` 同步。
- 面板打开时用 JS 测量 `scrollHeight`、设置 px 高度；关闭时回到 0，过渡结束后再 `hidden`。
- 所有一级/二级入口都必须有真实目标；第一组的大号链接可直接筛选或跳转，小号组提供快捷链接。
- 键盘：ArrowDown 打开并聚焦第一个大链接；Tab 走完整个面板；Esc 关闭并回到触发器。

### 移动：Apple Store 全屏下拉菜单
- 实测 375×812 点击菜单按钮后是**全屏**菜单（不是底部 Sheet），关闭按钮在右上角，页面滚动被锁定。
- 同一时间只展示一个主菜单/子菜单；一级项点击后进入自己的列表或展开二级项。
- 本插件示例可用全屏下拉 + 一级分类 accordion 展开二级子类；一级行 `aria-expanded` + `aria-controls`；二级容器默认 `max-height:0; opacity:0; inert`，展开后设置 `max-height:scrollHeight` 并移除 `inert`。
- 每个一级分类必须有去处（全部 + 至少一个子类）；点击二级后关闭菜单并筛选。
- 菜单关闭时把二级面板收起重置；关闭后解除滚动锁定并恢复焦点。

### 多级菜单 QA
- [ ] 桌面 flyout 是第一组大号链接 + 其余组小号链接，而不是自创两栏选择器？
- [ ] 面板全宽、顶部贴合导航、背景 `#fafafc`、无边框/无投影？
- [ ] 帘幕是否模糊整屏内容，且位于导航与面板之下？
- [ ] 高度 0.24s、帘幕 0.32s/80ms、链接淡入是否有节奏且不拖慢阅读？
- [ ] hover 打开、点击目录按钮、Esc、外部点击、帘幕点击是否都能开关？
- [ ] 大号链接/小号链接的真实筛选或跳转结果正确？
- [ ] 移动端是全屏下拉而非底部 Sheet，关闭按钮可达，滚动锁定/恢复正确？
- [ ] 移动端一级可展开、二级可筛选、关闭后状态重置？
- [ ] 触发器 `aria-expanded`、焦点与箭头状态同步？
- [ ] 没有死链、没有「看起来能点但没反应」的行？

## 3. Modal / Sheet 打开时页面不能位移

根因：打开 `<dialog>` 后给 `html/body` 加 `overflow:hidden`，桌面滚动条消失，内容宽度增加 15px，导致 sticky nav 和居中主内容整体右移。

修复：
```js
function lockPageScroll() {
  if (document.documentElement.classList.contains('modal-open')) return;
  const gap = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  document.documentElement.classList.add('modal-open');
}
function unlockPageScroll() {
  document.documentElement.classList.remove('modal-open');
  document.body.style.paddingRight = '';
}
```
- 打开购物袋/菜单/商品详情后，测量 `#siteNav` 与 `h1` 的 `left/width` 必须与打开前一致。
- 关闭后 `padding-right` 清空、页面可滚动、焦点返回触发按钮。
- 不要同时用 `scrollbar-gutter: stable` 和 JS padding 补偿，否则会双重偏移。
- 如果页面没有滚动条（短页面/移动端），gap 为 0，不添加 padding。

## 4. 交付前交互检查

- [ ] 每个可点击元素都有 hover、active、focus-visible 中至少两个视觉状态？
- [ ] 非交互卡片/图片没有 hover 缩放或 pointer 光标？
- [ ] 主/次/导航层级是否清晰，而不是满屏蓝色按钮或满屏灰字？
- [ ] 图标按钮有可访问名称？
- [ ] 多级菜单在桌面和 375px 移动端都能完成选择？
- [ ] 打开购物袋/菜单时导航和主内容无位移？
- [ ] 没有未接线按钮、死链或「点击无反馈」？
