'use client'

import dynamic from 'next/dynamic'
import { useCallback, useRef, useState, type ChangeEvent } from 'react'
import { set, unset, type TextInputProps } from 'sanity'
import styles from './ArticleEditor.module.css'

const VisualArticleEditor = dynamic(() => import('./VisualArticleEditor'), {
  ssr: false,
  loading: () => <p className={styles.notice} role="status">Loading editor…</p>,
})

export function ArticleContentInput(props: TextInputProps) {
  const [mode, setMode] = useState<'visual' | 'markdown'>('visual')
  const [importFile, setImportFile] = useState<{ name: string; content: string } | null>(null)
  const [error, setError] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)
  const { elementProps, onChange, readOnly, value } = props

  const saveMarkdown = useCallback((markdown: string) => {
    if (!readOnly) onChange(markdown ? set(markdown) : unset())
  }, [onChange, readOnly])

  async function readMarkdown(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return
    setError('')
    setImportFile(null)
    try {
      const content = await file.text()
      if (!content.trim()) {
        setError('The selected Markdown file is empty.')
        return
      }
      setImportFile({ name: file.name, content })
    } catch {
      setError('The Markdown file could not be read.')
    }
  }

  return (
    <div className={styles.editor}>
      <div className={styles.header}>
        <div className={styles.modes} role="group" aria-label="Article editing mode">
          <button type="button" aria-pressed={mode === 'visual'} onClick={() => setMode('visual')}>Visual</button>
          <button type="button" aria-pressed={mode === 'markdown'} onClick={() => setMode('markdown')}>Markdown</button>
        </div>
        {mode === 'markdown' && !readOnly && (
          <>
            <button type="button" onClick={() => fileInput.current?.click()}>Import .md</button>
            <input type="file" ref={fileInput} accept=".md,.markdown,text/markdown" onChange={readMarkdown} hidden />
          </>
        )}
      </div>
      {mode === 'visual' ? (
        <VisualArticleEditor
          markdown={value ?? ''}
          readOnly={Boolean(readOnly)}
          elementProps={elementProps}
          saveMarkdown={saveMarkdown}
          openMarkdown={() => setMode('markdown')}
        />
      ) : (
        <div className={styles.source}>
          {error && <p className={styles.notice} role="alert">{error}</p>}
          {importFile && !readOnly && (
            <div className={styles.importNotice}>
              <span>{value ? `Replace the article with ${importFile.name}?` : `Import ${importFile.name}?`}</span>
              <button type="button" className={styles.active} onClick={() => {
                saveMarkdown(importFile.content)
                setImportFile(null)
              }}>{value ? 'Replace content' : 'Import file'}</button>
              <button type="button" onClick={() => setImportFile(null)}>Cancel</button>
            </div>
          )}
          {props.renderDefault(props)}
        </div>
      )}
    </div>
  )
}
