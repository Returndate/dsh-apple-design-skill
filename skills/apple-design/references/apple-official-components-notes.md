# Apple 官方组件与无障碍资料：Web 可用要点

整理日期：2026-12-16。来源均为 Apple Developer / Human Interface Guidelines 官方页面，优先读取其 `.md` 版本。以下为与网页、电商和 Apple 风格界面直接相关的可执行要点。

## 1. Buttons（按钮）

来源：https://developer.apple.com/design/human-interface-guidelines/buttons

可用规则：
- 按钮 = Style + Content + Role；用户应能一眼看出它是按钮。
- **命中区域至少 44×44 pt**（visionOS 60×60）；必要时增加周围留白。
- **自定义按钮必须提供 press state**，否则用户会觉得没有响应。
- 一个视图里突出样式的主按钮控制在 **1–2 个**；按钮太多会增加认知负担。
- 用**样式**而不是大小区分主次：同一组选项用相同尺寸，优先项用更突出的样式。
- 按钮标签要清楚说明动作；短文本通常比模糊图标更清楚；可用动词开头。
- 角色：Normal / Primary / Cancel / Destructive。
- **不要把 Primary 角色给破坏性操作**；破坏性操作使用系统红色并需要确认。
- 长操作在按钮内显示 activity indicator，可把标签改为 "Checking out…"。
- 主按钮在临时视图中可响应 Return 键确认。

Web 映射：
- 至少 44px 命中区；hover/active/focus-visible 明确；主 CTA 不超过 1–2 个。
- 危险操作用红色 + 二次确认；加载中显示 spinner/禁用并更新标签。
- 不要用不同尺寸暗示优先级；用填充/文字/描边样式区分。

## 2. Menus / Pull-down / Pop-up

来源：
- https://developer.apple.com/design/human-interface-guidelines/menus
- https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons
- https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons

### Pull-down buttons
- 用于**与按钮动作直接相关的命令或项目**。
- 不要把视图所有主操作藏进一个下拉按钮；主操作要直接可见。
- 至少约 **3 个菜单项**才值得做成下拉；过长会拖慢查找。
- 不必要的菜单标题可以省略；标签和菜单项本身应提供上下文。
- 破坏性操作使用红字并要求确认。
- 图标只在能澄清含义时使用，且同一组内视觉处理一致。

### Pop-up buttons
- 用于**互斥选项/状态的扁平列表**。
- 提供有用的默认选择；让用户不用打开菜单也能预测选项含义（通过标签或上下文）。
- 需要动作列表、多选或子菜单时，用 pull-down 而不是 pop-up。
- 可提供 Custom 选项，避免把偶尔使用的控件都塞进主界面。

### Menus
- 重要/常用项放前面；逻辑相关项分组，用分隔线或间距区分。
- 同一组图标的视觉处理一致：全有或全无。
- 只有在能清晰表达时使用图标；不要用不相干的符号。
- 不可用项要显示为禁用，并保留菜单可打开以查看命令。
- 动作需要额外信息或后续选择时，标签末尾加省略号 `…`。
- **子菜单保持单层**；超过约 5 个子项时考虑拆成新菜单。
- 用子菜单/chevron 表示层级，不要只靠缩进。
- Toggled item 可用变化标签或 checkmark 表示当前状态；多个相关状态可用一个 "Plain" 类命令一次性清除。

Web 映射：
- 导航 flyout 的组标题、组间距、主次链接层级要与用途一致；不要把全部操作塞进菜单。
- 需要命令的菜单用动词；互斥筛选（如分类）用 segmented / pop-up 模式，动作菜单用 pull-down 模式。
- 禁用项保留但不可点；破坏性操作红色 + 确认；子菜单不超过一层。

## 3. Sheets（弹层 / 模态）

来源：https://developer.apple.com/design/human-interface-guidelines/sheets

可用规则：
- Sheet 用于与当前上下文紧密相关的**范围明确的任务**；复杂/ prolonged flow 考虑全屏。
- **主界面一次只显示一个 sheet**；在 sheet 内触发另一个 sheet 时，先关闭第一个，再显示第二个。
- 常见按钮：Cancel/Close（不保存关闭）、Done（完成/保存关闭）、Back（返回上一步，不是关闭）。
- 不要同时出现 Cancel、Done、Back 三个按钮；Provide an alternative to Done（例如 Cancel 或 Back）。
- iOS/iPadOS 单视图 sheet：Cancel 放左上（leading），Done 放右上（trailing）。
- iPhone 可重设尺寸 sheet：支持 medium/large detent；grabber 提示可拖拽，VoiceOver 也能操作；支持下滑关闭。
- 下滑关闭时若有未保存更改，先确认。
- iPad 优先 page/form sheet；macOS sheet 是窗口上的卡片，父窗口变暗但可与其他窗口交互。
- watchOS sheet 是全屏覆盖，保持简短。

Web 映射：
- 一次只开一个 dialog；打开新 dialog 前关闭旧 dialog；结算提示先关购物袋。
- 关闭按钮/取消是明确替代；Esc 和点击遮罩可关闭；有未保存内容时确认。
- 移动端 Sheet 支持安全区、可滚动、关闭后焦点返回、解除滚动锁；不要堆叠 modal。
- 拖拽/下滑可作为增强，但必须提供按钮替代。

## 4. Disclosure controls（展开/收起）

来源：https://developer.apple.com/design/human-interface-guidelines/disclosure-controls

