# Apple 风格 Web 动效手册（官方原则 + 可执行版）

适用：Apple / Apple.com / iOS 风格网页。官方依据与摘录见 `apple-official-motion-notes.md`（WWDC18 803、WWDC24 10145、HIG Motion、SwiftUI spring 文档等）。核心：不是「加几个 hover」，也不是给每个区块统一 fade-up，而是让首屏、滚动、手势、导航和状态变化使用**连续、可打断、带物理感**的运动语言。视觉正确但页面僵硬，仍不合格。

## 1. 动效 token 与运动质量

| 类型 | 建议值 | 用途 |
|---|---|---|
| Apple ease | `cubic-bezier(.28,.11,.32,1)` | 默认进出、颜色/位移 |
| Enter ease | `cubic-bezier(.22,1,.36,1)` | 元素/面板进入，快起慢停 |
| Spring-ish | `cubic-bezier(.22,1.15,.36,1)` | 卡片、徽标、Sheet 的轻微回弹 |
| Exit ease | `cubic-bezier(.4,0,1,1)` | 退出、收起 |
| 微交互 | 150–250ms | 按钮按压、图标状态 |
| 标准 UI | 300–500ms | 卡片、下拉、Toast |
| 大媒体/首屏 | 600–900ms | Hero、产品图、章节媒体 |
| 弹簧（SwiftUI 参考） | response 0.30–0.50，dampingFraction 0.80–1.0 | 可交互/可打断的控件 |

规则：
- 交互元素用弹簧或弹簧近似曲线；内容出现用 enter ease；退出快于进入。避免线性/默认 `ease-in-out`。
- 只动画 `transform`、`opacity`、`clip-path`、`filter`（少量）；不要动画 `top/left/width/height` 造成布局抖动。
- 一个页面至少覆盖：首屏 stagger 入场、滚动联动/揭示、组件反馈、弹层/导航过渡、状态反馈（选中/购物袋/Toast）。
- 一页有 1–2 个大 moment，但其余地方仍需克制的连续运动；**不能整页静态，也不能所有区块同一种 fade-up**。
- 每个动画必须在 `prefers-reduced-motion: reduce` 下降级；减少动态时保留即时状态变化，不用缩放/视差/模糊动画。
- **不要加伪造的阅读进度条 / HUD / 顶部滚动进度线**。Apple 页面一般没有这种仪表盘元素；导航滚动状态用背景/细线变化即可。

## 2. 页面运动故事板

写代码前写 5–8 行：

```
首屏：标题逐项 stagger；媒体 clip-path + 轻微 scale 揭示
滚动：Hero 视差/指针倾斜用 spring 平滑；章节媒体 clip reveal；商品/评价分组 stagger
导航：滚动后背景加深/细线；移动端菜单 Sheet 上滑，行 stagger
手势/弹层：商品卡 → 详情用 zoom/共享元素连续过渡；Sheet 使用带轻微回弹的 slide
交互：按钮按压、卡片 hover 图片 zoom、加入购物袋徽标 pop、FAQ 手风琴
状态：筛选重排 stagger、Toast、数量变化
降级：reduce-motion 下无动画、无内容隐藏；无 JS 时内容可见
```

## 3. 首屏入场

```css
@keyframes rise-in {
  from { opacity: 0; transform: translateY(18px); filter: blur(4px); }
  to   { opacity: 1; transform: none; filter: blur(0); }
}
.hero-copy > * { animation: rise-in .8s cubic-bezier(.16,1,.3,1) both; }
.hero-copy > :nth-child(2) { animation-delay: .10s; }
.hero-copy > :nth-child(3) { animation-delay: .17s; }
.hero-copy > :nth-child(4) { animation-delay: .24s; }
.hero-copy > :nth-child(5) { animation-delay: .31s; }

.hero-media { animation: hero-media-in .9s cubic-bezier(.22,1,.36,1) both; }
@keyframes hero-media-in {
  from { opacity: 0; clip-path: inset(0 0 100% 0 round 24px); }
  to   { opacity: 1; clip-path: inset(0 round 24px); }
}
.hero-media img { animation: hero-image-in 1.1s cubic-bezier(.16,1,.3,1) both; }
@keyframes hero-image-in { from { transform: scale(1.08); } to { transform: scale(1); } }
```

