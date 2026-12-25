import translations from '../../public/translations'
import Image from 'next/image'
import DotGroup from '@/components/DotGroup'
import getLanguage from '@/utils/getLanguage'
import Link from 'next/link'

export default async function Hero() {
  const lang = await getLanguage()
  const { homeTitle, homeDescription, working, contactMe } = translations[lang]
  return (
    <section className="grid items-center gap-8 md:grid-cols-[1fr_22rem]">
      <div className="flex flex-col">
        <h1
          className="font-semibold font-fira text-3xl text-white"
          dangerouslySetInnerHTML={{ __html: homeTitle }}
        />
        <p className="text-gray font-fira my-[1.5rem]">{homeDescription}</p>
        <Link href="/contact" className="action">{contactMe}</Link>
      </div>
      <div className="flex flex-col items-center w-full max-w-[22rem] mx-auto">
        <div className="relative -z-10 w-full border-b border-primary">
          <Image
            src="/IOutlined.png"
            alt="I maiúsculo"
            width="158"
            height="243"
            className="-z-10 absolute top-1 w-auto h-[70%]"
          />
          <Image
            src="/ikaro.png"
            alt="Ikaro Vieira"
            width="1177"
            height="1337"
            priority
            className="h-auto w-full"
          />
          <div className="grid grid-rows-5 grid-cols-5 w-[5.25rem] gap-4 absolute bottom-5 right-2">
            <DotGroup />
          </div>
        </div>
        <div className="availability mt-4 flex items-center justify-center gap-2 px-2 text-sm text-center">
          <span className="size-2 shrink-0 rounded-full bg-[#98C379]" />
          <p className="text-white">{working}</p>
        </div>
      </div>
    </section>
  )
}