可用规则：
- 用 disclosure control 隐藏次要细节，只展示当前相关的信息；重要控制放顶层。
- Disclosure triangle：隐藏时指向内（collapsed），展开时向下；点击切换。
- Disclosure button：隐藏时向下，展开时向上；放在被控制内容附近。
- 给 disclosure 控制提供描述性标签（如 Advanced Options），让用户知道展开什么。
- HIG 建议单个视图内不要放多个 disclosure button；FAQ 等列表场景中，每个问题应是独立的 disclosure row，不要把多个 disclosure 套在同一行/同一上下文内。

Web 映射：
- FAQ、菜单二级、筛选器可使用一个独立 disclosure row 一项；`aria-expanded`、`aria-controls` 同步；展开状态图标方向一致。
- 不要把关键主操作藏进默认折叠区域。

## 5. Segmented controls（分段控件）

来源：https://developer.apple.com/design/human-interface-guidelines/segmented-controls

可用规则：
- 用于**紧密相关的选择**，显示单选或多选状态；同一控件内类型保持一致（不要混动作与选择）。
- 移动端约不超过 **5 段**；宽界面约 **5–7 段**。
- 段宽尽量一致；内容长度/图标尺寸接近。
- 文本或图标选一种，不要在同一控件混用；标签用名词/名词短语。
- 状态明显，当前选择一目了然；iOS 可用于切换紧密相关的子视图，完全不同的区域用 tab bar。

Web 映射：
- 商品分类筛选用 4–5 个 segmented 项；不要堆到 8 个；移动端可横向滚动或改成菜单。
- 选中态明显（背景/阴影），不要同时用多个选中态除非是多选。
- 标签保持名词；不要混入按钮动作。

## 6. Tab bars（标签栏）

来源：https://developer.apple.com/design/human-interface-guidelines/tab-bars

可用规则：
- Tab bar 是**顶层导航**，不是当前视图的动作区。
- 在用户进入不同区域时保持可见；除模态覆盖。
- 用合适的 tab 数量；更少通常更容易导航；避免 overflow / More tab 隐藏内容。
- 不要因为内容暂时不可用就禁用/隐藏 tab；解释不可用原因。
- 每个 tab 有图标 + 短标签；iOS 用 SF Symbols；竖屏图标在上、标签在下。
- Badge 只用于关键信息；不要滥用。
- iOS tab bar 浮在内容上（Liquid Glass）；可随滚动最小化；iPad 可侧边化。
- 可定制 tab 时默认列表 5 个或更少。

Web 映射：
- 移动端 tab bar 只放顶层目的地，不放“结算/删除”等动作。
- 3–5 项，图标 + 文字；badge 只用于购物袋等关键计数。
- 不要隐藏当前区域；内容空时显示空状态。

## 7. Accessibility（无障碍）

来源：https://developer.apple.com/design/human-interface-guidelines/accessibility

可用规则：
- 支持放大文本：iOS/iPadOS 默认 17pt，最小 11pt；理想支持 200% 放大。
- 文本对比度（WCAG AA 参考）：≤17pt 4.5:1；18pt 3:1；粗体 3:1。明暗模式都检查。
- 不要只靠颜色传达信息；配合形状、图标、文字。
- 控件命中区：iOS/iPadOS 默认 44×44 pt，最小 28×28 pt；macOS 默认 28×28，最小 20×20；控件之间约 12pt（有边框）/24pt（无边框）留白。
- 常用交互用简单手势；手势必须有屏幕替代（如滑动删除也提供按钮）。
- 完整键盘可达；Focus 清晰；不覆盖系统快捷键。
- 避免自动消失的限时界面；给明确关闭动作。
- 慎用快速/闪烁动画；Reduce Motion 下减少自动/重复动画，包括缩放、周边运动、模糊进出；收紧弹簧、减弱 z 轴深度变化、可用淡入替代位移。
- 支持 VoiceOver：语义标签、可访问名称、状态描述。

Web 映射：
- HTML 语义、`aria-label`、`aria-expanded`、`aria-controls`、focus-visible、键盘操作；44px 命中区。
- `prefers-reduced-motion` 禁用缩放/视差/模糊/弹簧回弹，保留即时状态；`prefers-contrast` 可选增强。
- 不要自动关闭 toast 作为唯一反馈；保留文字/状态。

## 8. Apple Design Resources（官方资源索引）

来源：https://developer.apple.com/design/resources/

- iOS/iPadOS/macOS UI Kits：Figma / Sketch（页面当前列出 iOS 27、iPadOS 27、macOS 27 等版本）。
- App Icon Template：Figma / Sketch / Photoshop / Illustrator。
- Icon Composer：创建 Liquid Glass 分层图标，支持 iPhone/iPad/Mac/Apple Watch。
- SF Symbols、Fonts、Product Bezels、Design Templates。
- 这些资源用于**参考官方视觉与尺寸**；不要在网页中直接嵌入 SF Pro 字体文件或 Apple 专有图标资产。

## 9. 对插件的落地建议

- 按钮：44px 命中、1–2 个主按钮、破坏性非 primary、press state 必需、hover 提亮/放大。
- 弹层：同一时间一个 dialog；关闭先于打开；Cancel/关闭替代；焦点返回；滚动锁补偿。
- 菜单：按用途选 pull-down（动作）或 pop-up（互斥选择）；重要项靠前、逻辑分组、子菜单单层。
- 折叠：描述性标签、方向一致、状态同步；别把主操作藏起来。
- 筛选：分段控件 4–5 项为宜；标签用名词；选中态清晰。
- 移动导航：tab bar 3–5 个顶层目的地，不放动作。
- 无障碍：44px、对比度、键盘、焦点、语义标签、Reduce Motion、无仅靠颜色的反馈。
