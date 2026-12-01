'use client'

import { type Editor } from '@tiptap/core'
import { TableKit } from '@tiptap/extension-table'
import { Markdown } from '@tiptap/markdown'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import {
  Bold, Braces, Code, Italic, Link2, List, ListOrdered, Quote, Redo2, Strikethrough,
  Table2, Underline, Undo2, type LucideIcon,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import type { TextInputProps } from 'sanity'
import { unified } from 'unified'
import styles from './ArticleEditor.module.css'

const extensions = [
  StarterKit.configure({ link: { autolink: false, openOnClick: false } }),
  TableKit.configure({ table: { renderWrapper: true } }),
  Markdown.configure({ markedOptions: { gfm: true } }),
]
const markdownParser = unified().use(remarkParse).use(remarkGfm).freeze()

function markdownStructure(value: string) {
  return JSON.stringify(markdownParser.parse(value), (key, entry) => key === 'position' ? undefined : entry)
}

function canRoundTrip(editor: Editor, source: string) {
  try {
    const parsed = editor.markdown?.parse(source)
    const serialized = parsed && editor.markdown?.serialize(parsed)
    return serialized !== undefined && markdownStructure(source) === markdownStructure(serialized)
  } catch {
    return false
  }
}

interface ToolProps {
  icon: LucideIcon
  label: string
  command: () => void
  active?: boolean
  disabled?: boolean
}

function Tool({ icon: Icon, label, command, active, disabled }: ToolProps) {
  return (
    <button
      type="button"
      className={styles.tool}
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={command}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  )
}

function ArticleToolbar({ editor }: { editor: Editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      level: editor.getAttributes('heading').level as number | undefined,
      bold: editor.isActive('bold'),
      italic: editor.isActive('italic'),
      underline: editor.isActive('underline'),
      strike: editor.isActive('strike'),
      code: editor.isActive('code'),
      codeBlock: editor.isActive('codeBlock'),
      blockquote: editor.isActive('blockquote'),
      link: editor.isActive('link'),
      bulletList: editor.isActive('bulletList'),
      orderedList: editor.isActive('orderedList'),
      table: editor.isActive('table'),
      canInsertTable: editor.can().insertTable({ rows: 3, cols: 3, withHeaderRow: true }),
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  })
  const [linkEditor, setLinkEditor] = useState<{ url: string; error: boolean } | null>(null)

  function applyLink(event: FormEvent) {
    event.preventDefault()
    if (!linkEditor) return
    const entered = linkEditor.url.trim()
    const href = /^www\./i.test(entered) ? `https://${entered}` : entered
    if (!/^(https?:\/\/[^\s/]+\S*|mailto:\S+|tel:\S+|\/(?!\/)\S*|#\S+)$/i.test(href)) {
      setLinkEditor({ ...linkEditor, error: true })
      return
    }
    const chain = editor.chain().focus().extendMarkRange('link')
    if (editor.state.selection.empty && !editor.isActive('link')) {
      chain.insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] }).run()
    } else {
      chain.setLink({ href }).run()
    }
    setLinkEditor(null)
  }

  return (
    <>
      <div className={styles.toolbar} role="group" aria-label="Article formatting">
        <select aria-label="Paragraph style" value={state.level ?? 'paragraph'} onChange={(event) => {
          const value = event.currentTarget.value
          const chain = editor.chain().focus()
          if (value === 'paragraph') chain.setParagraph().run()
          else chain.setHeading({ level: Number(value) as 1 | 2 | 3 | 4 | 5 | 6 }).run()
        }}>
          <option value="paragraph">Paragraph</option>
          {[1, 2, 3, 4, 5, 6].map((level) => <option key={level} value={level}>Heading {level}</option>)}
        </select>
        <div className={styles.toolGroup}>
          <Tool icon={Bold} label="Bold" active={state.bold} command={() => editor.chain().focus().toggleBold().run()} />
          <Tool icon={Italic} label="Italic" active={state.italic} command={() => editor.chain().focus().toggleItalic().run()} />
          <Tool icon={Underline} label="Underline" active={state.underline} command={() => editor.chain().focus().toggleUnderline().run()} />
          <Tool icon={Strikethrough} label="Strikethrough" active={state.strike} command={() => editor.chain().focus().toggleStrike().run()} />
          <Tool icon={Link2} label="Link" active={state.link} command={() => setLinkEditor(linkEditor ? null : { url: editor.getAttributes('link').href ?? '', error: false })} />
        </div>
        <div className={styles.toolGroup}>
          <Tool icon={List} label="Bullet list" active={state.bulletList} command={() => editor.chain().focus().toggleBulletList().run()} />
          <Tool icon={ListOrdered} label="Numbered list" active={state.orderedList} command={() => editor.chain().focus().toggleOrderedList().run()} />
          <Tool icon={Quote} label="Block quote" active={state.blockquote} command={() => editor.chain().focus().toggleBlockquote().run()} />
          <Tool icon={Code} label="Inline code" active={state.code} command={() => editor.chain().focus().toggleCode().run()} />
          <Tool icon={Braces} label="Code block" active={state.codeBlock} command={() => editor.chain().focus().toggleCodeBlock().run()} />
          <Tool icon={Table2} label="Insert table" disabled={state.table || !state.canInsertTable} command={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} />
        </div>
        <div className={styles.toolGroup}>
          <Tool icon={Undo2} label="Undo" disabled={!state.canUndo} command={() => editor.chain().focus().undo().run()} />
          <Tool icon={Redo2} label="Redo" disabled={!state.canRedo} command={() => editor.chain().focus().redo().run()} />
        </div>
      </div>
      {linkEditor && (
        <div className={styles.contextBar} role="group" aria-label="Edit link">
          <input
            autoFocus
            type="text"
            aria-label="Link URL"
            aria-invalid={linkEditor.error}
            placeholder="https://example.com or /blog/article"
            value={linkEditor.url}
            onChange={(event) => setLinkEditor({ url: event.target.value, error: false })}
            onKeyDown={(event) => {
              if (event.key === 'Enter') applyLink(event)
              if (event.key === 'Escape') {
                event.stopPropagation()
                setLinkEditor(null)
                editor.commands.focus()
              }
            }}
          />
          <button type="button" onClick={applyLink}>Apply link</button>
          {state.link && <button type="button" onClick={() => {
            editor.chain().focus().extendMarkRange('link').unsetLink().run()
            setLinkEditor(null)
          }}>Remove link</button>}
          <button type="button" onClick={() => { setLinkEditor(null); editor.commands.focus() }}>Cancel</button>
          {linkEditor.error && <span role="alert">Enter a valid link.</span>}
        </div>
      )}
      {state.table && (
        <div className={styles.contextBar} role="group" aria-label="Table editing" onMouseDown={(event) => event.preventDefault()}>
          <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()}>Add row</button>
          <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()}>Add column</button>
          <button type="button" onClick={() => editor.chain().focus().deleteRow().run()}>Delete row</button>
          <button type="button" onClick={() => editor.chain().focus().deleteColumn().run()}>Delete column</button>
          <button type="button" onClick={() => editor.chain().focus().deleteTable().run()}>Delete table</button>
        </div>
      )}
    </>
  )
}

