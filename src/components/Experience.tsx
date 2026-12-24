import type { Lang } from '../../public/translations'
import Title from './Title'

export default function Experience({ lang }: { lang: Lang }) {
  const pt = lang === 'pt'
  return (
    <section className="mt-16 space-y-6">
      <Title lineWidth="max-w-48">{pt ? 'experiência' : 'experience'}</Title>
      <article className="space-y-3 border-l border-primary pl-5">
        <h3 className="text-xl text-white">
          Neoenergia · {pt ? 'Jovem aprendiz' : 'Apprentice'}
        </h3>
        <p>{pt
          ? 'Desenvolvi um painel de indicadores operacionais e automatizei a atualização dos dados com Python. Com Power Automate, reuni dados recebidos por e-mail, calculei indicadores e automatizei o envio de relatórios pelo Teams.'
          : 'I built an operations dashboard and automated data updates with Python. With Power Automate, I consolidated incoming email data, calculated metrics and automated report delivery in Teams.'}</p>
        <p>{pt
          ? 'Integrei Excel, SAP e SharePoint para acompanhar demandas e automatizei o arquivamento das bases para análises futuras. Estou desenvolvendo uma automação para organizar canais e permissões no Teams por função.'
          : 'I connected Excel, SAP and SharePoint to track requests and automated data archiving for later analysis. I’m working on automating Teams channel management and role-based permissions.'}</p>
      </article>
      <Title lineWidth="max-w-48">{pt ? 'formação' : 'education'}</Title>
      <article className="space-y-3 border-l border-primary pl-5">
        <h3 className="text-xl text-white">UFBA · Salvador, BA</h3>
        <p>{pt
          ? 'Bacharelado Interdisciplinar em Ciência e Tecnologia · finalizando o 4º semestre. Inglês escrito.'
          : 'Interdisciplinary Bachelor’s program in Science and Technology · finishing my fourth semester. Written English.'}</p>
        <h4 className="text-white">NEMPA/UFBA × Kozakov Lab, UT Austin · {pt ? 'mar–ago' : 'Mar–Aug'} 2026</h4>
        <p>{pt
          ? 'No projeto de ajuste fino do Boltz-1 para prever estruturas de complexos MHC–peptídeo, trabalhei na preparação dos dados e na avaliação das previsões. Usei Python e gemmi para tratar e alinhar estruturas e identificar contatos 3D. Preparei tensores, acompanhei experimentos em um cluster com GPUs A100 pelo W&B e usei DockQ e pLDDT na avaliação.'
          : 'In a project fine-tuning Boltz-1 to predict MHC–peptide complex structures, I worked on data preparation and prediction evaluation. I used Python and gemmi to clean and align structures and identify 3D contacts. I prepared tensors, tracked experiments on an A100 GPU cluster with W&B and used DockQ and pLDDT for evaluation.'}</p>
      </article>
      <h3 className="text-xl text-white">{pt ? 'Formação complementar' : 'Additional training'}</h3>
      <ol className="grid gap-6 border-l border-primary pl-5">
        <li>
          <h4 className="text-white">Conecta e Capacita · IFBA / CEPEDI</h4>
          <p>{pt ? 'Desenvolvimento de Software em Python' : 'Software Development in Python'}</p>
          <p className="text-sm text-primary">{pt ? '02/09/2025 – 19/03/2026' : '2 Sep 2025 – 19 Mar 2026'} · 144 h</p>
          <p className="mt-2">{pt
            ? 'Extensão em desenvolvimento back-end com Python, POO, bancos de dados, padrões de projeto, serviços web, Django e Git.'
            : 'Back-end extension course covering Python, OOP, databases, design patterns, web services, Django and Git.'}</p>
        </li>
        <li>
          <h4 className="text-white">Trybe</h4>
          <p>{pt ? 'Desenvolvimento Web Full-Stack' : 'Full-Stack Web Development'}</p>
          <p className="text-sm text-primary">{pt ? 'Concluído em agosto de 2023' : 'Completed in August 2023'}</p>
        </li>
        <li>
          <h4 className="text-white">SENAC Bahia</h4>
          <p>{pt ? 'Curso FIC Programador Web' : 'Web Programmer · FIC course'}</p>
          <p className="text-sm text-primary">{pt ? '08/11/2021 – 17/03/2022' : '8 Nov 2021 – 17 Mar 2022'} · 240 h</p>
          <p className="mt-2">{pt
            ? 'Front-end, back-end com PHP, projeto integrador e publicação de aplicações web.'
            : 'Front-end, PHP back-end, an integrated project and web deployment.'}</p>
        </li>
      </ol>
    </section>
  )
}
