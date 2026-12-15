window.__ModuleLoader__.load({
  id: 'dsh-apple-design-skill',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const ENTRY_ID = 'dsh-apple-design-skill'

    const CSS = `
      .dsa-settings { max-width: 720px; padding: 0 0 48px; color: var(--dsw-alias-label-primary); }
      .dsa-head h2 { margin: 0; font-size: 20px; line-height: 1.3; font-weight: 600; }
      .dsa-head p { margin: 8px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 1.6; }
      .dsa-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; padding: 18px 0; border-bottom: .5px solid var(--dsw-alias-border-l2, rgba(120,120,128,.25)); }
      .dsa-row-text { min-width: 0; flex: 1; }
      .dsa-title { font-size: 14px; line-height: 20px; }
      .dsa-desc { margin-top: 4px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      .dsa-control { flex: 0 0 auto; padding-top: 2px; }
      .dsa-seg { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 3px; border-radius: 10px; background: var(--dsw-alias-interactive-bg-hover, rgba(120,120,128,.12)); }
      .dsa-seg-btn { border: 0; border-radius: 7px; background: transparent; color: inherit; font: inherit; font-size: 13px; line-height: 20px; padding: 5px 10px; cursor: pointer; transition: background .18s, color .18s, transform .18s, filter .18s; }
      .dsa-seg-btn:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-1, rgba(255,255,255,.12)); transform: scale(1.03); filter: brightness(1.05); }
      .dsa-seg-btn.is-on { background: var(--dsw-alias-button-primary-fill, #0071e3); color: var(--dsw-alias-label-primary-foreground, #fff); }
      .dsa-seg-btn.is-on:hover:not(:disabled) { background: var(--dsw-alias-button-primary-fill, #0071e3); }
      .dsa-switch { position: relative; width: 42px; height: 26px; padding: 0; border: 0; border-radius: 999px; background: var(--dsw-alias-border-l4, rgba(120,120,128,.4)); cursor: pointer; transition: background .2s; }
      .dsa-switch.is-on { background: var(--dsw-alias-button-primary-fill, #0071e3); }
      .dsa-switch:disabled, .dsa-seg-btn:disabled { cursor: default; opacity: .5; }
      .dsa-knob { position: absolute; top: 2px; left: 2px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform .2s cubic-bezier(.22,1,.36,1); }
      .dsa-switch.is-on .dsa-knob { transform: translateX(16px); }
      .dsa-switch:hover:not(:disabled) { transform: scale(1.05); filter: brightness(1.05); }
      .dsa-switch:focus-visible, .dsa-seg-btn:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, #0071e3)); outline-offset: 2px; }
      .dsa-notice { margin: 14px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .dsa-error { margin: 14px 0 0; color: var(--dsw-alias-state-error-primary, #d70015); font-size: 12px; }
      .dsa-empty { color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 1.7; padding: 16px 0; }
      @media (max-width: 640px) {
        .dsa-row { flex-direction: column; gap: 10px; }
        .dsa-control { width: 100%; }
      }
    `

    function useFormState(form) {
      const [snapshot, setSnapshot] = React.useState(() => form.getSnapshot())
      React.useEffect(() => {
        setSnapshot(form.getSnapshot())
        return form.subscribe(() => setSnapshot(form.getSnapshot()))
      }, [form])
      return snapshot
    }

    function Segmented({ value, options, onChange, disabled, label }) {
      return h('div', { className: 'dsa-seg', role: 'group', 'aria-label': label }, options.map(([key, text]) =>
        h('button', {
          key,
          type: 'button',
          className: 'dsa-seg-btn' + (value === key ? ' is-on' : ''),
          'aria-pressed': value === key,
          disabled,
          onClick: () => onChange(key),
        }, text),
      ))
    }

    function Switch({ checked, onChange, disabled, label }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': label,
        className: 'dsa-switch' + (checked ? ' is-on' : ''),
        disabled,
        onClick: () => onChange(!checked),
      }, h('span', { className: 'dsa-knob' }))
    }

    function Row({ title, description, children }) {
      return h('div', { className: 'dsa-row' },
        h('div', { className: 'dsa-row-text' },
          h('div', { className: 'dsa-title' }, title),
          h('div', { className: 'dsa-desc' }, description),
        ),
        h('div', { className: 'dsa-control' }, children),
      )
    }

    const MODE_OPTIONS = [['auto', '自动'], ['apple-com', 'Apple.com'], ['ios18', 'iOS 18'], ['ios26', 'iOS 26']]
    const LANGUAGE_OPTIONS = [['auto', '自动'], ['zh', '简体中文'], ['en', 'English']]
    const MOTION_OPTIONS = [['full', '完整'], ['reduced', '精简'], ['minimal', '最少']]

    function AppleSettingsPage({ form }) {
      const snapshot = useFormState(form)
      const [busy, setBusy] = React.useState(null)
      const [notice, setNotice] = React.useState('')
      const [error, setError] = React.useState('')
      const value = snapshot.value || {}
      const disabled = busy !== null || !snapshot.writable

      const commit = async (field, next) => {
        if (busy !== null || !snapshot.writable) return
        setBusy(field)
        setNotice('')
        setError('')
        try {
          const accepted = await form.set(field, next)
          if (accepted) setNotice('已保存')
          else setError('保存失败，请重试。')
        } catch (_error) {
          setError('保存失败，请重试。')
        } finally {
          setBusy(null)
        }
      }

      let body
      if (snapshot.status === 'loading') {
        body = h('p', { className: 'dsa-empty' }, '正在读取设置…')
      } else if (snapshot.status === 'unavailable') {
        body = h('p', { className: 'dsa-empty' }, '当前 profile 没有提供 Apple 设计插件配置。')
      } else if (!snapshot.writable) {
        body = h('p', { className: 'dsa-empty' }, '当前部署的设置为只读，暂时不能在这里修改。')
      } else {
        body = [
          h(Row, { key: 'mode', title: '默认风格', description: '自动会根据请求判断；Apple.com 用于营销/电商页，iOS 18 不包含 iOS 26 悬浮玻璃，iOS 26 使用 Liquid Glass 当前规范。' },
            h(Segmented, { value: value.mode || 'auto', options: MODE_OPTIONS, disabled, onChange: (next) => commit('mode', next), label: '默认风格' })),
          h(Row, { key: 'language', title: '输出语言', description: '自动跟随用户语言；也可以固定为简体中文或 English。' },
            h(Segmented, { value: value.language || 'auto', options: LANGUAGE_OPTIONS, disabled, onChange: (next) => commit('language', next), label: '输出语言' })),
          h(Row, { key: 'motion', title: '动效强度', description: '完整 = 弹簧、滚动、弹层与导航动效；精简 = 保留必要反馈；最少 = 仅保留状态变化。' },
            h(Segmented, { value: value.motion || 'full', options: MOTION_OPTIONS, disabled, onChange: (next) => commit('motion', next), label: '动效强度' })),
          h(Row, { key: 'strict', title: '严格交付门槛', description: '开启后强制执行全部动效、导航、排版、交互可发现性、组件与无障碍检查；关闭后保留核心质量要求，适合小型或低风险任务。' },
            h(Switch, { checked: value.strict !== false, onChange: (next) => commit('strict', next), disabled, label: '严格交付门槛' })),
          h(Row, { key: 'officialNotes', title: '优先参考官方资料', description: '开启后优先查阅随插件打包的 Apple 官方资料摘要，并在结果中引用对应依据。' },
            h(Switch, { checked: value.officialNotes !== false, onChange: (next) => commit('officialNotes', next), disabled, label: '优先参考官方资料' })),
        ]
      }

      return h('div', { className: 'dsa-settings' },
        h('style', null, CSS),
        h('div', { className: 'dsa-head' },
          h('h2', null, 'Apple 设计'),
          h('p', null, '配置 Apple 设计技能的默认工作方式。修改会保存到当前 DSH profile，并立即刷新技能内容。'),
        ),
        body,
        notice ? h('p', { className: 'dsa-notice', role: 'status' }, notice) : null,
        error ? h('p', { className: 'dsa-error', role: 'alert' }, error) : null,
      )
    }

    return {
      inject: ['slots', 'configForms'],
      apply(ctx) {
        const form = ctx.configForms.get(ENTRY_ID)
        ctx.effect(() => ctx.configForms.whileServed([ENTRY_ID], () =>
          ctx.slots.inject('settings.section', () =>
            ctx.slots.register(
              { name: 'settings.section', id: 'apple-design', order: 35, label: 'Apple 设计' },
              () => h(AppleSettingsPage, { form }),
            ),
          ),
        ), 'dsh-apple-design-skill: settings page')
      },
    }
  },
})
