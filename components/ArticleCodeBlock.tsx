'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

export function ArticleCodeBlock({ children, language }: { children: ReactNode; language: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const pre = useRef<HTMLPreElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyCode() {
    const code = pre.current?.textContent
    if (code == null) return
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(code.replace(/\n$/, ''))
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    timer.current = setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-md">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs text-zinc-400">
        <span>{language || 'text'}</span>
        <button
          type="button"
          onClick={copyCode}
          aria-label="Copy code"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-zinc-300 hover:bg-zinc-800 hover:text-white"
        >
          {status === 'copied' ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{status === 'error' ? 'Copy failed' : status === 'copied' ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre ref={pre} className="overflow-x-auto p-4 text-xs leading-relaxed sm:text-sm">{children}</pre>
    </div>
  )
}
