import type { SiteContent } from './types'

let loaded: SiteContent | null = null

export function getSite(): SiteContent {
  if (!loaded) throw new Error('Content not loaded yet')
  return loaded
}

/** @deprecated use getSite() — kept for existing call sites during render */
export const site: SiteContent = new Proxy({} as SiteContent, {
  get(_target, prop, receiver) {
    return Reflect.get(getSite(), prop, receiver)
  },
})

export async function loadContent(): Promise<SiteContent> {
  const url = new URL('content/kiosk.json', window.location.href)
  url.searchParams.set('v', Date.now().toString())
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to load content (${res.status})`)
  loaded = (await res.json()) as SiteContent
  return loaded
}

export function getPage(id: string) {
  return getSite().pages.find((p) => p.id === id)
}

export function getSection(id: string) {
  return getSite().sections.find((s) => s.id === id)
}