- 首屏元素不要一起淡入；标题、副标题、按钮、说明依次进入。
- 媒体用 clip-path / 遮罩 / 轻微 scale 揭示，比单纯 opacity 更接近 Apple 产品页。
- 大媒体不要做花哨旋转/弹跳；settle 要快且可预测。

## 4. 滚动揭示（IO + rAF 兜底，必须可降级）

```css
html.motion-ready [data-reveal] { opacity: 0; transform: translateY(24px); }
html.motion-ready [data-reveal].is-visible {
  opacity: 1; transform: none;
  animation: reveal-in .7s cubic-bezier(.16,1,.3,1) backwards;
  animation-delay: var(--reveal-delay, 0ms);
}
@keyframes reveal-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

/* 媒体用 clip + scale，而不是和文字一样的 fade-up */
html.motion-ready [data-reveal="media"] { opacity: 1; transform: none; clip-path: inset(12% 10% 12% 10% round 24px); }
html.motion-ready [data-reveal="media"].is-visible {
  clip-path: inset(0 round 24px);
  animation: media-reveal .9s cubic-bezier(.22,1,.36,1) backwards;
  animation-delay: var(--reveal-delay, 0ms);
}
@keyframes media-reveal {
  from { opacity: .5; clip-path: inset(12% 10% 12% 10% round 24px); transform: scale(1.03); }
  to { opacity: 1; clip-path: inset(0 round 24px); transform: none; }
}

/* 卡片可以有很轻的 overshoot */
html.motion-ready .product-card[data-reveal].is-visible {
  animation-name: reveal-card;
  animation-duration: .62s;
  animation-timing-function: cubic-bezier(.22,1.2,.36,1);
}
@keyframes reveal-card { from { opacity: 0; transform: translateY(30px) scale(.96); } to { opacity: 1; transform: none; } }
```

```js
const motionReady = !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionReady) document.documentElement.classList.add('motion-ready');

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  : null;

function observeReveals(root = document) {
  if (!revealObserver) return;
  root.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => revealObserver.observe(el));
}

function revealInView() {
  if (!motionReady) return;
  const vh = innerHeight;
  document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add('is-visible');
  });
}
```

- 只给需要强调的组加 `data-reveal`：商品卡、评价卡、章节媒体、理念图；不要把每一段文字都统一 fade-up。
- 同一组用 `--reveal-delay` 做 0–300ms stagger；媒体、文本、卡片应使用不同揭示方式。
- 保留无 JS / 无 IntersectionObserver 的可见状态；**必须加 rAF/scroll 兜底**，避免环境不触发 IO 时内容一直隐藏。
- 动态渲染的卡片重新 observe；筛选后新卡片也要有 stagger。

## 5. 滚动联动：spring 平滑 + 指针响应（不要进度条）

```js
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const heroMedia = document.querySelector('.hero-media');
const spring = { y: { value: 0, velocity: 0, target: 0 }, rx: { value: 0, velocity: 0, target: 0 }, ry: { value: 0, velocity: 0, target: 0 } };
let raf = 0;

function kickHero() {
  if (raf || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  raf = requestAnimationFrame(function frame(now) {
    const dt = Math.min(0.032, Math.max(0.001, (now - (frame.last || now)) / 1000));
    frame.last = now;
    for (const axis of Object.values(spring)) {
      const a = -170 * (axis.value - axis.target) - 24 * axis.velocity;
      axis.velocity += a * dt;
      axis.value += axis.velocity * dt;
    }
    heroMedia.style.transform =
      `perspective(1100px) rotateX(${spring.rx.value}deg) rotateY(${spring.ry.value}deg) translate3d(0, ${spring.y.value}px, 0)`;
    const moving = Object.values(spring).some((a) => Math.abs(a.velocity) > 0.01 || Math.abs(a.value - a.target) > 0.01);
    raf = moving ? requestAnimationFrame(frame) : 0;
  });
}

function setHeroScroll(y) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  spring.y.target = Math.min(y * 0.06, 36);
  kickHero();
}

heroMedia?.addEventListener('pointermove', (event) => {
  if (!finePointer.matches || event.pointerType === 'touch') return;
  const r = heroMedia.getBoundingClientRect();
  spring.ry.target = ((event.clientX - r.left) / r.width - 0.5) * 6;
  spring.rx.target = -((event.clientY - r.top) / r.height - 0.5) * 5;
  kickHero();
});
heroMedia?.addEventListener('pointerleave', () => {
  spring.rx.target = 0;
  spring.ry.target = 0;
  kickHero();
});
```

