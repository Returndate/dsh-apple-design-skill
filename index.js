// dsh-apple-design-skill bundle entry: registers the packaged
// skills/apple-design/SKILL.md on ctx.skills and exposes live settings.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import z from '@deepseek-ai/schemastery'

export const name = 'dsh-apple-design-skill'
export const inject = ['skills']

export const Config = z.object({
  mode: z.union(['auto', 'apple-com', 'ios18']).default('auto').volatile(),
  language: z.union(['auto', 'zh', 'en']).default('auto').volatile(),
  motion: z.union(['full', 'reduced', 'minimal']).default('full').volatile(),
  strict: z.boolean().default(true).volatile(),
  officialNotes: z.boolean().default(true).volatile(),
})

const packageRoot = dirname(fileURLToPath(import.meta.url))
const skillRoot = join(packageRoot, 'skills', 'apple-design')

const MODE_HINT = {
  auto: 'Infer from the request: Apple.com / marketing / e-commerce pages use Apple.com rules; standard app UI uses iOS 18-style surfaces and HIG interaction patterns. Use standard materials; do not attempt bespoke Liquid Glass replication.',
  'apple-com': 'Treat the deliverable as an Apple.com-style marketing or e-commerce page: global nav, flyout, large imagery, and scroll choreography.',
  ios18: 'Target iOS 18-style standard surfaces and system interactions: full-width 44pt navigation, 49pt tab bar, clear layered hierarchy, and no floating glass islands.',
}

const LANGUAGE_HINT = {
  auto: "Follow the user's language; default to Simplified Chinese.",
  zh: 'Reply in Simplified Chinese.',
  en: 'Reply in English.',
}

const MOTION_HINT = {
  full: 'Use the full motion system, with meaningful spring/scroll/sheet choreography and reduced-motion fallbacks.',
  reduced: 'Prefer minimal essential motion; skip decorative parallax and long entrances; keep functional feedback and reduced-motion support.',
  minimal: 'Keep only essential state transitions; avoid decorative animation and heavy blur/parallax effects.',
}

function readSetting(config, key, fallback) {
  const field = config?.[key]
  if (field && typeof field.get === 'function') {
    const value = field.get()
    return value === undefined ? fallback : value
  }
  return field === undefined ? fallback : field
}

function settingsBlock(config) {
  const mode = readSetting(config, 'mode', 'auto')
  const language = readSetting(config, 'language', 'auto')
  const motion = readSetting(config, 'motion', 'full')
  const strict = readSetting(config, 'strict', true)
  const officialNotes = readSetting(config, 'officialNotes', true)

  return `

---

## Active DSH plugin settings

These defaults come from the DSH **Settings → Apple 设计** page and override the skill's generic defaults when the user has not stated a preference.

- Style mode: **${mode}** — ${MODE_HINT[mode] ?? MODE_HINT.auto}
- Surface baseline: standard Apple-like surfaces and system controls. Do not attempt custom Liquid Glass replication.
- Reply language: **${language}** — ${LANGUAGE_HINT[language] ?? LANGUAGE_HINT.auto}
- Motion level: **${motion}** — ${MOTION_HINT[motion] ?? MOTION_HINT.full}
- Strict delivery gate: **${strict ? 'on' : 'balanced'}** — ${strict ? 'Keep every motion, navigation, typography, affordance, component, and accessibility gate in force.' : 'Keep the core Apple quality bar while allowing a lighter treatment.'}
- Official reference notes: **${officialNotes ? 'on' : 'off'}** — ${officialNotes ? 'Consult the bundled official Apple notes before design decisions; cite them in the final report.' : 'Rely on the skill summary; still avoid inventing rules or contradicting the bundled references.'}
`
}

function splitFrontmatter(text) {
  const open = /^---\r?\n/.exec(text)
  if (!open) return { description: undefined, body: text }
  const rest = text.slice(open[0].length)
  const close = /\r?\n---[ \t]*(?:\r?\n|$)/.exec(rest)
  if (!close) return { description: undefined, body: text }
  const meta = rest.slice(0, close.index)
  const body = rest.slice(close.index + close[0].length).replace(/^(?:[ \t]*\r?\n)+/, '')
  const match = /^description:[ \t]*(.+?)[ \t]*$/m.exec(meta)
  return { description: match?.[1]?.trim(), body }
}

export function apply(ctx, config) {
  const skillPath = join(skillRoot, 'SKILL.md')
  let disposeSkill

  const registerSkill = () => {
    const { description, body } = splitFrontmatter(readFileSync(skillPath, 'utf8'))
    disposeSkill?.()
    disposeSkill = ctx.skills.register({
      name: 'apple-design',
      source: 'bundled',
      description:
        description ??
        "Apply Apple's Human Interface Guidelines and standard UI interaction patterns to app UI and Apple.com-style marketing pages.",
      content: body + settingsBlock(config),
      resourceBase: { kind: 'directory', path: skillRoot },
    })
  }

  ctx.effect(() => {
    registerSkill()
    const off = ctx.on('loader/volatile-update', () => {
      registerSkill()
    })
    return () => {
      off()
      disposeSkill?.()
      disposeSkill = undefined
    }
  }, 'dsh-apple-design-skill: skill registration and live settings')
}
