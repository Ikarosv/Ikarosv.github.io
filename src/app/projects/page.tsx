import React from 'react'
import translations from '../../../public/translations'
import Title from '@/components/Title'
import DisplayProjects from '@/components/DisplayProjects'
import capitalizeFirstLetter from '@/utils/capitalizeFirstLetter'
import getLanguage from '@/utils/getLanguage'
import { Metadata } from 'next'
import Retangle from '@/components/Retangle'
import DotGroup from '@/components/DotGroup'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLanguage()
  const { projects } = translations[lang]

  return {
    title: `Ikaro Vieira | ${capitalizeFirstLetter(projects)}`,
  }
}

export default async function Project() {
  const lang = await getLanguage()
  const { projects, listOfMyProjects, pinneds, allProjects } =
    translations[lang]

  return (
    <section className="px-3 md:px-0 relative">
      <h1 className="text-white font-bold text-[2rem]">
        <span className="text-primary">/</span>
        {projects}
      </h1>
      <p>{listOfMyProjects}</p>
      <Retangle
        className="w-[5rem] h-[5rem]"
        position="top-[16.875rem] -left-56"
      />
      <div className="mt-12 relative">
        <Retangle
          className="w-[9.6875rem] h-[9.6875rem]"
          position="top-[16.875rem] -right-56"
        />
        <div className="grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute top-96 -left-44">
          <DotGroup />
        </div>
        <Title lineWidth="max-w-[15rem]">{pinneds}</Title>
        <section className="flex flex-wrap gap-4 mt-12 justify-center">
          <DisplayProjects lang={lang} featured />
        </section>
      </div>
      <div className="mt-12 relative">
        <Retangle
          className="w-[9.6875rem] h-[9.6875rem]"
          position="top-[16.875rem] -right-56"
        />
        <Retangle
          className="w-[9.6875rem] h-[9.6875rem]"
          position="top-1/3 -left-56"
        />
        <Retangle
          className="w-[9.6875rem] h-[9.6875rem]"
          position="bottom-1/4 -right-56"
        />
        <div className="hidden md:grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute top-96 -left-44">
          <DotGroup />
        </div>
        <div className="hidden md:grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute top-1/3 -right-40">
          <DotGroup />
        </div>
        <div className="hidden md:grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute bottom-0 -left-36">
          <DotGroup />
        </div>
        <div className="hidden md:grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute bottom-1/2 -left-36">
          <DotGroup />
        </div>
        <Title lineWidth="max-w-[8rem]">{allProjects}</Title>
        <section className="flex flex-wrap gap-4 mt-12 justify-center">
          <DisplayProjects lang={lang} />
        </section>
        <div className="mt-12 mb-8">
          <Title>{lang === 'pt' ? 'projetos pessoais' : 'personal projects'}</Title>
        </div>
        <DisplayProjects lang={lang} personal />
        <a className="action mt-8" href="https://github.com/Ikarosv?tab=repositories">
          {lang === 'pt' ? 'Ver repositórios no GitHub' : 'Browse repositories on GitHub'} ↗
        </a>
      </div>
    </section>
  )
}