interface VisualArticleEditorProps {
  markdown: string
  readOnly: boolean
  elementProps: TextInputProps['elementProps']
  saveMarkdown: (markdown: string) => void
  openMarkdown: () => void
}

export default function VisualArticleEditor({ markdown, readOnly, elementProps, saveMarkdown, openMarkdown }: VisualArticleEditorProps) {
  const observed = useRef(markdown)
  const pending = useRef<string[]>([])
  const editor = useEditor({
    extensions,
    content: markdown,
    contentType: 'markdown',
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
    editable: false,
    editorProps: {
      attributes: {
        id: elementProps.id,
        role: 'textbox',
        'aria-label': 'Article content',
        'aria-multiline': 'true',
        ...(elementProps['aria-describedby'] ? { 'aria-describedby': elementProps['aria-describedby'] } : {}),
      },
    },
    onUpdate({ editor }) {
      if (!editor.isEditable || readOnly) return
      const next = editor.isEmpty ? '' : editor.getMarkdown()
      if (next === (pending.current.at(-1) ?? observed.current)) return
      pending.current = [...pending.current.slice(-19), next]
      saveMarkdown(next)
    },
  })
  const canEdit = useMemo(() => editor && canRoundTrip(editor, markdown), [editor, markdown])

  useEffect(() => {
    if (!editor || observed.current === markdown) return
    observed.current = markdown
    const echo = pending.current.lastIndexOf(markdown)
    if (echo >= 0) {
      pending.current.splice(0, echo + 1)
      return
    }
    pending.current = []
    if (editor.getMarkdown() !== markdown) {
      editor.commands.setContent(markdown, { contentType: 'markdown', emitUpdate: false })
    }
  }, [editor, markdown])

  useEffect(() => {
    editor?.setEditable(Boolean(canEdit) && !readOnly, false)
  }, [editor, canEdit, readOnly, markdown])

  const { ref } = elementProps
  useEffect(() => {
    if (!editor || !canEdit) return
    const input = editor.view.dom
    ref.current = input
    return () => { if (ref.current === input) ref.current = null }
  }, [editor, canEdit, ref])

  if (!editor) return <p className={styles.notice} role="status">Loading editor…</p>
  if (!canEdit) {
    return (
      <div className={styles.importNotice}>
        <span>This article uses Markdown that needs source editing.</span>
        <button type="button" onClick={openMarkdown}>Open Markdown</button>
      </div>
    )
  }
  return (
    <>
      {!readOnly && <ArticleToolbar editor={editor} />}
      <EditorContent
        editor={editor}
        className={styles.visual}
        style={elementProps.style}
        onFocus={elementProps.onFocus}
        onBlur={elementProps.onBlur}
      />
    </>
  )
}
