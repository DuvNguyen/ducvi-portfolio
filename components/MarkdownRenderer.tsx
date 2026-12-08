import Markdown, { type Components } from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import remarkGfm from 'remark-gfm'
import type { ArticleHeading } from '@/lib/article-headings'
import { ArticleCodeBlock } from './ArticleCodeBlock'

const sanitizeSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), 'u'],
}

const highlightOptions = { plainText: ['text', 'txt', 'plaintext'] }

const components: Components = {
  a({ node: _node, href, ...props }) {
    const external = /^https?:\/\//i.test(href ?? '')
    return <a {...props} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} />
  },
  pre({ node, children }) {
    const code = node?.children[0]
    if (code?.type !== 'element' || code.tagName !== 'code') return <pre>{children}</pre>
    const classes = code.properties.className
    const language = Array.isArray(classes)
      ? classes.find((name): name is string => typeof name === 'string' && name.startsWith('language-'))?.slice(9)
      : undefined
    return <ArticleCodeBlock language={language ?? ''}>{children}</ArticleCodeBlock>
  },
  table({ children }) {
    return (
      <div className="my-6 overflow-x-auto rounded-xl border border-zinc-200">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">{children}</table>
      </div>
    )
  },
}

export function MarkdownRenderer({ content, headings }: { content: string; headings: ArticleHeading[] }) {
  const headingIds = new Map(headings.map(({ id, offset }) => [offset, id]))

  return (
    <div className="markdown-body max-w-none">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema], [rehypeHighlight, highlightOptions]]}
        components={{
          ...components,
          h2({ node, ...props }) {
            const id = headingIds.get(node?.position?.start.offset ?? -1)
            return id ? <h2 {...props} id={id} tabIndex={-1} className="scroll-mt-24" /> : <h2 {...props} />
          },
        }}
      >
        {content}
      </Markdown>
    </div>
  )
}
