# Apple 设计官方更新（2026 下半年）可用要点

整理日期：2026-12-20。来源：[Apple Design What’s New](https://developer.apple.com/design/whats-new/) 及对应 HIG 页面。重点是与当前插件（iOS 27 / macOS 27、Liquid Glass、iPhone Duo、触控 Mac、实况活动、小组件）、以及网页/设计技能相关的可执行规则。

## 1. Liquid Glass 的新语境：regular / clear 与可调外观

来源：[Materials](https://developer.apple.com/design/human-interface-guidelines/materials)、[WWDC26 Keynote](https://developer.apple.com/videos/play/wwdc2026/101/)

- Liquid Glass 只属于功能层（controls/navigation），不要做内容层卡片。内容层用标准材料/不透明背景。
- 两种变体：
  - **regular**：模糊并调整背景亮度以维持可读性；大多数系统控件使用，适合文字较多的侧栏、弹窗、popover、告警。
  - **clear**：高透明，用于照片/视频等视觉丰富背景之上；亮背景上可加约 35% 不透明度的暗色遮罩保证对比。
- 系统设置允许用户选择 Liquid Glass 的清晰/着色偏好；实现自定义组件时应尊重 `prefers-reduced-transparency` / `prefers-contrast`，不要写死一种外观。
- 数量保持克制：系统的标准控件已自动采用该材质，自定义控件不要到处叠玻璃。

Web 映射：
- 导航/弹层可以用 `backdrop-filter` 作为功能性 chrome，但内容卡不要用玻璃。
- 提供 `prefers-reduced-transparency` 下的不透明回退与 `prefers-contrast` 增强。
- 透明层上的文字必须单独验证对比度；不要因为“玻璃好看”而牺牲可读性。

## 2. iPhone Duo（折叠双屏）新增 HIG

来源：[Designing for iPhone Duo](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo)（2026-09-09 新页面）

- 设备有外屏和内屏，中心铰链；折叠姿态包括半折、放在桌面、立在边缘等。
- **按 size class 布局**：外屏 compact width；内屏 regular width；不要为每个姿态写死布局。
- 使用 layout margins、safe area、size class 和系统组件；避免固定宽度和绑定具体屏幕。
- 保持跨屏功能与状态一致；内屏可多展示一层信息层级；折叠时只移动必要元素，避免大幅重排。
- **Reserved regions**：外屏前摄、内屏前摄（激活时出现）、折叠区域；自定义组件需避开这些区域，系统组件（alerts、context menus、sheets、split view）会自动适配。
- **Vertical controls**：外屏因宽而矮，toolbar、tab bar、导航控件移到侧边；内屏横屏也保持侧边；竖屏内屏可继续横向。两 App 分屏时各自控件靠各自外边缘。
- 控件排列顺序：主导航（Back/Close）在最前，随后是 Done 等主动作；高频工具项优先保留，必要时进入 overflow。
- 工具栏项同时给 symbol + title；空间不足时，导航型页面压缩 toolbar 保留 tab bar，任务型页面压缩 tab bar 保留 toolbar。
- Split view 在内屏扩展、外屏折叠为单栏；Arrangement view 支持 split（自动横/竖分栏）和 overlay。

Web 映射：
- 不要把“折叠设备”当桌面固定宽度；以容器宽度和 `@container` / size class 响应，支持窄而宽、宽而矮、横向与纵向布局。
- 页面应保留安全区；固定工具栏要考虑横向/竖向两种摆放；不要依赖单一方向。
- 小屏横向时，优先保留主内容高度，导航/动作可以改到侧边或折叠进 overflow。

## 3. macOS 27 触控输入

来源：[Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)（2026-10-28 更新）、[Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures)（2026-10-28 更新）、[Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices)（2026-10-28 更新）

- Mac 上触控是次要输入，键盘/指针仍是主输入；支持触控时不要改变界面元素尺寸与布局，保持尺寸和密度稳定。
- 扩大 **tap target**，不要放大控制本身；触控可能从视觉边界外一点开始。
- 触控应提供与指针等价的路径，不要只让触控独占功能；也不要让指针是唯一入口。
- 隐藏控件（如 hover 才出现的控件）在触控下要有显现方式：点击大致位置显现、保留当前选择；必要控件放入 context menu。
- 侧栏中通过点击 section header/row 显现隐藏控件；标签页中点击窗口任意位置显示选中 tab 的关闭按钮；触控离开后恢复。
- 指针效果：highlight（一个 Liquid Glass 容器内的一组控件）、lift（独立玻璃控件/图标/Control Center 按钮）、hover（大元素自定义缩放/着色/阴影）。不要做纯装饰的指针效果。
- 指针点击区域：有 bezel ~12pt padding，无 bezel ~24pt；自定义 bar buttons 的 hit region 应连续。
- 缩放只用于不会挤到邻居的元素；拥挤的表格行用 tint 而不是 scale/shadow。

Web 映射：
- `hover` 不能是唯一入口：所有 hover 控件还必须可点击/聚焦/键盘操作。
- 触控目标 ≥44px；隐藏工具栏/操作在触控设备上要有常显或点击显现方式。
- 不要用巨大的 pointer-only hover 动画；为触控提供静态可见状态。

## 4. Widgets：HomeView、限宽、放置与材质

来源：[Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets)（2026-10-13 更新）

- Apple HomeView 新增：Home Screen 与 Modular face 可显示小尺寸 widgets；Modular face 每个 household 最多四个 widget；HomeView widget 来自已安装/连接的 iPhone/iPad。
- HomeView 的 widget 采用小型系统 family、类似 iPhone 外观；Modular face 在低光时可有红色单色渲染。
- 更新内容使用**最多 2 秒**动画，且不要连续实时刷新；Live Activity 用于需要频繁状态更新的活动。
- 统一标准 margin：大部分 16pt；紧凑分组可用 11pt；内容圆角与 widget 圆角协调（容器相对圆角，不硬编码）。
- 文本最小 11pt；避免光栅化文字；优先系统字体、系统文字样式、SF Symbols。
- 交互应直接，不在 widget 里塞 app 布局；点击应 deep link 到正确位置。
- 多尺寸 widget 共享一个描述；不要为了填满大尺寸而简单拉伸小内容。
- 避免在 app 里镜像 widget 外观作为不可交互元素；会让用户误解。

Web 映射：
- 小尺寸卡片/侧栏模块的内容要按容器宽度重排，不把桌面布局压缩成难读的一列；使用容器查询与隐藏次要信息。
- 小部件式摘要卡不要伪装成可点击的 app 页面，除非有真实入口。

## 5. Live Activities：限宽、时间、布局与动效

来源：[Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities)（2026-10-13 更新）

- 仍用于**有明确开始/结束**的任务或事件，建议不超过 8 小时；不在其中放广告/推广。
- 新增 **limited width layouts**：Dynamic Island 横向等受限宽度时，compact/minimal 必须能在 28pt 直径圆内表达；用短缩写或图形；若 trailing 放不下可不放，系统会隐藏 trailing。
- 文本用 medium 或更重的字重，关键文本尽量大；小文本克制使用。
- 动态变化高度：内容少时收缩，更新时再扩展；不要保留空位。
- 动画最长 2 秒；系统/自定义动画仅用于强调更新。布局变化要平滑移动已有元素，不要全部退出再进入；避免元素重叠。
- 更新只在内容变化时发生；不要与同一更新的 push 通知叠加。
- 任务结束立即结束 Live Activity；可设自定义关闭延迟，一般 15–30 分钟足够；结束后最长保留 4 小时（Lock Screen/Mac menu bar/watchOS Smart Stack）。
- 重要更新才用 alert；避免频繁亮屏。
- 颜色：Dynamic Island 黑底，背景色只在 Lock Screen 可定制；考虑 Always-On 低亮度和对比度。
- 点击/按钮应 deep link；交互尽量只给一个元素，避免误触。

Web 映射（仅当网页模拟实时状态卡）：
- 360/375 等窄容器中，状态摘要要缩成短标签/图标，不强行保留完整标题。
- 实时进度条、计时器、库存状态每次变化不超过短的 0.3–2s 过渡；不要无限循环晃动。
- 更新时只在数据变化时触发，不使用自动循环动画。

## 6. Branding 与 App Icons

来源：[Branding](https://developer.apple.com/design/human-interface-guidelines/branding)（2026-09-09 更新）、[App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)（2026-10-28 更新）

- Branding：品牌色要克制，主要留给主操作和状态（如未读 badge、选中 tab），不要铺满所有控件；可以用内容层图像承载品牌色，让 Liquid Glass 控件透出。品牌元素永远让位于内容。
- 自定义字体只适合品牌强关联时，正文/小字仍用系统字体，并保证 legibility 与 Dynamic Type。
- App icon：iOS/iPadOS/macOS 为 1024×1024 方图，系统负责圆角；visionOS/watchOS 系统负责圆形；tvOS 800×480 矩形。优先分层图标（Icon Composer）。
- 前景层避免羽化边缘和细线；系统会加高光/折射/透明；不要自己做阴影/模糊/发光。
- 背景层强调前景；图标保持简单，少文字，不复制 UI 截图，不使用 Apple 硬件产品图。
- 提供 default/dark/clear/tinted 外观时保持核心特征一致；系统能自动生成缺失外观。
- 提供正确的未遮罩层、居中主内容、避免在角落放会被裁掉的关键细节。

Web 映射：
- 品牌色用于 primary CTA、选中/状态，而不是给所有按钮都染蓝；让内容图像承载品牌色。
- 小图标使用简单轮廓/分层形状，不要用文字/细线；小尺寸要检查识别度；不要把 Apple 商标或产品图做图标。

## 7. 官方设计资源

来源：[Apple Design Resources](https://developer.apple.com/design/resources/)

- iOS/iPadOS 27 与 macOS 27 UI Kits（Figma / Sketch）已提供；涵盖系统颜色、组件、app icon 更新。
- New product bezels（MacBook Pro with PROLED XDR Display、iPad mini、Apple Watch Ultra 4、iPhone Duo、iPhone 18 系列）。
- Live Activities UI Kits（Figma/Sketch）已更新到 iOS 27，并新增 macOS 组件/示例。
- Icon Composer 2 beta、SF Symbols 8 beta（2026-06）；Pass Designer。
- App icon 模板、系统字体、产品边框与各类模板资源。

注意：这些是 Apple 平台的官方设计资产。网页中使用系统字体栈即可，不嵌入 Apple 专有字体文件；不要把 Apple 硬件图、UI 截图直接用作项目图标或品牌素材。

## 8. 本插件新增交付规则

1. **版本语境写清**：做 iOS 27 / macOS 27 时说明使用的是当前 Liquid Glass 规则；做 iOS 18 时继续排除 iOS 26 浮动玻璃。
2. **Liquid Glass 只用于功能层**：提供 regular/clear 语义、reduced-transparency 和 contrast 回退；禁止在内容卡片上堆玻璃。
3. **折叠屏适配**：使用 size class/容器查询、安全区、reserved region（折叠/摄像头）和横向控件布局；不要绑定固定设备方向。
4. **触控 Mac**：hover 不能是唯一入口；触控目标 ≥44px；隐藏控件有 touch 显现方式；触控与指针都能完成同一任务。
5. **Widgets/Live Activities**：小尺寸/限宽时重排或隐藏次要信息，不能把完整桌面布局压进去；实时状态只在数据变化时更新。
6. **品牌克制**：品牌色留给主操作和状态；小图标优先简单分层，不放文字、截图或 Apple 产品图。
7. **资源引用**：优先使用 Apple Design Resources 的尺寸/模板作为参考，但不要把 Apple 专有资产嵌入网页发布物。
