export type Page = 'dashboard' | 'create' | 'references' | 'projects' | 'templates' | 'settings'

export type SlideRole = 'cover' | 'content' | 'conclusion' | 'cta'

export type Slide = {
  id: string
  order: number
  role: SlideRole
  title: string
  body: string
  background: string
  accent: string
  eyebrow?: string
}

export type CarouselProject = {
  id: string
  name: string
  topic: string
  updatedAt: string
  slideCount: number
  slides: Slide[]
}

export type ReferencePost = {
  id: string
  username: string
  caption: string
  type: 'IMAGE' | 'CAROUSEL_ALBUM' | 'VIDEO'
  likes: string
  gradient: string
}
