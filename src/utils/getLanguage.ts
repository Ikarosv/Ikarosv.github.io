import { cookies } from 'next/headers'

export default async function getLanguage(): Promise<"en" | "pt"> {
  return (await cookies()).get('LANG')?.value === 'en' ? 'en' : 'pt'
}
