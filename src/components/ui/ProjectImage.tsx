import type { Project } from '../../types'

const coverColors: Record<string, string> = {
  'nexo-hefesto': 'from-[#152638] to-[#294d70]',
  'a-seita': 'from-[#302735] to-[#5b425c]',
  mathapp: 'from-[#203041] to-[#3d6277]',
  jubarte: 'from-[#1d3041] to-[#345569]',
  greenmond: 'from-[#20352e] to-[#496452]',
  'block-rush': 'from-[#3b3024] to-[#765439]',
  'neon-district': 'from-[#302636] to-[#634658]',
  'sereno-sudoku': 'from-[#29313c] to-[#526777]',
  rtop: 'from-[#352b2b] to-[#674a42]',
}

export function ProjectImage({ project, compact = false, catalog = false }: { project: Project; compact?: boolean; catalog?: boolean }) {
  if (catalog || compact) {
    const classes = catalog ? 'h-24 w-full rounded-lg sm:h-28' : 'h-24 w-full sm:h-32'
    return project.image ? (
      <img src={project.image} alt={catalog ? '' : project.title} className={`${classes} object-cover`} />
    ) : (
      <div aria-hidden="true" data-project={project.id} className={`project-cover ${classes}`} />
    )
  }

  return project.image ? (
    <img src={project.image} alt={project.title} className="w-full aspect-video object-cover" />
  ) : (
    <div className={`relative isolate aspect-video flex items-center justify-center overflow-hidden bg-linear-to-br ${coverColors[project.id] ?? 'from-slate-950 to-slate-700'} p-6`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border border-white/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full border border-white/10" />
      <span className="relative text-2xl font-semibold text-center text-white tracking-tight">{project.title}</span>
    </div>
  )
}
