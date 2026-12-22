# 往届 WWDC：UI 设计与第三方应用系统交互要点

整理日期：2026-12-22。只收录与 **界面设计、导航/控件、窗口适配、系统级交互、Widgets/Live Activities、App Intents** 直接相关的内容；Liquid Glass 相关只作为背景，不作为复刻目标。

## WWDC25（2025）

| Session | 主题 | 可用要点 |
|---|---|---|
| [243 — What's new in UIKit](https://developer.apple.com/videos/play/wwdc2025/243/) | UIKit 年度更新 | 新设计系统让标准控件自动更新；导航 transition、菜单栏配置、动态菜单、标准 Close/New from Clipboard；文件 URL 可直接交给系统打开；UIKit/SwiftUI 动画与手势互操作 |
| [256 — What's new in SwiftUI](https://developer.apple.com/videos/play/wwdc2025/256/) | SwiftUI 年度更新 | iPad/Mac 可调整窗口与菜单栏；widgets；窗口缩放更流畅；场景与系统体验扩展 |
| [282 — Make your UIKit app more flexible](https://developer.apple.com/videos/play/wwdc2025/282/) | 灵活导航容器 | `UITabBarController` 承载互斥内容并保留各 pane 状态；tab group + navigation controller 的栈管理；适合需要多栏/分组导航的应用 |
| [284 — Build a UIKit app with the new design](https://developer.apple.com/videos/play/wwdc2025/284/) | 新设计落地 | tab/split view、bars、presentations、search、controls；iPhone tab bar 滚动时可最小化；`UITab`/`UITabGroup` 可在 tab bar 与 sidebar 之间适配；search 可作为 tab role；系统控件自动获得新外观 |
| [323 — Build a SwiftUI app with the new design](https://developer.apple.com/videos/play/wwdc2025/323/) | SwiftUI 新设计 | toolbar 项自动分组；搜索、tab role、sidebar、sheet 与控件适配；优先使用系统组件，让系统负责材质与状态 |
| [356 — Get to know the new design system](https://developer.apple.com/videos/play/wwdc2025/356/) | 设计系统总览 | 布局、排版、颜色、材质、控件与动效的系统性变化；先理解标准组件，再做品牌化定制 |

**对第三方应用的可执行规则：**
- tab bar/tab group/sidebar/search 角色优先使用系统容器；`UITabGroup` 处理 tab 分组。
- 搜索可作为顶层 tab role；侧边栏适合层级深、内容广的应用。
- 菜单栏、菜单动作使用系统配置与动态菜单，避免自绘一套桌面菜单。
- 标准控件自动获得系统外观；自定义控件需要自己补齐状态、无障碍与输入方式。

## WWDC24（2024）

| Session | 主题 | 可用要点 |
|---|---|---|
| [10118 — What's new in UIKit](https://developer.apple.com/videos/play/wwdc2024/10118/) | tab/document 启动体验、转场、输入 | 新的 tab/document launch experience、转场、文本输入；UIKit/SwiftUI 动画与手势互操作；UICollectionView 与 list environment trait 随上下文更新外观；UICommand/UIKeyCommand/UIAction 让系统调用应用命令 |
| [10144 — What's new in SwiftUI](https://developer.apple.com/videos/play/wwdc2024/10144/) | sheet、窗口、文本与系统体验 | sheet presentation sizing 统一（form/page/custom）；Entry macro；文本渲染/交互扩展；macOS/visionOS 窗口与输入；Live Activity on watchOS |
| [10145 — Enhance your UI animations and transitions](https://developer.apple.com/videos/play/wwdc2024/10145/) | zoom transition、spring 连续性 | 共享元素 zoom transition；交互式 spring 跟踪手势；手势结束时最终 spring 保留速度；可中断/连续性 |
| [10176 — Design App Intents for system experiences](https://developer.apple.com/videos/play/wwdc2024/10176/) | App Intents | App Intents 连接 controls、Spotlight、Siri 等系统体验；用参数让 intent 灵活；从系统入口 deep link 回 app 的正确上下文 |

**规则：**
- 列表/单元格外观随 trait 变化，不要硬编码状态颜色。
- 命令通过 UICommand/UIAction 暴露给系统，支持菜单栏、键盘快捷键和系统调用。
- 手势驱动的动画保留速度；表单/页面 sheet 使用系统 sizing 语义。
- 系统入口（App Intents）要落到正确的内容与上下文。

## WWDC23（2023）

| Session | 主题 | 可用要点 |
|---|---|---|
| [10055 — What's new in UIKit](https://developer.apple.com/videos/play/wwdc2023/10055/) | 生命周期与状态 | `viewIsAppearing`：适合每次视图出现时更新；内容不可用配置；预览与 API 细化 |
| [10148 — What's new in SwiftUI](https://developer.apple.com/videos/play/wwdc2023/10148/) | 列表、表格、性能 | 列表/表格外观与性能改进；大数据的懒加载/更新优化 |
| [10158 — Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/) | 弹簧参数 | spring presets（smooth/snappy/bouncy）、response/dampingFraction；低回弹是 UI 默认，不是所有元素都 bouncy |

**规则：**
- 每次视图出现时刷新可见状态（`viewIsAppearing`），不要只在初始化时做。
- 大型列表关注懒加载与 diff/更新成本，不给每个 row 加重动画。
- 弹簧用于交互反馈与手势；内容进出场优先平缓 ease。

## WWDC22（2022）

| Session | 主题 | 可用要点 |
|---|---|---|
| [10068 — What's new in UIKit](https://developer.apple.com/videos/play/wwdc2022/10068/) | 生产力与 UIKit/SwiftUI 互操作 | 分栏/工具栏 productivity 更新；toolbar 自定义入口；CollectionView/TableView 合并尺寸失效；UIKit 与 SwiftUI 混用 |
| [10052 — What's new in SwiftUI](https://developer.apple.com/videos/play/wwdc2022/10052/) | Swift Charts、PhotosPicker 等 | Swift Charts 自动合理坐标轴/颜色；PhotosPicker 复用系统选择界面；新 API 默认行为与可访问性 |
| [10054 — The SwiftUI cookbook for navigation](https://developer.apple.com/videos/play/wwdc2022/10054/) | 导航结构 | `NavigationStack`（单栈）与 `NavigationSplitView`（多栏）；程序化导航与 deep linking；按层级组合导航 |
| [10050 — Complications and widgets: Reloaded](https://developer.apple.com/videos/play/wwdc2022/10050/) | WidgetKit | iOS 16 / watchOS 9 的 widgets 与 complications 共享 WidgetKit；同一套代码适配平台、系统字体、Lock Screen tint |

**规则：**
- 多栏/主从结构用 NavigationSplitView；深层推入用 NavigationStack；支持程序化导航与 deep link。
- 系统选择器（PhotosPicker）复用系统 UI，不自建照片网格。
- Widgets 用 WidgetKit 处理不同平台呈现与 tint；不要手工复制系统字体/颜色。

## WWDC21（2021）

| Session | 主题 | 可用要点 |
|---|---|---|
| [10059 — What's new in UIKit](https://developer.apple.com/videos/play/wwdc2021/10059/) | Sheet、文本与多窗口 | 可调整/自定义 sheet 尺寸；颜色选择器连续回调；TextKit 2；scroll edge appearance；`UIWindowScene.ActivationConfiguration` 打开新窗口/场景 |
| [10018 — What's new in SwiftUI](https://developer.apple.com/videos/play/wwdc2021/10018/) | Canvas、符号与可访问性 | tab bar 选中态优先使用 filled SF Symbols；Canvas 视图可接入手势/无障碍/环境；Dynamic Type 更新 |

**规则：**
- Sheet 应支持不同尺寸/形态，尺寸变化保持内容可操作。
- 打开新窗口用 scene activation；不要用旧式窗口层级假设替代多窗口。
- SF Symbols 选中态使用系统建议的 filled 变体；Canvas 也需无障碍标签与手势路径。

## WWDC20（2020）

| Session | 主题 | 可用要点 |
|---|---|---|
| [10052 — Build with iOS pickers, menus and actions](https://developer.apple.com/videos/play/wwdc2020/10052/) | 菜单、选择器、动作 | 菜单全面用于 UI；`UIAction` 统一事件；date picker 的 inline/compact 样式；segmented control、UIPageControl、picker 外观更新；菜单项状态（on/off） |
| [10027 — Modern cell configuration](https://developer.apple.com/videos/play/wwdc2020/10027/) | 列表/单元格 | 用 content/background configuration 定义状态外观；数据、布局、显示分离；iOS 14 collection view 能力 |
| [10094 — Handle trackpad and mouse input](https://developer.apple.com/videos/play/wwdc2020/10094/) | 指针与手势 | 鼠标/触控板指针移动、滚动、手势、修饰键；指针锁定与事件接受/拒绝；高级指针交互 |
| [10097 — Advances in UICollectionView](https://developer.apple.com/videos/play/wwdc2020/10097/) | CollectionView | 数据/布局分离；组合布局与列表能力 |

**规则：**
- 菜单用 `UIAction`/菜单配置，支持状态 checkmark/on-off；不要用自绘下拉模拟系统菜单。
- 列表 cell 用 configuration 表达状态，避免手工维护多套视图。
- 指针/触控板输入要支持 hover、滚轮、手势与修饰键；不要假设只有触屏。

## WWDC19 与更早

- [WWDC19 204 — Introducing SwiftUI](https://developer.apple.com/videos/play/wwdc2019/204/)：声明式 UI、状态驱动视图、预览与跨 Apple 平台的基础模型。
- [WWDC18 803 — Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/)：直接操控、可重定向弹簧、速度交接、阻尼比/响应时间（详见 `apple-official-motion-notes.md`）。
- `WWDC17 802` 及更早的设计 session 可作为历史背景；除非项目需要旧系统兼容，不作为当前默认规范。

## 跨年份的共同标准（可直接用于第三方软件）

1. **系统容器优先**：`UITabBarController` / `UISplitViewController` / `NavigationStack` / `NavigationSplitView` / `UICollectionView` / 系统菜单与 sheet；自定义只做品牌细节。
2. **状态驱动视图**：用 content/background configuration、Observable/Observation、环境 trait；避免手工克隆多套控件。
3. **自适应窗口**：处理 iPhone Mirroring、iPad 分屏、macOS 可调整窗口与横竖屏；不绑定固定 bounds/方向。
4. **系统级入口**：App Intents、Widgets/Live Activities、菜单栏、快捷键、deep link 要回到正确上下文。
5. **输入等价**：触控、指针、键盘、手势、语音都应有可用路径；hover/滑动操作配菜单或按钮替代。
6. **系统外观自动适配**：使用系统控件时让系统处理材质、tint 和暗色；自定义时提供状态、对比度与 Reduce Motion/Transparency 回退。
7. **动效服从交互**：spring 用于可中断反馈，内容进出用 ease；保留速度、支持重定向，减少无意义循环。
8. **品牌在内容层**：UI 层保持熟悉的导航模式；品牌通过内容、排版、配色、图像表达。
