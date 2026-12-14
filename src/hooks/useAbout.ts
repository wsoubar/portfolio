import { englishAbout, englishEducation, englishExperience } from '../data/about.en-US'
import { useLocale } from '../i18n/locale'
import aboutData from '../data/about.json'
import socialsData from '../data/socials.json'
import type { About, Social } from '../types'

export function useAbout(): About {
  const { locale } = useLocale()
  const localized = locale === 'en-US' ? {
    ...englishAbout,
    experience: aboutData.experience.map((entry) => ({ ...entry, ...englishExperience[entry.company] })),
    education: aboutData.education.map((entry) => ({ ...entry, ...englishEducation[entry.degree] })),
  } : {}
  return {
    ...aboutData,
    ...localized,
    avatar: `${import.meta.env.BASE_URL}${aboutData.avatar.replace(/^\//, '')}`,
    coverImage: `${import.meta.env.BASE_URL}${aboutData.coverImage.replace(/^\//, '')}`,
  } as About
}

export function useSocials(): Social[] {
  return socialsData as Social[]
}
