# Apple 风格导航与菜单系统

页面只有「一个链接 + 一个购物袋」不叫完整导航。Apple 风格也不是把菜单做成 iOS 26 悬浮玻璃胶囊；iOS 18 使用**贴边 44pt 导航栏 + 49pt 底部 Tab bar + Sheet 菜单**，Apple.com 使用**全宽 Global Nav + 内联链接 + 飞出菜单 + 密集 Footer**。两者可组合，但必须覆盖完整购物路径。

## 1. 导航层级与最低菜单清单

### 桌面 / 浏览器
- **Global Nav**：品牌、4–8 个一级链接（新品、系列/分类、面料、理念、评价/服务），右侧购物袋。
- **分类入口**：至少覆盖商品主要类别（外套、针织、基础款）；点击可筛选并滚动到商品区。
- **多级菜单**：至少一个一级触发器打开 Apple Store 风格 globalnav flyout；全宽面板、第一组大号链接、其余组小号快捷链接；下方整屏模糊帘幕。不要自创两栏选择器。
- **Footer**：再次列出主要栏目 + 服务/法务/版权；不要只放 2–3 个链接。
- 可选：多个 flyout / mega menu；不必每个一级链接都有下拉，但一级导航不能空。

### 移动 / iOS 18
- **顶部导航栏**：44pt，中心品牌标题；左侧「菜单」按钮；右侧购物袋（带角标）。
- **底部 Tab bar**：49pt + 安全区，3–5 个顶层目的地；常用：首页、系列、面料/搭配、理念/发现、购物袋。iOS 18 是贴底全宽，不用浮动胶囊。
- **菜单**：Apple Store 移动端是右上角关闭的全屏下拉菜单，不是底部 Sheet；至少 8–10 个可点击目的地；一级分类可展开二级子类，点击二级后筛选并关闭；关闭后滚动锁定解除。
- **Footer**：在移动端仍然保留，底部额外留出 Tab bar 高度。

### 最低门槛（交付前）
- 桌面 Global Nav ≥ 4 个真实的一级入口（不含品牌/购物袋）。
- 移动 Tab bar 3–5 项；或菜单 Sheet + 顶部导航；两者至少实现其一并保证所有顶层内容可达。
- 菜单至少包含 3 个分组（商品/内容/服务）。
- 桌面至少有一个真实 Apple Store 风格 flyout（全宽、第一组大号链接 + 小号快捷链接组 + 帘幕）；移动菜单至少有可展开的二级分类。
- 所有入口都有真实目标；不要用「关于我们」「服务」等死链接充数。

## 2. iOS 18 vs iOS 26 提醒

| 元素 | iOS 18（本文件基线） | iOS 26 |
|---|---|---|
| 顶部导航 | 贴边全宽 44pt，半透明模糊，细线分隔 | 悬浮玻璃/工具栏 |
| 底部 Tab bar | 贴底全宽 49pt + 安全区 | 悬浮玻璃岛，可随滚动最小化 |
| 菜单 | 按钮 + Sheet / 分组列表 | 可更动态的玻璃菜单 |
| 搜索 | 导航栏尾部、列表头或独立按钮 | 可独立搜索 Tab/底部控件 |

用户说「iOS 18 风格」时，不要套 iOS 26 的浮动玻璃导航；也不要因为「简约」把菜单删到只有品牌和购物袋。

## 3. 菜单内容模型（服装/零售示例）

```
选购：新品 / 本季精选、外套、针织、基础款、全部商品
了解：面料与剪裁、品牌理念、顾客评价
服务：配送与退换、尺码指南、联系我们、购物袋
```

- 分类入口要能**筛选商品**，不仅跳到同一列表。
- 「配送与退换」「尺码指南」等必须指向真实内容/区块或打开真实 Sheet；没有的内容先做，不要放死链接。
- 购物袋入口在顶部和底部都可达：桌面右上角 + 移动 Tab bar；菜单 Sheet 也提供入口。

### 多级菜单展开选择（按 Apple Store 实测）

