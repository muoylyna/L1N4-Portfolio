export type ProjectAccent = 'violet' | 'blue' | 'cyan'
export type ProjectCopy = Partial<Record<'en' | 'km', string>>

export interface PortfolioProject {
  id: string
  accent: ProjectAccent
  title?: ProjectCopy
  description?: ProjectCopy
  category?: ProjectCopy
  /** Public asset path, such as /projects/site-preview.webp. */
  image?: string
  technologies?: string[]
  repositoryUrl?: string
  demoUrl?: string
}

export const projects: PortfolioProject[] = [
  { id: '01', accent: 'violet' },
  { id: '02', accent: 'blue' },
  { id: '03', accent: 'cyan' },
]
