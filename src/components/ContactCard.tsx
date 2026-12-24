import Image from 'next/image'

export default function ContactCard({ label }: { label: string }) {
  return (
    <aside className="card-contact w-fit max-w-full shrink-0 border border-gray p-4">
      <p className="font-semibold text-white">{label}</p>
      <a href="mailto:ikarovieiraa@gmail.com" className="mt-2 flex items-center gap-2 text-sm sm:text-base">
        <Image src="/icons/email.svg" width={24} height={24} alt="" />
        <span>ikarovieiraa@<wbr />gmail.com</span>
      </a>
    </aside>
  )
}
