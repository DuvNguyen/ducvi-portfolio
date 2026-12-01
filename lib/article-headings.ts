import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'

const markdown = unified().use(remarkParse).use(remarkGfm).freeze()

type HeadingNode = Extract<ReturnType<typeof markdown.parse>['children'][number], { type: 'heading' }>
type HeadingContent = HeadingNode['children'][number]

export interface ArticleHeading {
  id: string
  title: string
  offset: number
}

function headingText(node: HeadingContent): string {
  if ('children' in node) return node.children.map(headingText).join('')
  if ('alt' in node) return node.alt ?? ''
  if (node.type === 'break') return ' '
  return node.type !== 'html' && 'value' in node ? node.value : ''
}

export function getArticleHeadings(content: string): ArticleHeading[] {
  const headings: ArticleHeading[] = []
  const used = new Set(['related-posts'])

  for (const node of markdown.parse(content).children) {
    if (node.type !== 'heading' || node.depth !== 2) continue
    const offset = node.position?.start.offset
    const title = node.children.map(headingText).join('').replace(/\s+/g, ' ').trim()
    if (offset === undefined || !title) continue

    const base = title.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section'
    let id = base
    for (let suffix = 2; used.has(id); suffix++) id = `${base}-${suffix}`
    used.add(id)
    headings.push({ id, offset, title })
  }

  return headings
}
