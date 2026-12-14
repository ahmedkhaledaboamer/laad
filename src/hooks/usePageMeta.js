import { useEffect } from 'react'
import { OG_IMAGE, PAGES, SITE_URL } from '../data/seo'

function setTag(selector, attr, value, create) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

/** Keeps title, description, canonical and social tags in step with the current page. */
export function usePageMeta(pathname) {
  useEffect(() => {
    const page = PAGES[pathname] ?? PAGES['/']
    const url = SITE_URL + (PAGES[pathname] ? pathname : '/')
    document.title = page.title
    setTag('meta[name="description"]', 'content', page.description, { tag: 'meta', attrs: { name: 'description' } })
    setTag('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } })
    setTag('meta[property="og:title"]', 'content', page.title, { tag: 'meta', attrs: { property: 'og:title' } })
    setTag('meta[property="og:description"]', 'content', page.description, { tag: 'meta', attrs: { property: 'og:description' } })
    setTag('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } })
    setTag('meta[property="og:image"]', 'content', SITE_URL + OG_IMAGE, { tag: 'meta', attrs: { property: 'og:image' } })
  }, [pathname])
}
