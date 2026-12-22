# 资料来源与版本说明

整理日期：2026-12-16。Apple HIG 会随系统版本更新；数字与条款以抓取日期的官方页面为准。本插件中的旧版 iOS（pre-iOS 26）说明为工程/设计整理，不是 Apple 的官方归档文本。

## 官方页面

- Typography — Human Interface Guidelines  
  https://developer.apple.com/design/human-interface-guidelines/typography  
  （官方 Markdown：https://developer.apple.com/design/human-interface-guidelines/typography.md）
- Motion — Human Interface Guidelines（2025-09-09 加入 Liquid Glass 指引）  
  https://developer.apple.com/design/human-interface-guidelines/motion
- Color — Human Interface Guidelines（含 Liquid Glass color；2025-12-16 更新）  
  https://developer.apple.com/design/human-interface-guidelines/color
- Materials — Human Interface Guidelines  
  https://developer.apple.com/design/human-interface-guidelines/materials
- Apple.com（公开产品页/首页；本插件中的 Apple.com 设计分析来自对公开页面的观察，不是 Apple 官方公开规范）  
  https://www.apple.com/
- Tab bars — Human Interface Guidelines  
  https://developer.apple.com/design/human-interface-guidelines/tab-bars
- Toolbars — Human Interface Guidelines  
  https://developer.apple.com/design/human-interface-guidelines/toolbars
- Sheets — Human Interface Guidelines  
  https://developer.apple.com/design/human-interface-guidelines/sheets
- Buttons — Human Interface Guidelines  
  https://developer.apple.com/design/human-interface-guidelines/buttons
- Color / Dark Mode / Accessibility / Layout / SF Symbols  
  https://developer.apple.com/design/human-interface-guidelines/
- Adopting Liquid Glass  
  https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass

## 官方视频 / 开发者文档

- Meet Liquid Glass（WWDC25 Session 219）  
  https://developer.apple.com/videos/play/wwdc2025/219/
- Get to know the new design system（WWDC25 Session 356）  
  https://developer.apple.com/videos/play/wwdc2025/356/
- Build a UIKit app with the new design（WWDC25 Session 284）  
  https://developer.apple.com/videos/play/wwdc2025/284/
- Build a SwiftUI app with the new design（WWDC25 Session 323）  
  https://developer.apple.com/videos/play/wwdc2025/323/
- Designing Fluid Interfaces（WWDC18 Session 803）  
  https://developer.apple.com/videos/play/wwdc2018/803/
- Enhance your UI animations and transitions（WWDC24 Session 10145）  
  https://developer.apple.com/videos/play/wwdc2024/10145/
- SwiftUI Animation.spring(response:dampingFraction:blendDuration:)，默认 response 0.55、dampingFraction 0.825  
  https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)
- Apple Fonts  
  https://developer.apple.com/fonts/
- Apple Design Resources（Dynamic Type 表、设备边框、图标模板）  
  https://developer.apple.com/design/resources/

## 本插件内部整理

- `apple-official-motion-notes.md`：官方动效资料摘录与 Web 迁移（HIG Motion / WWDC18 803 / WWDC24 10145 / WWDC23 10158 / SwiftUI spring）
- `apple-official-store-flyout.md`：Apple Store globalnav flyout 的实际测量（1440×900 / 375×812）、帘幕、高度/链接动效和移动端全屏菜单观察
- `apple-official-components-notes.md`：官方 HIG 组件与无障碍资料（Buttons / Menus / Pull-down / Pop-up / Sheets / Disclosure / Segmented / Tab bars / Accessibility / Apple Design Resources）的 Web 可用要点
- `apple-official-whats-new-2026.md`：Apple Design What’s New（2026-06 至 2026-11）与对应 HIG 更新：Liquid Glass 变体、iPhone Duo、macOS 触控、Widgets/Live Activities、Branding/App icons、2026 Design Resources
- `apple-official-writing-settings-notes.md`：HIG Writing / Settings 的文案与设置结构规则：短标签、只描述开启状态、错误/空状态、分组与 AI 味反模式
- `apple-official-wwdc2026-ui-notes.md`：WWDC26 第三方应用 UI 与系统交互要点（Session 278/269/251/272/277/223）
- `apple-official-wwdc-archive-ui-notes.md`：往届 WWDC 2018–2025 的 UI/系统交互要点（UIKit、SwiftUI、导航、菜单、Widgets、App Intents、指针输入）
- `apple-official-typography-notes.md`：官方字体/排版资料（HIG Typography / Apple Fonts / SF Pro 光学尺寸）与中文 Web 排版规则、AI 模板排版反模式
- `web-motion-cookbook.md`：可执行动效配方（首屏 stagger、media reveal、spring 平滑滚动与指针响应、zoom 连续性、Sheet 过渡、购物袋 QA）
- `navigation-menus.md`：导航/菜单/Sheet/购物袋 QA 清单
- `interaction-affordance.md`：可点击/不可点击规则、按钮层级、Apple.com 风格多级 flyout 与移动 nested accordion、弹层滚动条位移修复

## 使用边界

- 本插件不包含 Apple 的字体文件、HIG 图片或专有素材。
- Apple HIG 文本与 Apple 商标版权属于 Apple Inc.；本插件是独立参考，不代表 Apple 认可。
- 旧版 iOS 动效与组件约定来自公开 HIG 演进、系统控件行为和通用工程经验；若与目标 iOS 版本的实际行为不同，以目标系统为准。
- 字体 tracking 表用于设计稿/网页模拟；原生 App 应让系统字体按字号自动计算 tracking，除非明确需要模拟。
