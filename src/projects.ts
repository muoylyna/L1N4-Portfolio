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
  {
    id: '01',
    accent: 'violet',
    title: {
      en: 'Student Management System',
      km: 'ប្រព័ន្ធគ្រប់គ្រងសិស្ស',
    },
    description: {
      en: 'A system that helps manage student information, academic records, and student data efficiently in one place.',
      km: 'ប្រព័ន្ធដែលជួយគ្រប់គ្រងព័ត៌មានសិស្ស កំណត់ត្រាសិក្សា និងទិន្នន័យសិស្សប្រកបដោយប្រសិទ្ធភាពនៅកន្លែងតែមួយ។',
    },
    category: {
      en: 'Web App',
      km: 'កម្មវិធីគេហទំព័រ',
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
]