- 桌面：`商店` 触发器（`aria-haspopup="true" aria-expanded aria-controls`）打开全宽 flyout；第一组是 24px/600 大号链接（本季精选/外套/针织/基础款/穿法），后面是 12px/600 小号快捷链接组；面板 `#fafafc`、无边框、无投影，高度 0.24s 过渡；下方全屏 `backdrop-filter:blur(20px)` 帘幕。
- 触发方式：hover（约 80ms 延迟）或点击目录按钮；离开导航/面板约 120ms 后关闭；Esc、外部点击、帘幕点击关闭。
- 移动：Apple Store 用全屏菜单（从顶部滑下），不是底部 Sheet；一级分类行用 `aria-expanded` / `aria-controls` 展开二级容器；二级容器默认 `max-height:0; opacity:0; inert`；展开后设置 `max-height:scrollHeight` 并移除 `inert`；点击二级子类后关闭并筛选。
- 任何一级分类都必须有去处，不能只有「外套」而没有子类或「全部外套」。
- 测量、动效和重做配方见 `apple-official-store-flyout.md`；具体交互、键盘与可发现性规则见 `interaction-affordance.md`。

## 4. 推荐结构

```html
<header class="ios-nav">
  <div class="nav-inner">
    <div class="nav-start">
      <button class="nav-menu-btn" id="menuOpen" aria-label="打开菜单">菜单</button>
      <a class="nav-brand" href="#top">品牌</a>
    </div>
    <nav class="nav-links" aria-label="主导航">
      <button id="seriesTrigger" aria-haspopup="true" aria-expanded="false" aria-controls="seriesPanel">商店 <svg>…</svg></button>
      <a href="#collection">新品</a>
      <a href="#story">面料</a>
      <a href="#lookbook">穿法</a>
      <a href="#philosophy">理念</a>
    </nav>
    <button class="nav-bag" id="navBag" aria-label="打开购物袋">…</button>
  </div>

  <div class="nav-flyout" id="seriesPanel" hidden>
    <div class="nav-flyout-content">
      <section class="nav-flyout-group nav-flyout-group-elevated">
        <h2 class="nav-flyout-heading">选购</h2>
        <ul class="nav-flyout-list">
          <li><button class="nav-flyout-link nav-flyout-link-elevated" data-flyout-filter="all">本季精选</button></li>
          <li><button class="nav-flyout-link nav-flyout-link-elevated" data-flyout-filter="outerwear">外套</button></li>
        </ul>
      </section>
      <section class="nav-flyout-group">
        <h2 class="nav-flyout-heading">快速链接</h2>
        <ul class="nav-flyout-list"><li><a class="nav-flyout-link" href="#story">面料与剪裁</a></li></ul>
      </section>
    </div>
  </div>
</header>
<div class="nav-curtain" id="navCurtain" aria-hidden="true"></div>
```

- 桌面 ≥ 900px 显示 `.nav-links` 和 flyout，隐藏菜单按钮；
- 移动/平板隐藏 `.nav-links`，显示菜单按钮；Apple Store 移动菜单为全屏下拉，不是底部 Sheet。
- 完整测量与 CSS 配方见 `apple-official-store-flyout.md`。

## 5. 移动全屏菜单

```html
<dialog class="sheet menu-sheet" id="menuDialog" aria-labelledby="menuTitle">
  <button class="sheet-close" data-close aria-label="关闭菜单">×</button>
  <div class="sheet-inner">
    <div class="menu-head"><h2 id="menuTitle">菜单</h2></div>
    <section class="menu-group">
      <h3>选购</h3>
      <div class="menu-list">
        <button class="menu-row" data-menu-filter="outerwear">外套 <span>2</span></button>
      </div>
    </section>
    <section class="menu-group">
      <h3>了解</h3>
      <div class="menu-list">
        <a class="menu-row" href="#story">面料与剪裁</a>
      </div>
    </section>
  </div>
</dialog>
```

要求：
- 行高 ≥ 44pt；整行可点；行末有 chevron 或数量；
- 关闭按钮 44×44；支持 Esc / 点击遮罩关闭；
- 分类行点击后关闭菜单并应用筛选、滚动到商品区；
- 行使用 `--i` 做 30–40ms stagger 入场；减少动态时全部瞬时显示；
- 菜单内容超过视口时 Sheet 内滚动，不把页面背景滚动带跑（`showModal()` + 对 `html` 加锁）。

## 6. Tab bar（iOS 18）

