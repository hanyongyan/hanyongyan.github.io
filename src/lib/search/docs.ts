// Adapted from joyehuang/blog for YongYan's static GitHub Pages site.
import { getCollection } from 'astro:content'
import type { Lang } from '@/i18n/ui'

export type SearchCollection = 'blog' | 'projects'

export type SearchDoc = {
  collection: SearchCollection
  title: string
  description?: string
  url: string
  date: string
  tags: string[]
  /** Raw markdown/MDX source. */
  source: string
}

type Entry = {
  id: string
  body?: string
  data: {
    title: string
    description?: string
    tags: string[]
    translationKey?: string
    date?: Date
    publishDate?: Date
  }
}

function toDocs(collection: SearchCollection, entries: Entry[], lang: Lang): SearchDoc[] {
  return entries.map(({ id, body, data }) => ({
    collection,
    title: data.title,
    description: data.description,
    // en 集合的路由用 translationKey（.en 文件名 slug 化后不是合法路由）
    url:
      lang === 'en'
        ? `/en/${collection}/${encodeURI(data.translationKey!)}`
        : `/${collection}/${encodeURI(id)}`,
    date: (data.publishDate ?? data.date)!.toISOString().slice(0, 10),
    tags: data.tags,
    source: body ?? ''
  }))
}

export async function getSearchDocs(lang: Lang): Promise<SearchDoc[]> {
  const blog = await getCollection('blog', ({data}) => !data.draft)
  const projects = await getCollection('projects', ({data}) => !data.draft)
  return [...toDocs('blog', blog, lang), ...toDocs('projects', projects, lang)]
}
