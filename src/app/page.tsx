import ContactCard from '@/components/ContactCard'
import Hero from '@/components/Home'
import getLanguage from '@/utils/getLanguage'
import translations from '../../public/translations'
import Image from 'next/image'
import Title from '@/components/Title'
import Link from 'next/link'
import Skills from '@/components/Skills'
import Retangle from '@/components/Retangle'
import DotGroup from '@/components/DotGroup'
import DisplayProjects from '@/components/DisplayProjects'

export default async function Home() {
  const lang = await getLanguage()

  const {
    quote,
    pinneds,
    viewAll,
    skills,
    aboutMe,
    aboutMeContent,
    readMore,
    contact,
    contactContent,
    messageMe,
  } = translations[lang]
  return (
    <div className="px-3 md:px-0">
      <Hero />
      <figure className="mt-28 mb-[8.56rem] border w-fit border-solid border-gray relative mx-auto -z-10 text-white">
        <Image
          src="/icons/quotes.svg"
          width={25.47}
          height={20.7}
          alt=""
          className="w-fit h-fit absolute px-2 py-1 -top-[0.875rem] left-[0.6875rem] bg-dark"
        />
        <blockquote className="text-2xl p-8 font-medium">{quote}</blockquote>
        <Image
          src="/icons/quotes.svg"
          width={25.47}
          height={20.7}
          alt=""
          className="w-fit h-fit absolute px-2 py-1 right-[1.033rem] -bottom-[0.8565rem] bg-dark z-10"
        />
        <figcaption className="text-2xl absolute -right-px font-normal border border-solid border-gray p-4">
          - Dr. Who
        </figcaption>
        <Retangle position="top-0 -right-56" />
      </figure>
      <section className="relative">
        <Retangle
          className="w-[9.6875rem] h-[9.6875rem]"
          position="top-[16.875rem] -right-56"
        />
        <div className="flex flex-wrap sm:flex-nowrap justify-between items-center w-full">
          <Title lineWidth="max-w-[31rem]">{pinneds}</Title>
          <Link
            href="/projects"
            className="text-base p-1 font-medium text-white cursor-pointer hover:text-gray min-w-fit sm:ml-4"
          >
            {viewAll}
          </Link>
        </div>
        <div className="flex flex-wrap gap-4 mt-12 justify-center">
          <div className="grid grid-rows-5 grid-cols-2 w-[1.575rem] gap-3 absolute top-8 -left-12">
            <DotGroup width={2} />
          </div>
          <DisplayProjects lang={lang} featured />
        </div>
      </section>
      <section className="mt-[6.625rem] relative">
        <div className="flex flex-wrap sm:flex-nowrap justify-between items-center w-full">
          <Title lineWidth="max-w-[15rem]">{skills}</Title>
        </div>
        <div className="flex flex-col justify-center md:justify-between md:flex-row">
          <div className="w-full md:w-[21.8125rem] h-[17.625rem] relative mt-3">
            <div className="grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute top-[2.38rem]">
              <DotGroup />
            </div>
            <div className="grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-3 absolute top-[8.9375rem] left-[11.0625rem]">
              <DotGroup />
            </div>
            <Retangle
              position="right-9"
              className="w-[5.375rem] h-[5.375rem] block"
            />
            <Retangle
              position="bottom-[2.3125rem] right-0"
              className="w-[3.25rem] h-[3.25rem] block"
            />
            <Image
              src="/IOutlined.png"
              alt="I maiúsculo"
              width="90"
              height="90"
              className="absolute bottom-0 left-[0.9375rem]"
            />
          </div>
          <Skills lang={lang} />
        </div>
      </section>
      <section className="mt-[6.625rem] relative">
        <div className="flex flex-wrap sm:flex-nowrap justify-between items-center w-full">
          <Title lineWidth="max-w-[20rem]">{aboutMe}</Title>
        </div>
        <div className="hidden grid-rows-5 grid-cols-5 w-[3.9375rem] gap-5 absolute top-60 -right-36 md:grid">
          <DotGroup />
        </div>
        <Retangle
          position="top-20 -left-60"
          className="w-[9.5rem] h-[9.5rem] block"
        />
        <div className="flex flex-wrap md:flex-nowrap gap-2 items-center justify-between">
          <div className="flex flex-col gap-7">
            <p
              className="text-base font-normal max-w-[31rem]"
              dangerouslySetInnerHTML={{ __html: aboutMeContent }}
            ></p>
            <Link className="action" href="/about">{readMore}</Link>
          </div>
          <Image
            src="/ikaro.png"
            alt="Ikaro"
            width="343"
            height="390"
            className="border-b border-b-primary border-solid"
          />
        </div>
      </section>

      <section className="mt-[6.625rem] relative">
        <div className="flex flex-wrap sm:flex-nowrap justify-between items-center w-full">
          <Title lineWidth="max-w-[8rem]">{contact}</Title>
        </div>
        <div className="grid grid-rows-5 grid-cols-5 w-[3.9375rem] gap-5 absolute top-20 -left-52">
          <DotGroup />
        </div>
        <div className="flex flex-wrap md:flex-nowrap mt-10 gap-8 items-center justify-between">
          <p className="flex-shrink">{contactContent}</p>
          <ContactCard label={messageMe} />
        </div>
      </section>
    </div>
  )
}