```html
<nav class="tabbar" aria-label="底部导航">
  <a class="tab" href="#top" data-tab="home">首页</a>
  <a class="tab" href="#collection" data-tab="collection">系列</a>
  <a class="tab" href="#story" data-tab="story">面料</a>
  <a class="tab" href="#philosophy" data-tab="philosophy">理念</a>
  <button class="tab" id="tabBag" data-tab="bag">购物袋 <span class="tab-badge">0</span></button>
</nav>
```

- 最多 5 项；每项图标 + 单词标签；选中项用强调色；
- 固定在底部，`padding-bottom: env(safe-area-inset-bottom)`；页面底部留出 49pt + 安全区；
- 滚动时可用轻量 scroll-spy 更新 active；打开购物袋 Sheet 时袋 Tab 临时 active；
- 关闭菜单后焦点回到触发按钮；关闭 Sheet 后没有残留 `overflow:hidden`。

## 7. Footer 与桌面内联导航

- Footer 至少重复主要栏目（商品、内容、服务）；不要只用版权行。
- 桌面内联导航应保留在顶部或主导航区，不要把所有入口都藏进汉堡菜单。
- 一级链接即使有二级菜单也要能点击到真实页面/区块。
- 菜单/链接的 `aria-current`、`aria-expanded`（如有展开）要正确。

## 8. 菜单交互动效

- 顶部导航滚动 > 8px：背景加深/出现细线；不要改变高度。
- 菜单 Sheet：背景淡入、面板上滑、行 stagger；关闭时反向或不拖泥带水。
- 分类筛选：菜单关闭 → 商品区滚动 → 卡片 stagger 进入。
- 购物袋角标：0→1 时 pop；数量增加时有轻量 bump。
- 禁止：每个菜单项 hover 发光、弹跳过度的 3D、无法中断的长时间过场。

## 9. Sheet 与购物袋 QA（必须实测）

菜单、商品、购物袋的 `<dialog>` 是最容易出「看起来没问题、实际坏掉」的地方：

- **移动端宽度**：桌面写成 `dialog.sheet.bag-sheet { width: 460px }` 会因 specificity 高于移动端 `dialog.sheet { width: 100% }`，导致 bag/menu Sheet 在 375px 下左对齐、右侧留白。必须在 `@media (max-width: 600px)` 用同等或更高 specificity 覆盖为 `width:100%; max-width:100%`。
- **贴底与安全区**：`inset: auto 0 0 0; margin: 0; border-radius: 16px 16px 0 0;`，内容加 `env(safe-area-inset-bottom)`。
- **空/满购物袋**：空状态、合计/结算按钮隐藏逻辑；加入商品后行内容、数量、移除、合计、角标全部同步。
- **入口一致**：商品详情、顶部购物袋、Tab bar 购物袋、菜单 Sheet 购物袋四个入口都能打开且内容一致。
- **关闭与焦点**：关闭按钮、遮罩、Esc 都可关闭；关闭后 `html/body` 不再锁滚动，焦点回到触发按钮。
- **不堆叠 modal**：菜单里点购物袋先关闭菜单再打开购物袋；结算提示先关购物袋再显示 alert。
- **内容可滚动**：Sheet 内超出一屏时可滚动；不遮挡顶部关闭按钮或底部按钮；键盘/焦点可见。
- **数据真实**：菜单里的分类数量、购物袋数量、合计金额不要写死，全部由同一 state 计算。
- **打开弹层不能位移**：加 `overflow:hidden` 前计算 `window.innerWidth - document.documentElement.clientWidth`，给 `body` 加 `padding-right` 补偿滚动条；打开前后测量 `#siteNav` 与主内容的 `left/width` 必须一致。不要同时用 `scrollbar-gutter: stable` 和 JS padding，避免双重偏移。

## 10. 检查表

- [ ] 桌面一级入口 ≥ 4 个，移动 Tab bar 3–5 项或明确菜单 Sheet？
- [ ] 移动菜单包含 3 个分组、8+ 个真实目的地？
- [ ] 商品分类可从导航/菜单直接筛选？
- [ ] 购物袋在导航、Tab bar、菜单都可到达？
- [ ] Footer 有真实栏目链接？
- [ ] 所有菜单项有目标，无死链接？
- [ ] 键盘可 Tab / Enter，Esc 可关闭，焦点返回？
- [ ] 375px 下菜单 Sheet 可滚动且不被 Tab bar 遮挡？
- [ ] iOS 18 贴边导航/Tab bar，没有误用 iOS 26 悬浮玻璃？