- 视差用 spring/lerp 平滑，不要直接 1:1 跟随滚动；幅度小（0–36px），不要影响可读性。
- 指针倾斜只用于大媒体/产品图，幅度 2–6°；触摸设备关闭。它是「直接操控」的延伸，不是装饰。
- 大标题/商品卡不要做 scroll-jacking；不要覆盖用户滚动。
- 不做顶部滚动进度条 / HUD；导航只需要滚动后背景加深/细线。
- 如做 pinned/scrub 序列，使用 CSS `position: sticky` 或框架能力；减少动态时直接跳到静态图。

## 6. 导航、菜单、Sheet 过渡

- 顶部导航滚动后加深背景/增加细线，不改变高度导致内容跳动。
- 移动端菜单：`<dialog>` 或受控 panel；背景 fade，面板 slide up；行 stagger 进入。
- 关闭方向与打开方向一致；支持 Esc / 点击遮罩 / 关闭按钮；关闭后焦点回到触发按钮。
- Sheet 内容延迟 30–50ms 进入；不要所有内容同时闪出。
- 商品卡 → 详情弹层应使用 **zoom / 共享元素连续性**：从卡片位置和尺寸长出来，而不是独立地在屏幕中心弹一个盒子。

```css
dialog.sheet[open] { animation: sheet-in .46s cubic-bezier(.22,1,.36,1); }
@keyframes sheet-in {
  0% { opacity: .55; transform: translateY(26px) scale(.975); }
  65% { opacity: 1; transform: translateY(-4px) scale(1.004); }
  100% { opacity: 1; transform: none; }
}
dialog.menu-sheet[open] .menu-row {
  animation: menu-row-in .5s cubic-bezier(.22,1.1,.36,1) both;
  animation-delay: calc(var(--i, 0) * 32ms);
}
@keyframes menu-row-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
```

移动端底部 Sheet 的宽度规则必须高于桌面宽度规则：

```css
@media (max-width: 600px) {
  dialog.sheet.bag-sheet,
  dialog.sheet.menu-sheet,
  dialog.sheet.product-sheet { width: 100%; max-width: 100%; }
}
```

> 这是常见 bug：桌面 `dialog.sheet.bag-sheet { width: 460px }` 的 specificity 高于 `dialog.sheet { width: 100% }`，会让移动端购物袋 Sheet 左侧对齐、右侧留 32px 空隙。必须在移动端用同等/更高 specificity 覆盖。

### Apple Store globalnav flyout（实测）

Apple Store 桌面 flyout 不是两栏选择器，而是全宽分组面板：第一组 24px 大号链接，其余组 12px 小号快捷链接；背景 `#fafafc`；下方全屏帘幕 `backdrop-filter: blur(20px)`。面板高度 `height .24s cubic-bezier(.4,0,.6,1)`，帘幕 `opacity .32s cubic-bezier(.4,0,.6,1) .08s`，链接颜色 `.32s`。hover 打开约 80ms，离开约 120ms 关闭；链接淡入可用 `.4s` + 短 stagger。完整测量、DOM 结构和重做配方见 `apple-official-store-flyout.md`。

## 7. 组件与状态反馈

