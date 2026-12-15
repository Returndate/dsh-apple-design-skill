# Apple 字体排印与字间距（Tracking）参考

来源：Apple Human Interface Guidelines · Typography（2026-12-16 抓取官方页面与 JSON）。
适用范围：iOS、iPadOS、visionOS（SF Pro）；macOS / tvOS 的 SF Pro 使用同一组 1/1000 em 值，点值略有四舍五入差异。

> 运行时由系统字体按字号自动调整 tracking。下表用于设计稿、网页还原或第三方字体模拟；原生 App 不要手动覆盖系统字体 tracking，除非有明确设计理由。

## 1. 默认字号与可读性下限

| 平台 | 默认 | 最小 |
|---|---|---|
| iOS / iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

优先使用 Regular / Medium / Semibold / Bold；避免 Ultralight、Thin、Light，尤其是小字号。层次优先靠字号、字重、颜色，不要靠把字拉开来制造层级。

## 2. iOS / iPadOS 默认 Dynamic Type 文本样式（Large）

| 样式 | 字重 | 字号/行高（pt） | 强调字重 |
|---|---|---|---|
| Large Title | Regular | 34 / 41 | Bold |
| Title 1 | Regular | 28 / 34 | Bold |
| Title 2 | Regular | 22 / 28 | Bold |
| Title 3 | Regular | 20 / 25 | Semibold |
| Headline | Semibold | 17 / 22 | — |
| Body | Regular | 17 / 22 | Semibold |
| Callout | Regular | 16 / 21 | Semibold |
| Subheadline | Regular | 15 / 20 | Semibold |
| Footnote | Regular | 13 / 18 | Semibold |
| Caption 1 | Regular | 12 / 16 | Semibold |
| Caption 2 | Regular | 11 / 13 | Semibold |

macOS 默认文本样式（无 Dynamic Type）：Large Title 26/32、Title 1 22/26、Title 2 17/22、Title 3 15/20、Headline 13/16、Body 13/16、Callout 12/15、Subheadline 11/14、Footnote 10/13、Caption 10/13。

## 3. SF Pro 字间距表（iOS / iPadOS / visionOS）

左侧为字号（pt），中列为 1/1000 em，右列为实际点值（pt）：

| 字号 | Tracking (1/1000 em) | Tracking (pt) | 字号 | Tracking (1/1000 em) | Tracking (pt) |
|---:|---:|---:|---:|---:|---:|
| 6 | +41 | +0.24 | 36 | +10 | +0.37 |
| 7 | +34 | +0.23 | 37 | +10 | +0.36 |
| 8 | +26 | +0.21 | 38 | +10 | +0.37 |
| 9 | +19 | +0.17 | 39 | +10 | +0.38 |
| 10 | +12 | +0.12 | 40 | +10 | +0.37 |
| 11 | +6 | +0.06 | 41 | +9 | +0.36 |
| 12 | 0 | 0.0 | 42 | +9 | +0.37 |
| 13 | -6 | -0.08 | 43 | +9 | +0.38 |
| 14 | -11 | -0.15 | 44 | +8 | +0.37 |
| 15 | -16 | -0.23 | 45 | +8 | +0.35 |
| 16 | -20 | -0.31 | 46 | +8 | +0.36 |
| 17 | -26 | -0.43 | 47 | +8 | +0.37 |
| 18 | -25 | -0.44 | 48 | +8 | +0.35 |
| 19 | -24 | -0.45 | 49 | +7 | +0.33 |
| 20 | -23 | -0.45 | 50 | +7 | +0.34 |
| 21 | -18 | -0.36 | 51 | +7 | +0.35 |
| 22 | -12 | -0.26 | 52 | +6 | +0.33 |
| 23 | -4 | -0.10 | 53 | +6 | +0.31 |
| 24 | +3 | +0.07 | 54 | +6 | +0.32 |
| 25 | +6 | +0.15 | 56 | +6 | +0.30 |
| 26 | +8 | +0.22 | 58 | +5 | +0.28 |
| 27 | +11 | +0.29 | 60 | +4 | +0.26 |
| 28 | +14 | +0.38 | 62 | +4 | +0.24 |
| 29 | +14 | +0.40 | 64 | +4 | +0.22 |
| 30 | +14 | +0.40 | 66 | +3 | +0.19 |
| 31 | +13 | +0.39 | 68 | +2 | +0.17 |
| 32 | +13 | +0.41 | 70 | +2 | +0.14 |
| 33 | +12 | +0.40 | 72 | +2 | +0.14 |
| 34 | +12 | +0.40 | 76 | +1 | +0.07 |
| 35 | +11 | +0.38 | 80–96 | 0 | 0.0 |

## 4. 换算成 CSS

`tracking_pt = size_pt × (tracking_1_1000em / 1000)`。

CSS 的 `letter-spacing` 以 em 计：

| 字号 | Apple tracking | CSS |
|---:|---:|---:|
| 17 pt | -26/1000 em | `letter-spacing: -0.026em` |
| 22 pt | -12/1000 em | `letter-spacing: -0.012em` |
| 34 pt | +12/1000 em | `letter-spacing: 0.012em` |
| 72 pt | +2/1000 em | `letter-spacing: 0.002em` |
| 80 pt+ | 0 | `letter-spacing: 0` |

示例：大标题 34pt 可用 `letter-spacing: 0.012em`，正文 17pt 用 `-0.026em`。不要给中文汉字套 SF Pro tracking；中文标点的字宽、避头尾与西文规则不同，中文正文通常保持 `letter-spacing: 0`。

## 5. 其他系统字体

- **SF Pro Rounded**：有单独 tracking 表；例如 17pt 为 +22/1000 em、20pt 为 +18/1000 em。适合圆润控件与柔和界面，不等于 SF Pro 正文字体。
- **New York**：衬线字体；有单独 tracking 表；例如 17pt 为 -4/1000 em、20pt 为 -10/1000 em。适合编辑/阅读型标题，不要默认用于 SaaS 后台。
- **SF Compact / SF Compact Rounded**：watchOS 使用；有独立表，不要复用 SF Pro 的值。
- 完整表以 [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography) 的 Tracking values 为准。

## 6. 字体与授权

- SF Pro / SF Compact / New York 由 Apple 平台系统提供，**不要嵌入或随交付物分发字体文件**。
- 原型在 Apple 设备上：使用 `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif`。
- 面向非 Apple 设备的生产网页：改用 Inter 等可分发字体，可启用 `font-feature-settings: "cv05", "cv11"` 模拟 SF 的某些字形特征；不要声称是 SF Pro。
- 中文 Web 字体栈优先 `PingFang SC`, `Hiragino Sans GB`, `Noto Sans SC`, `Microsoft YaHei`；正文 ≥16px，行高 1.7–1.9。

## 7. 检查清单

- [ ] 是不是用了正确的字体家族（SF Pro / Rounded / New York / SF Compact）？
- [ ] 设计稿 tracking 是否按字号查表，而不是整套页面一个固定值？
- [ ] 运行中的原生 App 是否把 tracking 交还给系统字体？
- [ ] 中文大段文本是否没有套用西文 tracking？
- [ ] 字体授权是否只允许系统渲染，没有打包 SF 字体文件？
