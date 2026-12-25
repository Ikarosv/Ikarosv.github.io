import type { Lang } from '../../public/translations'

export default function Skills({ lang }: { lang: Lang }) {
  const pt = lang === 'pt'
  const groups = [
    [pt ? 'Linguagens' : 'Languages', 'Python, TypeScript, JavaScript, Java, PHP'],
    ['Web', 'React, Next.js, Node.js, NestJS, Django, Spring Boot, REST'],
    [pt ? 'Dados' : 'Data', 'PostgreSQL, MySQL, MongoDB, BI'],
    [pt ? 'Automação' : 'Automation', 'Power Automate, n8n, SharePoint, Teams, SAP'],
    [pt ? 'Pesquisa e IA' : 'Research & AI', 'PyTorch, gemmi, W&B, DockQ, pLDDT, GPU'],
    [pt ? 'Ferramentas' : 'Tools', 'Git, GitHub, Docker'],
  ]

  return (
    <dl className="grid w-full max-w-xl gap-4 mt-8 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map(([title, values]) => (
        <div key={title} className="card border border-gray">
          <dt className="p-2 font-semibold text-white">{title}</dt>
          <dd className="p-2">{values}</dd>
        </div>
      ))}
    </dl>
  )
}