- 卡片 hover：图片 scale 1.03，卡片 translateY(-3px)，阴影轻抬；触摸设备不依赖 hover。
- 按压：`scale(.98)` + opacity .75；iOS 风格不用水波纹。
- 加入购物袋：按钮反馈 + 购物袋角标 pop（scale 1 → 1.35 → 1）；Toast 出现。
- 筛选：卡片重新渲染时 stagger 淡入；不要瞬间硬切（无 reduce-motion 时）。
- 增减数量：徽标/合计数值即时更新；不要只变数字而不给视觉反馈。
- FAQ/手风琴：内容高度平滑变化，图标 45° 旋转；同组最多展开一项。
- 空状态/错误态出现也可淡入，但不要延迟内容可用性。

## 8. 购物袋 / Sheet 质量门槛（必须逐项测试）

- [ ] 移动端 375px 打开购物袋：Sheet 宽度 100%、贴底、无左右空隙，内容不横向溢出。
- [ ] 空购物袋：空状态、图标、说明、行动按钮可见；底部合计/结算按钮隐藏。
- [ ] 非空购物袋：缩略图、名称、颜色/尺码、单价、数量 ±、移除、合计均正确。
- [ ] 从商品详情、顶部导航、Tab bar、菜单 Sheet 四个入口打开购物袋都正常。
- [ ] 增减数量/移除后：行内容、合计、顶部角标、Tab 角标、菜单内数量同步。
- [ ] 关闭按钮 / 点击遮罩 / Esc 均能关闭；关闭后页面可滚动、焦点回到触发按钮。
- [ ] 去结算只关闭购物袋并显示明确提示；不要把两个 modal 同时堆叠。
- [ ] 桌面居中、移动底部 Sheet；桌面宽度规则不能污染移动端。

## 9. 性能与无障碍

- 动画优先 transform/opacity；`will-change` 仅限会持续动的少数元素。
- scroll 监听 passive + rAF 节流；不在循环里读取布局属性（避免 forced reflow）。
- 大图 `loading="lazy"`、`decoding="async"`；首屏主图 `fetchpriority="high"`。
- 所有动画可被 `prefers-reduced-motion: reduce` 关闭；动画不是唯一反馈；reduce 下动画 delay 也归零。
- 焦点可见；弹层有可访问名称；Esc 可关闭；键盘可完成购物袋/菜单关键操作。
- 视频/自动循环必须可暂停且有静态替代；不要自动响。

## 10. 交付前动效检查（必须实测）

- [ ] 首屏是否有 stagger 标题/媒体揭示（不是整页一起淡入）？
- [ ] 滚动时是否有 spring/平滑处理的有意义联动（视差、指针倾斜、sticky、reveal 组）？
- [ ] 商品/评价/章节媒体是否有不同揭示方式与分组 stagger，而不是全页同一种 fade-up？
- [ ] 是否有连续/可打断感（spring 平滑、zoom 连续性、按压/徽标反馈）？
- [ ] 按钮按压、卡片 hover、加入购物袋、数量变化、Toast 是否有反馈？
- [ ] 菜单/商品/购物袋 Sheet 是否有 spring 感 slide/fade + 内容过渡？
- [ ] 导航滚动状态是否有变化？移动端菜单/购物袋是否全宽贴底、可关闭？
- [ ] 是否没有伪造进度条 / HUD / 顶部滚动进度线？
- [ ] `prefers-reduced-motion` 下是否无动画、无内容隐藏、delay 归零？
- [ ] 375 / 768 / 1280 下没有动画导致的横向滚动或布局抖动？

## 11. 动效曲线与弹簧参数库

下面的曲线以 CSS `cubic-bezier(x1,y1,x2,y2)` 表示；y 可大于 1（轻微回弹）或小于 0（轻微预拉）。先选曲线语义，再选时长；不要全站只用一个 `ease`。

### CSS 曲线

