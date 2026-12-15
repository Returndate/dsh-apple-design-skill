# iOS UI 设计演进与 pre-iOS 26 规范

这是一份编辑性整理：说明 iOS 从拟物化到扁平化、再到 iOS 26 Liquid Glass 的设计语言变化，并列出旧版（iOS 18 及更早）实现时常见的界面约定。具体尺寸/API 以目标系统版本的 Apple HIG 与系统控件行为为准。

## 1. 时间线

| 版本 | 年份 | 设计语言 / 关键变化 |
|---|---:|---|
| iPhone OS 1 | 2007 | 拟物化：真实材质、光泽、阴影、拟真控件；Helvetica 字体；手势与触屏交互建立 |
| iOS 7 | 2013 | 大幅转向扁平化：细线条、减少纹理、以层次/模糊/透明度表达深度；色彩更鲜明 |
| iOS 9 | 2015 | San Francisco 成为系统字体；iPad 多任务；系统字体与易读性成为核心 |
| iOS 11 | 2017 | 大标题（Large Titles）；iPhone X 安全区与 Home Indicator；内容优先布局 |
| iOS 13 | 2019 | 深色模式；SF Symbols；卡片式 Sheet；上下文菜单；触觉反馈强化 |
| iOS 14 | 2020 | 主屏小组件；App Library；紧凑来电、Siri；画中画；触控目标的层级更明确 |
| iOS 15 | 2021 | Sheet 支持 medium / large detents；聚焦模式；SF Symbols 3；系统控件更加模块化 |
| iOS 16 | 2022 | 锁定屏幕自定义；灵动岛；实时活动；SF Symbols 4（可变颜色） |
| iOS 17 | 2023 | 交互小组件；待机显示；SF Symbols 5 动画（bounce / pulse / variable color / replace 等） |
| iOS 18 | 2024 | 图标着色与深色/色调外观；控制中心改版；继续沿用扁平化 + 材质层次 |
| iOS 26 | 2025 | Liquid Glass：功能层与内容层分离；悬浮玻璃导航/Tab bar/工具栏；scroll edge effect；fluid morph；版本号按年份改为 26 |

> iOS 26 之后的新版本不在本文件「pre-iOS 26」范围内；当前 HIG 页面以 iOS 26 及之后为准。此表用于理解旧版规范，不代表 Apple 对旧版的官方归档。

## 2. pre-iOS 26（iOS 18 及更早）的常见约定

### 导航与层级
- 导航栏贴屏幕顶部，标准高度 **44 pt**；大标题展开时上下总高通常约 96 pt；滚动后大标题折叠为内联标题。
- 返回按钮使用标准 chevron，通常不写「Back」；工具栏按钮用图标/文字，栏本身是容器，不在栏按钮上加边框。
- 底部 Tab bar 贴边、全宽，标准高度 **49 pt**，另外加底部安全区；使用图标 + 单词标签，选中项通常使用填充图标与系统强调色。
- 侧栏用于不超过两层的顶层导航；iPad 可在 Tab bar 与 Sidebar 间切换。
- 页面切换为 push / pop；从屏幕左边缘右滑返回是系统手势，必须保留屏幕内返回按钮作为替代。

### 内容与控件
- 分组列表：圆角分组容器、行高不低于 **44 pt**、0.5 pt 分隔线、左侧 29×29 pt 图标、右侧 chevron；导航行选中时保留高亮，选项行用对勾反馈。
- 开关：**51×31 pt**，开启为系统绿色（或强调色）；只在列表行内使用开关，其他场景可用带选中态的切换按钮。
- 分段控件：2–5 段，等宽，使用名词或图标，不要混用；用于切换紧密相关的子视图。
- 按钮：独立 CTA 用胶囊形，表单/全宽主按钮用约 14 pt 圆角的圆角矩形；一屏通常只放一个主要填充按钮；按压反馈为透明度/轻微缩放，不使用 Android 水波纹。
- 搜索：旧版通常放在导航栏尾部、列表顶部或侧栏顶部；iOS 26 才引入独立的悬浮搜索 Tab/底部搜索控件形态。
- Sheet：iOS 15 起支持 medium（约半屏）与 large 两种 detent；有 grabber（36×5 pt 胶囊）；下拉关闭，关闭方向与出现方向一致；复杂流程用全屏或独立窗口，不在 Sheet 里套 Sheet。
- Alert：只用于关键、可操作的情况；标题写「发生了什么、为什么」，按钮 1–3 个，使用动词；破坏性操作必须配 Cancel，且 Cancel 不是默认操作。
- 空状态：居中符号（48–64 pt，第三级颜色）→ 短标题 → 一行说明 → 一个按钮；不要把关键信息只放在空状态里。

### 视觉与材质
- 颜色：优先语义 token（label、secondaryLabel、separator、systemBackground、secondarySystemBackground 等）；深色模式从 iOS 13 开始，用背景层级区分深度，而不是把亮色简单反相。
- 字体：SF Pro / New York；iOS 默认正文 17 pt、macOS 13 pt；正文避免 Light / Thin；中文 Web 回退为 PingFang / Noto Sans / 微软雅黑。
- 材质：旧版栏和浮层使用系统模糊与 vibrancy（UIBlurEffect / UIVisualEffectView / NSVisualEffectView）；**18 及更早没有 Liquid Glass 这一动态材质体系**，不要在原版旧 UI 中大量手写「液态玻璃」外观。
- 动效：以系统导航/模态动画为主，自定义只做短促反馈；弹簧用于交互；不支持 Reduce Motion 的实现不合格。

## 3. iOS 26 的变化与兼容策略

- **Liquid Glass 是浮动功能层**：Tab bar / toolbar / sidebar / 浮动按钮使用动态玻璃材质并浮在内容之上；内容可滚动到其下方。
- 内容层继续使用不透明表面或标准材质；不要把内容卡片做成 Liquid Glass。
- 自 iOS 26 起，Tab bar 可最小化（`tabBarMinimizeBehavior(.onScrollDown)`）、可带独立搜索项；旧版不要假装拥有这些行为，除非自行实现并测试。
- **Scroll edge effect**（渐进模糊/淡出）用于悬浮栏与内容的交界，旧版的硬分隔线不再适用。
- 视觉上从「扁平化 + 材质层」转为「动态材质 + 层级流动」，但核心原则未变：内容优先、控件退后、语义颜色、可读性、可访问性。

## 4. 设计兼容检查

- [ ] 目标系统版本？若需要支持 iOS 18 及更早，导航栏/Tab bar/搜索/Sheet 是否采用旧版约定？
- [ ] 是否把 iOS 26 的玻璃岛、scroll edge effect、Tab 最小化误用到旧系统？
- [ ] 是否保留标准返回手势和屏幕内返回按钮？
- [ ] 是否避免在旧版大量自定义玻璃特效，优先系统材料？
- [ ] 是否在 iOS 26 上把玻璃限定在导航和控件，而不是内容卡片？
- [ ] 是否测试浅色/深色、Reduce Motion、Reduce Transparency、Increase Contrast？
- [ ] 是否检查了 44×44 pt 最小触控目标和文本 4.5:1 对比度？
