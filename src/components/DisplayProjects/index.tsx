import ProjectVisual from '../ProjectVisual'
import type { Lang } from '../../../public/translations'
import Image from 'next/image'
import demos from '@/data/demos.json'
import previews from '@/data/previews.json'

interface Project {
  name: string
  stack: string
  status: [string, string]
  text: [string, string]
  repo?: string
}

const development: Project['status'] = ['Em desenvolvimento', 'In development']
const study: Project['status'] = ['Estudo', 'Study']
const featuredProjects: Project[] = [
  {
    name: 'Neoenergia', stack: 'Python · Power Automate · Teams',
    status: ['Experiência profissional', 'Professional experience'],
    text: ['Criei um painel operacional e automatizei a consolidação de dados, o cálculo de indicadores e o envio de relatórios no Teams.', 'I built an operations dashboard and automated data consolidation, metric calculations and report delivery in Teams.'],
  },
  {
    name: 'ANS', repo: 'ans-data-pipeline', stack: 'Python', status: development,
    text: ['Identifica os trimestres mais recentes para baixar dados financeiros da ANS.', 'Finds recent quarters to download financial data from Brazil’s health insurance regulator.'],
  },
  {
    name: 'Boltz-1', stack: 'Python · PyTorch · gemmi',
    status: ['Pesquisa · 2026', 'Research · 2026'],
    text: ['Contribuí na preparação de estruturas e na avaliação de previsões de complexos MHC–peptídeo no NEMPA/UFBA.', 'I helped prepare structures and evaluate MHC–peptide complex predictions at NEMPA/UFBA.'],
  },
  {
    name: 'FinanceAI', repo: 'FinanceAi', stack: 'Python · Django REST · IA / AI',
    status: ['Protótipo', 'Prototype'],
    text: ['Organiza transações por categoria e usa IA para analisar padrões de gastos pessoais.', 'Groups transactions by category and uses AI to analyze personal spending patterns.'],
  },
  {
    name: 'Blogs API', repo: 'blogs-api', stack: 'Node.js · Express · Sequelize', status: study,
    text: ['API para criar, editar e remover publicações de blog e organizá-las por categoria.', 'API to create, edit, delete and categorize blog posts.'],
  },
  {
    name: 'POO-RPG', repo: 'POO-RPG', stack: 'TypeScript', status: study,
    text: ['Modelagem de personagens e monstros de RPG com programação orientada a objetos.', 'Object-oriented models of RPG characters and monsters.'],
  },
]

const otherProjects: Project[] = [
  {
    name: 'DoYou', repo: 'DoYou', stack: 'PHP · MySQL · JavaScript', status: study,
    text: ['Controle financeiro com registro de movimentações e gráficos.', 'Personal finance tracker with transaction records and charts.'],
  },
  {
    name: 'API Smith', repo: 'api-smith', stack: 'TypeScript · Express · MySQL', status: study,
    text: ['API com rotas para produtos, usuários e pedidos.', 'API with product, user and order routes.'],
  },
  {
    name: 'Book Scanner', repo: 'book-scanner2', stack: 'Python · OCR',
    status: ['Experimental', 'Experimental'],
    text: ['Separa páginas duplas, recorta margens e corrige a inclinação para reconhecimento de texto.', 'Splits facing pages, crops margins and corrects skew for text recognition.'],
  },
  {
    name: 'Solar System', repo: 'Solar-System', stack: 'React · JavaScript', status: study,
    text: ['Catálogo visual dos planetas do Sistema Solar e de missões espaciais.', 'A visual catalog of planets in the Solar System and space missions.'],
  },
]

const personalProjects: Project[] = [
  {
    name: 'NeoDeep', repo: 'Neodeep', stack: 'Godot · GDScript',
    status: development,
    text: ['Jogo 2D de exploração lateral com sistemas de combate, criação de itens e construção de bases.', 'A side-view 2D sandbox with combat, crafting and base building.'],
  },
  {
    name: 'Gerador de Personagens 2D', stack: '2D · Sprites', status: development,
    text: ['Editor de rigs para articular personagens e exportar sprites.', 'A rig editor for posing characters and exporting sprites.'],
  },
  {
    name: 'PixelAI', stack: 'LoRA · Sprites', status: ['Pesquisa', 'Research'],
    text: ['Curadoria de sprites com licenças livres e experimentos com prompts e treinamento LoRA.', 'Curating openly licensed sprites and testing prompts and LoRA training.'],
  },
  {
    name: 'Nori', stack: 'Blender · 3D → 2D', status: ['Experimental', 'Experimental'],
    text: ['Reconstrução de um personagem editável a partir de referências, com rig e testes de exportação de sprites.', 'Rebuilding an editable character from references, rigging it and testing sprite exports.'],
  },
]

export default function DisplayProjects({ lang, featured = false, personal = false }: {
  lang: Lang
  featured?: boolean
  personal?: boolean
}) {
  const i = lang === 'pt' ? 0 : 1
  const projects = featured ? featuredProjects : personal ? personalProjects : otherProjects
  const images: Record<string, string> = previews
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map(({ name, repo, status, stack, text }) => {
        const demo = demos.find(item => item.repo === repo)
        const image = repo && images[repo]
        return (
          <article key={name} className="project-card flex min-w-0 flex-col border border-gray">
            {demo && image ? (
              <Image src={image} alt={i ? name + ' homepage' : 'Página inicial de ' + name}
                width={1280} height={720} unoptimized className="w-full border-b border-gray" />
            ) : <ProjectVisual name={name} lang={lang} />}
            <div className="flex grow flex-col gap-3 p-4">
              <p className="text-sm text-primary">{status[i]}</p>
              <h3 className="text-xl text-white">{name}</h3>
              <p>{text[i]}</p>
              <p className="mt-auto pt-2 text-sm">{stack}</p>
            </div>
            {repo && (
              <div className="flex flex-wrap gap-4 border-t border-gray p-4 text-white">
                <a className="hover:text-primary" href={'https://github.com/Ikarosv/' + repo}>
                  GitHub ↗<span className="sr-only"> {name}</span>
                </a>
                {demo && image && <a className="hover:text-primary" href={demo.url}>Demo ↗</a>}
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
