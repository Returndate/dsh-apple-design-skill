# WWDC26：界面设计与第三方应用系统交互要点

整理日期：2026-12-22。来源：WWDC26 官方 Session 页面与 HIG。聚焦第三方应用可用的 UI 设计、系统级交互与适配，不要求复刻 Liquid Glass。

## 1. Modernize your UIKit app（Session 278）

来源：https://developer.apple.com/videos/play/wwdc2026/278/

### 全尺寸可调整（App adaptivity）

- iPhone 应用现在需要在**任意 scene 尺寸**下工作：iPhone Mirroring 的 Mac 窗口可自由缩放；iPhone-only 应用在 iPad 上也可像普通 iPad 应用一样缩放。
- 不要依赖固定屏幕尺寸、固定方向或 `UIScreen.main.bounds`；运行时读取当前 scene/window 的尺寸与 trait。
- 采用 scene-based lifecycle，处理 trait change；布局应能动态重排，不把界面写死为某一方向。
- 在 iPhone Mirroring、iPad 分屏/外接屏、横竖屏和不同尺寸下测试。

### Tab bars 与 sidebars

- iPhone 上**底部 tab bar 在所有尺寸下默认显示**。
- 新增：任意 tab 可设为 **prominent**，在滚动时 tab bar 折叠期间仍保持可见。
- 滚动时底部 tab bar 可折叠/最小化，需要在滚动停止或反转时恢复。
- iOS 27 起 iPhone 应用可**主动选择侧边栏**：设置 `tabBarController.sidebar.preferredPlacement = .sidebar`；系统根据可用空间决定何时显示，应用可用 `tabBarController.sidebar.isAvailable` 检查。
- 选择 sidebar 表示后，界面中**不再提供 sidebar/tab bar 切换**；这是一次性的应用级选择。
- iPad 上支持 tab groups、sidebar 与 tab bar 的统一导航模型；侧边栏更适合层级深、内容多的应用。
- 不要自绘一套底部导航来模拟系统 tab bar；使用系统容器以获得滚动折叠、sidebar 转换和无障碍行为。

### Navigation bars

- iOS 27 导航栏可随滚动**交互式滑走**，给内容更多空间；默认使用系统行为，也可按 navigation item 覆盖。
- 导航栏隐藏/出现要跟随滚动方向与手势，不要做突然跳变的显隐。
- 工具栏应保留关键动作；空间不足时可按优先级收起次要项，而不是把全部按钮压小。

### Menus

- 新增菜单 API 可控制菜单图像可见性等；继续按 HIG Menus：重要项靠前、逻辑分组、动作型/选择型分开、子菜单单层。
- 菜单和 toolbar 的行为尽量复用系统组件；自定义时保持相同的锚点、关闭与焦点行为。

## 2. What’s new in SwiftUI（Session 269）

来源：https://developer.apple.com/videos/play/wwdc2026/269/

- Toolbar 支持**visibility priority** 与**自动最小化**：窗口变窄或滚动时，次要工具栏项优先收起，关键动作保留。
- **Swipe actions 可加到任意 view**（不仅是 List row）；适合行内快捷操作，但要保留完整按钮/菜单入口。
- Document-based app：新的 Document protocol、直接磁盘访问、snapshot-based diffing；用于高性能够文档应用，不影响普通页面布局。
- AsyncImage 缓存改进、Observable 类型延迟初始化等性能/数据流改进。
- 系统外观更新（包括 Liquid Glass 的细化）由系统组件自动获得；**第三方应用不需要手动绘制整套材质**。本插件不要求复刻 Liquid Glass。
- 新交互要保证键盘、指针、触控与辅助功能路径一致；系统组件已处理输入差异，自定义控件需要自行补齐。

## 3. Communicate your brand identity on iOS（Session 251）

来源：https://developer.apple.com/videos/play/wwdc2026/251/

- 把界面分成两层：**UI 层**负责导航与动作（tab bar、toolbar 等），**内容层**承载应用独有的内容与品牌表达。
- UI 层优先使用系统标准组件和熟悉模式；不要把导航自创成一套新的交互语言。
- 品牌表达优先放到内容层：图片、插画、数据可视化、排版与配色；内容层是品牌身份最自然的舞台。
- 自定义组件要保留熟悉的尺寸、位置、锚点和行为；例如自定义 toolbar 可以有品牌细节，但按钮大小、布局节奏、popover 行为应保持 iOS 习惯。
- 品牌**跨平台不应机械复制同一套界面**；根据平台上下文调整布局与交互，保留品牌气质而非像素照搬。
- 品牌色克制使用：主要留给主操作与状态，而不是所有控件；正文和小字保持系统字体以保证可读性与 Dynamic Type。
- 图标优先简单、可识别、与系统符号风格一致；不要用 UI 截图、复杂文字或与产品无关的装饰作为核心图标。

## 4. Use SwiftUI with AppKit and UIKit（Session 272）

来源：https://developer.apple.com/videos/play/wwdc2026/272/

- 既有 AppKit/UIKit 应用可渐进引入 SwiftUI：用 Observation 框架管理数据，SwiftUI 视图与现有视图层级共存，手势识别器可桥接到 SwiftUI。
- 数据模型用 Observation 统一可减少手动刷新；跨框架共享状态时保持单一数据源。
- 不需要一次性重写整个应用；按视图/场景逐步迁移，保持现有导航与窗口架构。
- 第三方软件集成系统能力时优先使用系统框架（App Intents、WidgetKit、Live Activities 等），不要自行复制系统交互。

## 5. WidgetKit 与 Live Activities（Session 277 / 223）

来源：
- https://developer.apple.com/videos/play/wwdc2026/277/
- https://developer.apple.com/videos/play/wwdc2026/223/

- Widgets：展示最重要的信息，尺寸/上下文变化时重排；用 App Intents 支持少量直接操作；可配置内容、动态样式；避免把完整 app 界面塞进 widget。
- Live Activities：用于有明确开始和结束的持续活动；支持 compact/minimal/expanded/Lock Screen 等呈现；限宽布局需缩写或图形化；更新动画不超过 2 秒；任务结束立即结束活动。
- 两者都应 deep link 到正确内容；用户从系统层进入时仍应保持在应用中的位置与上下文。
- 通知、实时活动、焦点模式等系统级交互应遵守用户设置；不要用频繁更新绕过系统通知/勿扰策略。

## 6. 对第三方软件的直接规则

1. **可调整是默认要求**：任何窗口/分屏/镜像/横竖屏尺寸都应能重排；不绑定设备方向。
2. **优先系统导航容器**：tab bar、sidebar、navigation bar、toolbar、menus 用系统 API；自定义只做品牌细节。
3. **保留关键动作**：滚动折叠/自动最小化时，关键 tab、主要动作、退出路径仍可见或可快速恢复。
4. **品牌进内容层**：导航层保持熟悉，内容层承载插画、图像、数据与品牌色。
5. **手势有替代**：swipe actions、滑动返回、拖拽等要配菜单/按钮路径；键盘、指针、触控都能完成任务。
6. **状态与来源一致**：系统层入口（widget、Live Activity、通知、App Intent）要落到正确的 app 页面与数据状态。
7. **不要复刻系统材质**：使用系统控件时外观由系统提供；本插件面向网页/第三方 UI 时采用标准表面和 HIG 模式，不尝试手工实现 Liquid Glass。
