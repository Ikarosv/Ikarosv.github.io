import ContactCard from '@/components/ContactCard'
import getLanguage from '@/utils/getLanguage'
import React from 'react'
import translations from '../../../public/translations'
import SendEmail from '@/components/SendEmail'
import capitalizeFirstLetter from '@/utils/capitalizeFirstLetter'
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLanguage()
  const { contact } = translations[lang]

  return {
    title: `Ikaro Vieira | ${capitalizeFirstLetter(contact)}`,
  }
}

export default async function Contact() {
  const lang = await getLanguage()
  const { contact, talkToMe, contactContent, messageMe } = translations[lang]
  return (
    <section className="px-3 md:px-0">
      <h1 className="text-white font-bold text-[2rem]">
        <span className="text-primary">/</span>
        {contact}
      </h1>
      <p>{talkToMe}</p>
      <div className="mt-4 flex flex-wrap md:flex-nowrap gap-8 items-center justify-between">
        <p className="flex-shrink">{contactContent}</p>
        <ContactCard label={messageMe} />
      </div>
      <SendEmail lang={lang} />
    </section>
  )
}
