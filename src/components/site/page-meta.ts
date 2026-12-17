import { useEffect } from 'react'

/** Keeps the document title and description in sync on client-side navigation (crawlers get static tags at build time). */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const prevDescription = meta?.content
    document.title = title
    if (meta && description) meta.content = description
    return () => {
      document.title = prevTitle
      if (meta && prevDescription !== undefined) meta.content = prevDescription
    }
  }, [title, description])
}
