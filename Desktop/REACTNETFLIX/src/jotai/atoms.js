import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export const languageAtoms = 
atomWithStorage ("language", "id")