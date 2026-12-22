# dsh-apple-design-skill

把 Apple 当前设计语言（Human Interface Guidelines + Liquid Glass）作为技能装进 DeepSeek Harness：适用于软件界面（iOS / iPadOS / macOS 风格）和网页设计（apple.com 风格落地页、产品页、滚动叙事）。

上游来源：https://github.com/SudewaJay/apple-design-skill

## 触发方式

当需求出现以下词或特征时，技能会被使用：

- Apple 风格 / Apple-like / HIG / iOS 风格 / macOS 风格
- Liquid Glass / iOS 26 风格 / Cupertino
- 高级极简落地页、iPhone/Mac 发布页风格
- 磨砂玻璃、悬浮标签栏、胶囊按钮、超大居中标题、滚动驱动产品动画
- 审查现有设计的 Apple 平台适配度

## 设置

安装并启用后，打开 **Settings → Apple 设计**：

- **默认风格**：自动 / Apple.com / iOS 18 / iOS 26
- **输出语言**：自动 / 简体中文 / English
- **动效强度**：完整 / 精简 / 最少
- **严格交付门槛**：开启后强制执行全部动效、导航、排版、交互可发现性、组件与无障碍门槛
- **优先参考官方资料**：开启后优先查阅随插件打包的 Apple 官方资料摘要

修改会保存到当前 DSH profile 的插件配置，并由 Host 立即重新生成技能内容；不需要手动重载插件。对应配置字段为 `mode`、`language`、`motion`、`strict`、`officialNotes`。

## 内容

- `SKILL.md`：设计哲学、Liquid Glass 分层模型、字体许可策略、交付质量门槛
- `references/hig-foundations.md`：颜色、字体、布局、材质、图标、动效、无障碍
- `references/hig-components.md`：标签栏、工具栏、侧栏、按钮、列表、弹层、控件
- `references/hig-patterns.md`：流程、加载/错误/空状态、设置、搜索、UX 写作
- `references/marketing-pages.md`：apple.com 风格页面结构与视觉手法
- `references/code-implementation.md`：CSS token、玻璃配方、按钮、列表、动效代码
- `references/figma-workflow.md`：Figma 变量、文字样式、Auto Layout
- `references/typography-tracking.md`：SF Pro 字号对应的字间距表（iOS/iPadOS/visionOS）、Dynamic Type 默认样式、CSS 换算
- `references/motion-spec.md`：pre-iOS 26 与 iOS 26 的动效规范、弹簧参数、SF Symbols 动画、Reduce Motion
- `references/ios-design-evolution.md`：iOS 1–18 的 UI/动效演进与旧版导航栏、Tab bar、Sheet、搜索等约定
- `references/sources.md`：Apple 官方来源、WWDC 视频和抓取日期
- `references/color-system.md`：HIG 配色原则、语义颜色、系统颜色值、Liquid Glass 配色、浅色/深色/增强对比度与网页 token 映射
- `references/apple-com-design.md`：Apple.com 营销/产品页的页面骨架、配色、字体、间距、Bento、导航、CTA、动效和反模式
- `references/web-motion-cookbook.md`：可执行的网页动效手册：首屏 stagger、媒体揭示、IntersectionObserver reveal、滚动视差、导航/Sheet 过渡、徽标/Toast 反馈、降级与性能检查
- `references/navigation-menus.md`：Apple 风格导航系统：桌面 Global Nav、移动 Tab bar、菜单 Sheet、Footer、商品分类筛选与完整菜单清单
- `references/apple-official-motion-notes.md`：Apple 官方动效资料（HIG Motion、WWDC18 803、WWDC24 10145、WWDC23 10158、SwiftUI spring 文档）可用要点与 Web 迁移
- `references/apple-official-whats-new-2026.md`：2026 下半年 Apple HIG 更新要点：Liquid Glass regular/clear、iPhone Duo、macOS 触控、Widgets / Live Activities、Branding / App icons 与 2026 Design Resources
- `references/apple-official-typography-notes.md`：Apple 官方字体/排版资料（HIG Typography、Apple Fonts、SF Pro 光学尺寸）与中文 Web 排版规则、AI 模板排版反模式
- `references/interaction-affordance.md`：可点击/不可点击规则、按钮层级、Apple Store 风格多级 flyout 与移动 nested accordion、弹层滚动条位移修复
- `references/apple-official-writing-settings-notes.md`：Apple HIG Writing / Settings 文案规则：短标签、只描述开启状态、错误与空状态、设置分组与 AI 味反模式
- `references/apple-official-wwdc2026-ui-notes.md`：WWDC26 第三方应用 UI 与系统交互要点：全尺寸适配、tab/sidebar/nav bar、菜单、toolbar 可见性、品牌层、widgets / Live Activities
- `references/apple-official-wwdc-archive-ui-notes.md`：往届 WWDC 2018–2025 的 UI 与系统交互要点：UIKit/SwiftUI 导航、sheet、菜单、列表配置、App Intents、Widgets、指针输入与弹簧
- `references/apple-official-store-flyout.md`：Apple Store 官网 globalnav flyout 的实际测量、帘幕模糊、高度/链接动效与移动端全屏菜单观察记录
- `references/apple-official-components-notes.md`：HIG Buttons / Menus / Pull-down / Pop-up / Sheets / Disclosure / Segmented / Tab bars / Accessibility 与 Apple Design Resources 的 Web 可用要点

## 版本

当前插件版本 0.11.1。整合了 Apple HIG（2026-12-20 抓取）、HIG 配色/排版/组件/无障碍、2026 下半年更新（iOS 27 / macOS 27、iPhone Duo、触控 Mac、Widgets / Live Activities、Branding / App icons）、Apple.com 页面设计规范、弹簧/连续性网页动效手册、官方动效/排版/组件资料、Apple Store globalnav flyout 实测、多级导航菜单、交互可发现性、Sheet/购物袋 QA、iOS 26 Liquid Glass、pre-iOS 26（iOS 18 及更早）旧版约定、SF Pro tracking 表、Apple Design Resources 和可视化设置页。

页面交付门槛：不能只有配色正确但动效贫乏、菜单只有购物袋；必须提供动效故事板、首屏/滚动/交互/弹层/状态反馈，以及完整的桌面+移动导航与真实分类入口。

## 与其他设计插件的关系

- `deepseek-frontend-design`：使用它的设计计划流程、中文排版和自检；Apple 风格任务中，Apple 专用的居中 hero、SF/系统字体、玻璃导航、大字号等规则优先于其通用反模板清单。
- `ui-ux-pro-max`：把它的工具结果作为补充研究，不用通用调色板覆盖 Apple 的语义色 / 中性色 + 单强调色体系。
- 用户明确要求非 Apple 风格时，本技能让位于其他风格。

## 安装

本目录是本地安装副本，已注册为 DSH 插件；目录位置需保持稳定。

GitHub 仓库：

- 仓库：https://github.com/Returndate/dsh-apple-design-skill
- 下载 ZIP：https://github.com/Returndate/dsh-apple-design-skill/archive/refs/heads/main.zip
- DSH 安装：打开 **Plugins → Add plugin**，粘贴仓库地址 `https://github.com/Returndate/dsh-apple-design-skill`，或解压 ZIP 后选择本地目录。

安装并启用后，在 **Settings → Apple 设计** 配置默认风格、语言、动效强度、严格门槛与官方资料偏好。

## 许可

MIT。原技能由 Sudewa / Uniix Studio 编写；Apple HIG 文本与 Apple 商标归 Apple Inc. 所有。本技能是非官方参考资料，不代表 Apple 认可。
