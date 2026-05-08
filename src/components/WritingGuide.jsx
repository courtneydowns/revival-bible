import React, { useEffect, useState } from 'react'

const CHECKLIST = [
  { id: 'c01', section: 'Locked Before Pilot', label: 'Decision 1+15: Buried truth + last image decided' },
  { id: 'c02', section: 'Locked Before Pilot', label: "Decision 2: Megan's choice named specifically" },
  { id: 'c03', section: 'Locked Before Pilot', label: 'Decision 3: What it feels like to be infected' },
  { id: 'c04', section: 'Locked Before Pilot', label: 'Decision 5: Diane window + clarity moment decided' },
  { id: 'c05', section: 'Locked Before Pilot', label: 'Decision 6: Caroline reveal episode locked to number' },
  { id: 'c06', section: 'Locked Before Pilot', label: 'Decision 7: Jordan moment of clarity — exists or not' },
  { id: 'c07', section: 'Locked Before Pilot', label: 'Decision 8: Megan calls it in from parking lot — yes/no' },
  { id: 'c08', section: 'Locked Before Pilot', label: "Decision 9: Sponsorship chain nature locked" },
  { id: 'c09', section: 'Pilot Scene Audit', label: "Scene 1 share: buried plant identified and written" },
  { id: 'c10', section: 'Pilot Scene Audit', label: 'Scene 2 meeting: Jordan background, pupils plant staged' },
  { id: 'c11', section: 'Pilot Scene Audit', label: 'Scene 3 Narcan call: patient identity decided (Decision 14)' },
  { id: 'c12', section: 'Pilot Scene Audit', label: 'Scene 4 Jordan: inventory content decided (Decision 10)' },
  { id: 'c13', section: 'Pilot Scene Audit', label: 'Scene 4 Jordan: text sender decided (Decision 11)' },
  { id: 'c14', section: 'Pilot Scene Audit', label: 'Scene 5 parking lot: call-in decision made (Decision 8)' },
  { id: 'c15', section: 'Pilot Scene Audit', label: "Rewatch ledger entry written for every pilot scene" },
  { id: 'c16', section: 'Bible Completions Needed', label: "Show's DNA Statement written (Part 1)" },
  { id: 'c17', section: 'Bible Completions Needed', label: 'Series Thesis Statement written (Part 1)' },
  { id: 'c18', section: 'Bible Completions Needed', label: 'Emotional Promise written (Part 1)' },
  { id: 'c19', section: 'Bible Completions Needed', label: 'The Infected as Characters written (Part 2 — MOST URGENT)' },
  { id: 'c20', section: 'Bible Completions Needed', label: 'Misreading Engine map written (Part 5 — HIGH PRIORITY)' },
  { id: 'c21', section: 'Bible Completions Needed', label: 'Sponsorship chain inconsistency resolved (Part 4)' },
  { id: 'c22', section: 'Bible Completions Needed', label: 'Virus Rules Document written (Part 2)' },
  { id: 'c23', section: 'Bible Completions Needed', label: 'Outbreak Timeline written (Part 6 working docs)' },
  { id: 'c24', section: 'Caroline Test', label: "Can argue Caroline's position from the inside without notes" },
  { id: 'c25', section: 'Caroline Test', label: 'The scene where her logic cannot be immediately refuted — staged' },
  { id: 'c26', section: 'Flanagan Architecture', label: 'Three questions answered for Episode 1 (dread / plant / obligation)' },
  { id: 'c27', section: 'Flanagan Architecture', label: 'Three questions answered for Episodes 2-8' },
  { id: 'c28', section: 'Flanagan Architecture', label: 'Emotional Obligation Ledger reviewed — no broken promises in pilot' },
]

const INFRASTRUCTURE = [
  {
    title: 'The Flanagan Stack',
    items: [
      'Horror = externalization of what is already present',
      'Plant on first watch must read as something else entirely',
      'Reframe must be devastating, not just clever',
      'Every major rewatch moment is logged, not discovered',
      'The monster is never simply wrong — internal logic required',
      'Surrogate family structure tested against impossible pressure',
    ]
  },
  {
    title: 'Three Questions Per Episode',
    items: [
      'What does this episode add to dread accumulation that cannot be removed?',
      'What rewatch plant is being laid and what will it become?',
      'Which emotional obligation is being served?',
    ]
  },
  {
    title: 'The Misreading Engine',
    items: [
      'Jordan Phase 1/2 behavior reads as addiction recovery',
      'Diane transition reads as relapse aftermath',
      'Vascular discoloration reads as track marks',
      'Caroline reads as trusted ally',
      'Every early Narcan call reads as competent care',
    ]
  },
  {
    title: 'Virus Rules (Hard)',
    items: [
      'Contaminated supply + Narcan = activation only',
      'Proximity to infected = no risk',
      'Overdose death from contaminated supply = no transmission',
      '72-hour window varies by individual — never predictable',
      'Phase 3 is irreversible — the person is not gone, redirected',
    ]
  },
  {
    title: 'What The Show Is Not',
    items: [
      'Not a procedural about stopping the outbreak',
      'Not a redemption narrative where recovery saves everyone',
      'Not a villain origin story for Caroline',
      'Not a zombie narrative or body horror franchise',
      'Not a show that mistakes suffering for storytelling',
      'Not bleakness — honest',
    ]
  },
  {
    title: 'Symbolic Architecture',
    items: [
      'Narcan pen: salvation → guilt object → complication → new hands',
      'Parking lot: visited 4 times, 4th time she walks away',
      'Church basement: constant, folding chairs unchanged',
      "Jordan's key tag: in his pocket every scene after S1E4",
    ]
  },
]

const STORAGE_KEY = 'revival-guide-checklist'

function loadChecked() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')) }
  catch { return new Set() }
}

function saveChecked(set) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])) } catch {}
}

export default function WritingGuide() {
  const [checked, setChecked] = useState(loadChecked)

  const toggle = (id) => {
    setChecked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      saveChecked(next)
      return next
    })
  }

  const sections = [...new Set(CHECKLIST.map(c => c.section))]
  const total = CHECKLIST.length
  const done = CHECKLIST.filter(c => checked.has(c.id)).length

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-col overflow-hidden border-r border-[var(--border)]" style={{width:320,minWidth:320}}>
        <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
          <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Infrastructure Map</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {INFRASTRUCTURE.map(block => (
            <div key={block.title}>
              <p className="text-xs font-semibold text-[var(--text-primary)] mb-2">{block.title}</p>
              <ul className="space-y-1">
                {block.items.map((item, i) => (
                  <li key={i} className="text-[11px] text-[var(--text-muted)] leading-relaxed flex gap-2">
                    <span className="flex-shrink-0 text-[var(--accent)] mt-0.5">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--border)] flex items-center justify-between">
          <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Pre-Writing Checklist</p>
          <span className="text-[10px] font-mono text-[var(--text-muted)]">{done}/{total}</span>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {sections.map(sec => (
            <div key={sec}>
              <p className="text-[10px] font-semibold text-[var(--accent)] uppercase tracking-wider mb-2">{sec}</p>
              <div className="space-y-1">
                {CHECKLIST.filter(c => c.section === sec).map(item => (
                  <label key={item.id} className="flex items-start gap-2.5 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checked.has(item.id)}
                      onChange={() => toggle(item.id)}
                      className="mt-0.5 flex-shrink-0 accent-[var(--accent)]"
                    />
                    <span className={"text-xs leading-relaxed transition-colors " + (checked.has(item.id) ? "line-through text-[var(--text-muted)]" : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]")}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
