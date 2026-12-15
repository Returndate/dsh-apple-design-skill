# Apple 官方动效资料：可用要点摘录

抓取/整理：2026-12-16。以下为 Apple 官方页面、WWDC 演讲稿/章节和文档中可迁移到 Web 设计的具体要点，不是全文转载。原文链接见每节。

## 1. HIG Motion：动效的底线

来源：https://developer.apple.com/design/human-interface-guidelines/motion
（官方 Markdown：https://developer.apple.com/design/human-interface-guidelines/motion.md）

可用规则：
- **Add motion purposefully**：动效要支持体验，不能盖过体验；不为动而动。
- **Make motion optional**：不能只靠动效传达重要信息；配合触觉/声音/文字；支持 Reduce Motion。
- **Strive for realistic feedback motion that follows people's gestures and expectations**：比如从顶部滑入的视图应向下滑走，而不是从侧边消失。
- **Aim for brevity and precision in feedback animations**：反馈动画要短、准确，不过度延迟可操作性。
- **Let people cancel motion**：重要运动可取消/跳过；减少动态时替换为更简单的运动。
- 系统组件自带动效，已处理触摸/指针差异；不要重复给标准交互加动画。

## 2. WWDC18「Designing Fluid Interfaces」：弹簧与连续交互

来源：https://developer.apple.com/videos/play/wwdc2018/803/
（演讲中文字幕引用，官方视频页）

可用要点：
- 流体的关键不只是 60fps，而是界面让人觉得是**心智/手的延伸**：直接操控、连续反馈、与实际手势一致。
- 设计师用两个参数理解弹簧：**damping ratio（阻尼比）** 和 **frequency response / response（响应时间）**；比 mass/stiffness/damping 三参数更容易在设计上沟通。
- 弹簧是**一直在运动、随时可以被重定向**的；这使动画可中断、可反向、可连续交互。
- 手势结束时应当把**速度/动量**交给下一段动画，而不是丢掉速度重新开始。
- 不要只做一次性固定时长动画来驱动交互；连续手势需要可重定向的弹性行为。

Web 迁移：
- 用 JS 弹簧积分/lerp 平滑滚动视差、指针倾斜，而不是直接 1:1 跟随。
- 交互控件停顿、拖拽、sheet 拖拽等应能中途改变目标。
- 不要把滚动/手势动画做成不可中断的一次性 `400ms` 曲线。

## 3. WWDC24「Enhance your UI animations and transitions」：Zoom 连续性与交互式手势

来源：https://developer.apple.com/videos/play/wwdc2024/10145/

可用要点：
- iOS 18 新增 **zoom transition**：被点击的 cell ** morph 到进入的视图**；不只是视觉，还可以**持续交互**——从过渡开始或中途抓住拖动。
- Zoom 过渡让相同的 UI 元素在页面切换中保留下来，增加**连续性（continuity）**；通过 source view + namespace 建立关联。
- 手势驱动动画：在手势变化中用 `interactiveSpring` 跟踪；手势结束时用普通 `spring`，并**保留手势速度**让动画继续。
- 章节 11:20「Gesture-driven animations」与 SwiftUI animation 部分是这一原则的核心。

Web 迁移：
- 商品卡 → 商品详情弹层：从点击的卡片中心/尺寸 zoom 出来（FLIP / WAAPI / View Transitions API），不要每次都独立从屏幕中心弹出。
- 拖拽/滚动类交互用交互式 spring；松手时保留速度，不强制重新开始。
- 菜单 Sheet、商品 Sheet 的进入方向与关闭方向一致。

## 4. WWDC23「Animate with springs」

来源：https://developer.apple.com/videos/play/wwdc2023/10158/

可用要点：
- SwiftUI 提供可中断、可重定向的 spring；`spring(duration:bounce:)` 让 designers 用「时长 + 弹跳」描述物理感；`interactiveSpring` 用于手势跟踪。
- 默认/推荐弹簧不是「越弹越好」；大多数 UI 用低 bounce / 接近临界阻尼的弹簧。
- 弹簧适合交互反馈，不适合当作所有内容出现动画的万能公式。

Web 迁移：
- 按钮/卡片/徽标用低回弹弹簧（约 0.8–1.0 damping）；不要全站弹跳。
- 背景/大内容出现用平缓 enter ease，避免每个元素统一回弹。

## 5. SwiftUI 弹簧文档（默认值参考）

来源：https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)

可用要点：
- `spring(response:dampingFraction:blendDuration:)` 的常见默认值：**response 0.55、dampingFraction 0.825**；response 越小越快，dampingFraction 越小弹跳越明显。
- 这是设计起点，不是 Web 唯一参数；根据元素大小/移动距离调。

## 6. iOS 18 / WWDC24 其它可用资料

- 「Unifying your app's animations」  
  https://developer.apple.com/documentation/SwiftUI/Unifying-your-app-s-animations
- HIG Motion 的变更记录显示 2025-09-09 加入 Liquid Glass 指引；iOS 26 的系统控件会按触摸/指针方式调整反馈力度。
- HIG SF Symbols：符号动画应有明确含义，同一时间不要多个符号同时做无意义循环。  
  https://developer.apple.com/design/human-interface-guidelines/sf-symbols

## 7. iOS 26 Liquid Glass 官方资料（用于区分版本）

- Adopting Liquid Glass  
  https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- WWDC25 Session 219「Meet Liquid Glass」  
  https://developer.apple.com/videos/play/wwdc2025/219/
- WWDC25 Session 356「Get to know the new design system」  
  https://developer.apple.com/videos/play/wwdc2025/356/
- WWDC25 Session 323「Build a SwiftUI app with the new design」  
  https://developer.apple.com/videos/play/wwdc2025/323/
- WWDC25 Session 284「Build a UIKit app with the new design」  
  https://developer.apple.com/videos/play/wwdc2025/284/

可用于规则：
- Liquid Glass 是**功能层**的材质，不是内容卡片；内容层仍用不透明背景或标准材质。
- 导航/控件浮在内容上方；Tab bar 可随滚动最小化（`tabBarMinimizeBehavior(.onScrollDown)`），scroll edge effect 让内容从下方透出。
- 交互方式（触摸 vs 指针/触控板）会改变系统控件反馈力度；自定义动画不要覆盖。
- iOS 18 风格不使用这些 iOS 26 的浮动玻璃岛；按目标版本选择规范。

## 8. 从官方资料得出的硬规则（本插件采用）

1. **拒绝静态页面**：至少首屏 stagger、滚动联动/reveal、组件反馈、Sheet/菜单过渡、状态反馈。
2. **拒绝僵硬动画**：不要全页统一 fade-up / 固定线性时长；用 spring 平滑、pointer 直接操控、zoom 连续性、速度交接。
3. **拒绝 HUD 装饰**：不加顶部滚动进度条、伪造仪表盘、读数 HUD 等非 Apple 元素。
4. **连续性优先**：被点击的卡片 → 详情；菜单 → 目标区块；Sheet 进入/退出方向一致。
5. **可中断/可取消**：手势驱动和弹层动画允许中途改变目标或取消。
6. **Reduce Motion 是硬要求**：关闭缩放/视差/模糊/循环，保留即时状态变化；动画延迟也必须归零。
7. **Sheet 与购物袋必须按移动端真实宽度测试**：桌面宽度规则不能覆盖移动端；空/满袋、数量、移除、合计、关闭、焦点返回全部验收。
