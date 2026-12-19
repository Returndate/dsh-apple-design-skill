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
      .dsa-group { margin-top: 24px; }
      .dsa-group-title { margin: 0 0 4px 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 500; line-height: 16px; }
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
    const LANGUAGE_OPTIONS = [['auto', '跟随输入'], ['zh', '简体中文'], ['en', 'English']]
    const MOTION_OPTIONS = [['full', '完整'], ['reduced', '精简'], ['minimal', '仅必要']]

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
          if (accepted) setNotice('已保存。')
          else setError('未能保存。请重试。')
        } catch (_error) {
          setError('未能保存。请重试。')
        } finally {
          setBusy(null)
        }
      }

      let body
      if (snapshot.status === 'loading') {
        body = h('p', { className: 'dsa-empty' }, '正在载入…')
      } else if (snapshot.status === 'unavailable') {
        body = h('p', { className: 'dsa-empty' }, '没有可修改的配置。')
      } else if (!snapshot.writable) {
        body = h('p', { className: 'dsa-empty' }, '此配置为只读。')
      } else {
        body = [
          h('div', { className: 'dsa-group', key: 'group-default' },
            h('h3', { className: 'dsa-group-title' }, '默认'),
            h(Row, { title: '默认规范', description: '自动按需求选择。Apple.com 用于网页，iOS 18 与 iOS 26 用于应用界面。' },
              h(Segmented, { value: value.mode || 'auto', options: MODE_OPTIONS, disabled, onChange: (next) => commit('mode', next), label: '默认规范' })),
            h(Row, { title: '回复语言', description: '选择固定语言，或跟随用户输入。' },
              h(Segmented, { value: value.language || 'auto', options: LANGUAGE_OPTIONS, disabled, onChange: (next) => commit('language', next), label: '回复语言' })),
          ),
          h('div', { className: 'dsa-group', key: 'group-delivery' },
            h('h3', { className: 'dsa-group-title' }, '交付'),
            h(Row, { title: '动效', description: '完整包含滚动、弹簧与过渡；精简保留必要反馈；仅必要只保留状态变化。' },
              h(Segmented, { value: value.motion || 'full', options: MOTION_OPTIONS, disabled, onChange: (next) => commit('motion', next), label: '动效' })),
            h(Row, { title: '严格检查', description: '启用全部设计检查。关闭后只保留核心项。' },
              h(Switch, { checked: value.strict !== false, onChange: (next) => commit('strict', next), disabled, label: '严格检查' })),
            h(Row, { title: '引用官方资料', description: '在回答中标出 Apple 官方依据。' },
              h(Switch, { checked: value.officialNotes !== false, onChange: (next) => commit('officialNotes', next), disabled, label: '引用官方资料' })),
          ),
        ]
      }

      return h('div', { className: 'dsa-settings' },
        h('style', null, CSS),
        h('div', { className: 'dsa-head' },
          h('h2', null, 'Apple 设计'),
          h('p', null, '选择默认规范与输出偏好。更改立即用于之后的 Apple 设计任务。'),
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
