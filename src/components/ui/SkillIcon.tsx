import type { ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  'Arquitetura de sistemas': <><rect x="9" y="2" width="6" height="5" rx="1" /><rect x="2" y="17" width="6" height="5" rx="1" /><rect x="16" y="17" width="6" height="5" rx="1" /><path d="M12 7v5M5 17v-5h14v5" /></>,
  'Modernização de sistemas legados': <><path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5" /></>,
  'Integração de sistemas': <><rect x="2" y="8" width="6" height="8" rx="1" /><rect x="16" y="8" width="6" height="8" rx="1" /><path d="M8 10h8m-3-3 3 3-3 3M16 14H8m3 3-3-3 3-3" /></>,
  'IBM MQ': <><rect x="3" y="4" width="5" height="5" rx="1" /><rect x="10" y="4" width="5" height="5" rx="1" /><rect x="17" y="4" width="5" height="5" rx="1" /><path d="M5 14h14m-3-3 3 3-3 3M5 20h14" /></>,
  'Web Services': <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M5 7h14M5 17h14" /></>,
  'Bancos de dados relacionais': <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" /></>,
  'Liderança técnica': <><circle cx="12" cy="7" r="3" /><circle cx="4.5" cy="10" r="2" /><circle cx="19.5" cy="10" r="2" /><path d="M6 21v-2a6 6 0 0 1 12 0v2M1.5 19v-1a3.5 3.5 0 0 1 4-3.5M22.5 19v-1a3.5 3.5 0 0 0-4-3.5" /></>,
  'Modelagem UML': <><rect x="8" y="2" width="8" height="5" rx="1" /><rect x="2" y="17" width="8" height="5" rx="1" /><rect x="14" y="17" width="8" height="5" rx="1" /><path d="M12 7v5M6 17v-5h12v5M8 12h8" /></>,
  'IA generativa': <><rect x="5" y="7" width="14" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6M2 11v4m20-4v4M9 19v2m6-2v2" /><circle cx="12" cy="3" r="1" /></>,
  Java: <><path d="M6 13h11v2a5.5 5.5 0 0 1-11 0v-2Zm11 1h2a2 2 0 0 1 0 4h-3M5 21h14M10 10c-2-2 3-3 1-6m4 6c-2-2 2-3 1-5" /></>,
  'Spring Boot': <><path d="M20 4c-2 3-5 2-9 3-5 1-6 6-4 9 3 4 10 2 12-3 1-3 1-6 1-9ZM5 20c2-5 5-8 11-10" /></>,
  React: <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /></>,
  TypeScript: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M6 11h6m-3 0v7m5 0c1 .8 4 1 4-1 0-2-4-1-4-3 0-2 3-2 4-1" /></>,
  Git: <><path d="m12 2 10 10-10 10L2 12 12 2ZM8 7l7 7M9 8v7" /><circle cx="8" cy="7" r="1" fill="currentColor" /><circle cx="9" cy="16" r="1" fill="currentColor" /><circle cx="16" cy="15" r="1" fill="currentColor" /></>,
  Docker: <><path d="M3 14h16c0 4-3 7-8 7s-8-3-8-7Zm16 1c1-2 2-2 3-2-1 2-2 3-3 3M5 10h3v3H5zm4 0h3v3H9zm4 0h3v3h-3zM9 6h3v3H9zm4 0h3v3h-3z" /></>,
}

export function SkillIcon({ skill }: { skill: string }) {
  const icon = icons[skill]
  if (!icon) return <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0 text-primary-600 dark:text-primary-400">
      {icon}
    </svg>
  )
}
