import React from 'react'
import NameLogo from '../NameLogo'
import getLanguage from '@/utils/getLanguage'
import translations from '../../../public/translations'
import Media from '../Media'

export default async function Footer() {
  const lang = await getLanguage()
  const { fullStackWebDeveloper, media } = translations[lang]
  return (
    <footer className="border-t border-gray py-8 md:mt-28 mt-16">
      <div className="flex flex-col gap-8 max-w-7xl mx-auto md:px-16 xl:px-[10.69rem] px-3 items-start">
        <div className="flex flex-wrap md:flex-nowrap gap-4 md:gap-0 w-full">
          <div className="flex flex-col gap-2 flex-grow min-w-0">
            <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
              <NameLogo />
              <a
                href="mailto:ikarovieiraa@gmail.com"
                className="text-gray inline-block text-sm sm:text-base"
              >
                ikarovieiraa@gmail.com
              </a>
            </div>
            <p className="text-white">{fullStackWebDeveloper}</p>
          </div>
          <div className="flex flex-col">
            <h3 className="whitespace-nowrap font-semibold text-white capitalize text-lg">
              {media}
            </h3>
            <div className="flex gap-1">
              <Media />
            </div>
          </div>
        </div>
        <span className="text-sm">© Copyright {new Date().getFullYear()}. {lang === 'pt' ? 'Feito por Ikaro' : 'Made by Ikaro'}</span>
      </div>
    </footer>
  )
}
