import type { Station, SetListItem, SetListSection, CrateItem } from './types'

// ── Set List ──────────────────────────────────────────────────────────────────

const SECTION_HEADINGS: Record<SetListSection, string> = {
  'must-play':   '## ⚡ Must Play',
  'should-play': '## ★ Should Play',
  'encore':      '## ↻ Encore',
  'not-today':   '## ⊘ Not Today',
}

const SECTION_ORDER: SetListSection[] = ['must-play', 'should-play', 'encore', 'not-today']

export function setListToMarkdown(
  items: SetListItem[],
  stationMap: Record<string, string>  // id → name
): string {
  const d = new Date()
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
  const month   = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  const dateStr = `${weekday} · ${month} ${d.getDate()}, ${d.getFullYear()}`

  const lines: string[] = [`# Today's Set List`, dateStr, '']

  for (const section of SECTION_ORDER) {
    const sectionItems = items.filter(i => i.section === section)
    if (sectionItems.length === 0) continue

    lines.push(SECTION_HEADINGS[section])
    for (const item of sectionItems) {
      const check  = item.checked ? '[x]' : '[ ]'
      const station = item.stationId ? stationMap[item.stationId] : null
      const suffix  = station ? `  _(${station})_` : ''
      lines.push(`- ${check} ${item.label}${suffix}`)
    }
    lines.push('')
  }

  return lines.join('\n').trimEnd()
}

// ── Station ───────────────────────────────────────────────────────────────────

export function stationToMarkdown(station: Station): string {
  const status = station.status === 'active' ? 'Active' : 'Parked'
  const lines: string[] = [
    `# ${station.name}`,
    `Status: ${status} · Updated ${station.lastUpdated}`,
    '',
    '---',
    '',
  ]

  if (station.mindsetNote) {
    lines.push("## Where's My Head At")
    lines.push(station.mindsetNote)
    lines.push('')
  }

  if (station.whereILeftOff) {
    lines.push('## Current Signal')
    lines.push(station.whereILeftOff)
    lines.push('')
  }

  if (station.openQuestions.length > 0) {
    lines.push('## Open Loops')
    for (const q of station.openQuestions) lines.push(`- ${q.text}`)
    lines.push('')
  }

  if (station.decisionsMade.length > 0) {
    lines.push('## Decisions / Calls Made')
    for (const d of station.decisionsMade) {
      const date = d.date ? ` _(${d.date})_` : ''
      lines.push(`- ${d.text}${date}`)
    }
    lines.push('')
  }

  if (station.nextMove) {
    lines.push('## Next Useful Move')
    lines.push(station.nextMove)
    lines.push('')
  }

  if (station.todos.length > 0) {
    lines.push('---', '', '## Up Next')
    for (const t of station.todos) {
      lines.push(`- ${t.checked ? '[x]' : '[ ]'} ${t.text}`)
    }
    lines.push('')
  }

  if (station.parkNote) {
    if (station.todos.length === 0) lines.push('---', '')
    lines.push(`_Last parked: ${station.parkNote}_`, '')
  }

  return lines.join('\n').trimEnd()
}

// ── Crate item ────────────────────────────────────────────────────────────────

export function crateItemToMarkdown(item: CrateItem, stationName: string | null): string {
  const tags = item.tags.map(t => `#${t}`).join(' · ')
  const lines: string[] = [
    `# ${item.title}`,
    tags ? `Type: ${item.type} · Tags: ${tags}` : `Type: ${item.type}`,
    '',
    item.summary,
  ]

  if (item.body) {
    lines.push('', '---', '', item.body)
  }

  if (stationName) {
    lines.push('', '---', '', `_Associated with: ${stationName}_`)
  }

  return lines.join('\n').trimEnd()
}
