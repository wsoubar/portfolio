import type { Project } from '../../types'

const coverColors: Record<string, string> = {
  'nexo-hefesto': 'from-blue-950 to-blue-700',
  'a-seita': 'from-purple-950 to-purple-700',
  mathapp: 'from-cyan-950 to-cyan-800',
  jubarte: 'from-indigo-950 to-indigo-700',
  'block-rush': 'from-orange-950 to-orange-800',
  'neon-district': 'from-fuchsia-950 to-fuchsia-800',
  'sereno-sudoku': 'from-sky-950 to-sky-800',
  wtop: 'from-rose-950 to-rose-800',
}

export function ProjectImage({ project, compact = false }: { project: Project; compact?: boolean }) {
  const aspect = compact ? 'aspect-[32/9]' : 'aspect-video'
  return project.image ? (
    <img src={project.image} alt={project.title} className={`w-full ${aspect} object-cover`} />
  ) : (
    <div className={`relative isolate ${aspect} flex items-center justify-center overflow-hidden bg-linear-to-br ${coverColors[project.id] ?? 'from-slate-950 to-slate-700'} p-6`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border border-white/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full border border-white/10" />
      <span className="relative text-2xl font-semibold text-center text-white tracking-tight">{project.title}</span>
    </div>
  )
}
