import aboutData from '../data/about.json'
import socialsData from '../data/socials.json'
import type { About, Social } from '../types'

export function useAbout(): About {
  return {
    ...aboutData,
    avatar: `${import.meta.env.BASE_URL}${aboutData.avatar.replace(/^\//, '')}`,
    coverImage: `${import.meta.env.BASE_URL}${aboutData.coverImage.replace(/^\//, '')}`,
  } as About
}

export function useSocials(): Social[] {
  return socialsData as Social[]
}
