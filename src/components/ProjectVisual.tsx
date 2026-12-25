import Image from 'next/image'
import type { Lang } from '../../public/translations'

type Flow = [string, string, string]
const flows: Record<string, [Flow, Flow]> = {
  Neoenergia: [['E-mail', 'Indicadores', 'Teams'], ['Email', 'Metrics', 'Teams']],
  ANS: [['ANS', 'Trimestres', 'Arquivos'], ['ANS', 'Quarters', 'Files']],
  'Boltz-1': [['Estruturas', 'Ajuste fino', 'Avaliação'], ['Structures', 'Fine-tuning', 'Evaluation']],
  'Blogs API': [['Autor', 'Artigo', 'Categoria'], ['Author', 'Post', 'Category']],
  'POO-RPG': [['Personagem', 'Ataque', 'Monstro'], ['Character', 'Attack', 'Monster']],
  'API Smith': [['Usuário', 'Pedido', 'Produtos'], ['User', 'Order', 'Products']],
  'Book Scanner': [['Páginas', 'Recorte', 'OCR'], ['Pages', 'Crop', 'OCR']],
  'Gerador de Personagens 2D': [['Rig', 'Pose', 'Sprites'], ['Rig', 'Pose', 'Sprites']],
  PixelAI: [['Sprites', 'Curadoria', 'LoRA'], ['Sprites', 'Curation', 'LoRA']],
  Nori: [['Referência', 'Rig 3D', 'Sprites'], ['Reference', '3D rig', 'Sprites']],
}

const drawings = [
  'M2 5h20v14H2z M2 5l10 8L22 5',
  'M4 20v-7h3v7z M11 20V4h3v16z M18 20V9h3v11z',
  'M2 4h20v13H9l-5 4v-4H2z M7 9h10 M7 12h6',
  'M3 6h18v15H3z M3 10h18 M8 3v5 M16 3v5',
  'M4 3h11l5 5v13H4z M15 3v6h5 M8 13h8 M8 17h6',
  'M12 6L5 17h14z M12 2a2 2 0 1 0 .1 0 M4 17a2 2 0 1 0 .1 0 M20 17a2 2 0 1 0 .1 0',
  'M3 6h18 M3 12h18 M3 18h18 M8 4v4 M16 10v4 M10 16v4',
  'M3 12l6 6L21 5',
  'M4 21a8 8 0 0 1 16 0 M16 7a4 4 0 1 0-8 0a4 4 0 1 0 8 0',
  'M2 7h8l2 2h10v12H2z M2 7V4h8l2 3',
  'M9 4L2 12l7 8 M15 4l7 8-7 8',
  'M5 2v17h17 M2 5h17v17',
  'M3 3h18v18H3z M3 15l5-5 5 5 3-3 5 5 M15 7h1',
]

const icons: Record<string, number[]> = {
  Neoenergia: [0, 1, 2], ANS: [9, 3, 4], 'Boltz-1': [5, 6, 7],
  'Blogs API': [8, 4, 9], 'POO-RPG': [8, 10, 8], 'API Smith': [8, 4, 9],
  'Book Scanner': [4, 11, 10], PixelAI: [12, 6, 5], Nori: [12, 5, 12],
}

export default function ProjectVisual({ name, lang }: { name: string; lang: Lang }) {
  const pt = lang === 'pt'
  const original = name === 'FinanceAI' ? '/finance.png' : name === 'DoYou' ? '/doyou.png' : null
  if (original) {
    return (
      <a href={original} target="_blank" rel="noreferrer" className="relative block border-b border-gray bg-[#fafafa]">
        <Image src={original} alt={name} width={600} height={338}
          className="aspect-video w-full h-auto object-contain pb-7" />
        <span className="absolute inset-x-0 bottom-0 bg-[#20242b] py-1 text-center text-xs text-white">
          {pt ? 'Diagrama de dados · Ampliar' : 'Data diagram · Enlarge'} ↗
        </span>
      </a>
    )
  }
  if (name === 'NeoDeep') {
    return (
      <figure className="flex aspect-video flex-col items-center justify-center gap-4 border-b border-gray bg-[#20242b]">
        <Image src="/player.png" alt="NeoDeep" width={192} height={72} className="w-1/2 h-auto [image-rendering:pixelated]" />
        <figcaption className="text-xs">{pt ? 'Sprites do personagem' : 'Character sprites'}</figcaption>
      </figure>
    )
  }
  const labels = flows[name]?.[pt ? 0 : 1]
  if (!labels) return null
  const symbols = icons[name] ?? [5, 8, 12]
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={(pt ? 'Diagrama de fluxo' : 'Flow diagram') + ' · ' + labels.join(' → ')}
      className="w-full border-b border-gray bg-[#20242b]">
      <text x="16" y="27" fontSize="12" letterSpacing="1.5" fill="#abb2bf">
        {pt ? 'DIAGRAMA DE FLUXO' : 'FLOW DIAGRAM'}
      </text>
      <path d="M78 89h52l-6-5m6 5-6 5m66-5h52l-6-5m6 5-6 5" fill="none" stroke="#abb2bf" />
      {labels.map((label, index) => (
        <g key={index} transform={'translate(' + (52 + 108 * index) + ' 89)'}>
          <rect x="-26" y="-26" width="52" height="52" rx="9" fill="#282c33" stroke={['#55b6c2', '#c778dd', '#98c379'][index]} />
          <path d={drawings[symbols[index]]} transform="translate(-12 -12)" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
          <text textAnchor="middle" y="53" fill="#fff" fontSize="13">{label}</text>
        </g>
      ))}
    </svg>
  )
}