| 名称 | 曲线 | 典型时长 | 用途 |
|---|---|---|---|
| Standard ease-in-out | `cubic-bezier(.4,0,.2,1)` | 200–320ms | 通用属性变化、颜色/透明度 |
| Apple site ease | `cubic-bezier(.28,.11,.32,1)` | 250–450ms | Apple.com 风格页面默认 ease |
| Enter / soft out | `cubic-bezier(.16,1,.3,1)` | 500–900ms | 首屏文字、面板进入、章节 reveal |
| Soft out | `cubic-bezier(.2,.8,.2,1)` | 240–400ms | 内容/控件进入，快起慢停 |
| Sheet settle | `cubic-bezier(.32,.72,0,1)` | 360–480ms | 底部 Sheet、移动菜单上滑 |
| iOS flyout | `cubic-bezier(.4,0,.6,1)` | 240–320ms | 高度、帘幕、菜单内容切换 |
| Gentle spring | `cubic-bezier(.22,1.15,.36,1)` | 350–600ms | 商品卡、媒体、轻微 overshoot |
| Playful overshoot | `cubic-bezier(.34,1.56,.64,1)` | 300–450ms | 徽标 pop、图标反馈；内容大元素少用 |
| Snap | `cubic-bezier(.3,0,0,1)` | 180–280ms | 紧凑控件、开关、按钮按下回弹 |
| Exit fast | `cubic-bezier(.4,0,1,1)` | 150–250ms | 退场、收起、Toast 离开 |
| Linear | `linear` | 仅进度 | 进度条/加载；不要用于界面进出场 |

### 时长刻度

| 场景 | 建议 |
|---|---|
| 微交互 / hover / press | 120–220ms |
| 紧凑控件 / 菜单行 | 180–300ms |
| 标准 UI / 卡片 / Toast | 240–360ms |
| Sheet / 全屏菜单 | 360–480ms（移动） / 280–400ms（桌面） |
| 首屏 / 章节媒体 | 500–900ms |
| 链接/内容 stagger | 每项 10–30ms，总延迟 ≤ 300ms |

### Spring 参数（SwiftUI / 原生参考）

来源：[SwiftUI Animation](https://developer.apple.com/documentation/swiftui/animation)、[WWDC23 Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/)。

| 预设 / 参数 | 语义 | 典型取值 |
|---|---|---|
| `.smooth` | 平滑、无回弹 | response 约 0.5s，dampingFraction 1.0 |
| `.snappy` | 快速、少量回弹；可调 `extraBounce` | 基础 bounce 约 0.15 |
| `.bouncy` | 更明显回弹、仍可调 | 高于 snappy 的 bounce |
| `.spring(response:dampingFraction:blendDuration:)` | 自定义弹簧 | response 0.30–0.55；dampingFraction 0.80–1.0（1.0 无回弹） |
| `interactiveSpring` | 手势/拖拽跟踪 | 较低 damping 以便可中断/重定向 |
| `initialVelocity` / 速度交接 | 手势结束后保留速度 | 结束速度传给下一条 spring |

- **response** 控制“多快到达目标”；**dampingFraction** 控制回弹量：1.0 临界阻尼（无回弹），低于 1.0 有回弹，高于 1.0 过阻尼、更慢。
- 工作规则：先选最接近的预设，再只调一个参数——调速度改 response，调回弹改 dampingFraction/extraBounce；不要同时大幅调两者。
- 大多数界面用 smooth/低回弹；只有徽标、开关、手势结束后的小控件用明显 bouncy。
- 同一属性的多个 spring 可以混合；后一个动画能重定向前一个，保留速度时不要重新归零。

### Web 数值弹簧参考

```js
// critically damped-ish UI spring (per frame)
const spring = { stiffness: 170, damping: 24, mass: 1 };
const a = (-spring.stiffness * (x - target) - spring.damping * v) / spring.mass;
v += a * dt;
x += v * dt;
```

| 用途 | stiffness | damping | 体感 |
|---|---:|---:|---|
| 轻量 hover/指针跟手 | 140–180 | 20–26 | 稳定、略跟手延迟 |
| 菜单/Sheet settle | 180–240 | 22–30 | 快起、轻微阻尼 |
| 弹跳徽标 | 220–320 | 12–18 | 有明显回弹，限制在短小元素 |
| 指针倾斜/大媒体视差 | 110–150 | 18–24 | 大幅移动也不僵硬 |

- 每帧 `dt` 限制在 0.032s 内，必要时用子步积分；`prefers-reduced-motion` 下直接清空 transform。
- 交互过程中保留当前值/速度（不要每帧重置到 0）；松手时把手势速度作为 spring 的初始速度。
