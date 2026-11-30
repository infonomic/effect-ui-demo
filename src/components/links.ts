import type { Section } from '../site.ts'

export const sections: ReadonlyArray<{ readonly id: Section; readonly label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'kit', label: 'Kit' },
]
