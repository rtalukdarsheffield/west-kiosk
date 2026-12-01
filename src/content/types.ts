export type PageBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'address'; lines: string[] }
  | { type: 'callout'; title?: string; text: string; tone?: 'info' | 'warn' | 'success' }
  | { type: 'image'; src: string; alt: string }
  | {
      type: 'gallery'
      images: { src: string; alt: string; caption?: string; fit?: 'cover' | 'contain' }[]
    }
  | {
      type: 'profile'
      name: string
      role: string
      photo?: string
      details: { label: string; value: string }[]
    }
  | {
      type: 'profiles'
      people: { name: string; role: string; photo?: string; details: { label: string; value: string }[] }[]
    }
  | { type: 'tiles'; items: { id: string; title: string; subtitle?: string; icon?: string }[] }
  | { type: 'prohibited'; items: { label: string; icon: string }[] }
  | { type: 'medSearch'; drugs: string[] }
  | {
      type: 'embed'
      src: string
      title: string
      /** Covers the bottom of the iframe so footer links (e.g. Powered by Qualtrics) can't be tapped */
      coverBottomPx?: number
      minHeightPx?: number
    }

export interface Page {
  id: string
  title: string
  section: string
  blocks: PageBlock[]
  prev?: string
  next?: string
}

export interface Section {
  id: string
  title: string
  subtitle?: string
  hubPageId: string
  navLabel: string
}

export interface SiteContent {
  version: string
  brand: string
  tagline: string
  homeIntro: string
  sections: Section[]
  pages: Page[]
  homeTiles: {
    id: string
    title: string
    subtitle: string
    route: string
    accent: string
    image?: string
    imageAlt?: string
    imagePosition?: 'center' | 'top' | 'bottom'
  }[]
}
