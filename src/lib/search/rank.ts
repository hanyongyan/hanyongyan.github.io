import type { SearchDoc } from './docs'
import { makeExcerpt, markdownToBlocks, termPattern } from './text'

export type SearchResult = Omit<SearchDoc, 'source'> & {
  excerpt: string
  score: number
}


export function search(docs: SearchDoc[], terms: string[]) {
  return docs.map(doc => scoreDoc(doc,terms))
    .filter((result): result is SearchResult => Boolean(result))
    .sort((a,b) => b.score-a.score || b.date.localeCompare(a.date))
}

function scoreDoc({ source, ...doc }: SearchDoc, terms: string[]): SearchResult | null {
  const blocks = markdownToBlocks(source)
  const body = blocks.join('\n')
  const description = doc.description ?? ''
  const tags = doc.tags.join('\n')

  let score = 0
  for (const term of terms) {
    const pattern = termPattern([term])
    const termScore =
      (doc.title.search(pattern) >= 0 ? 12 : 0) +
      (description.search(pattern) >= 0 ? 7 : 0) +
      (tags.search(pattern) >= 0 ? 5 : 0) +
      (body.match(pattern)?.length ?? 0)
    if (termScore === 0) return null
    score += termScore
  }

  // A hand-written summary that already contains every term beats any slice of the body.
  const summarised = terms.every((term) => description.search(termPattern([term])) >= 0)
  const excerpt = summarised
    ? description
    : makeExcerpt(blocks, terms) || description || blocks[0]?.slice(0, 120) || ''

  return { ...doc, excerpt, score }
}
