'use client'
import { useEffect, useState, useRef } from 'react'
export function useProtection(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return
    const unload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = true
    }
    const leave = (e: MouseEvent) => {
      if (
        e.target instanceof Element &&
        e.target.closest('a:not([target="_blank"]),button[title="Sign Out"]') &&
        !confirm('Discard unsaved changes?')
      ) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    window.addEventListener('beforeunload', unload)
    document.addEventListener('click', leave, true)
    return () => {
      window.removeEventListener('beforeunload', unload)
      document.removeEventListener('click', leave, true)
    }
  }, [dirty])
}
export function useEditor(active: boolean, items: object[], status = true) {
  const [dirty, mark] = useState(false)
  const [query, search] = useState('')
  const [filter, set] = useState('')
  useProtection(active && dirty)
  function matches(item: object) {
    const published = 'published' in item && item.published === false ? 'Draft' : 'Published'
    return (
      (!filter || filter === published) &&
      Object.values(item).some(
        (v) => typeof v === 'string' && v.toLowerCase().includes(query.trim().toLowerCase()),
      )
    )
  }
  const controls = (
    <div className="tools">
      <input
        type="search"
        aria-label="Search entries"
        placeholder="Search entries"
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      {status && (
        <select aria-label="Filter by status" value={filter} onChange={(e) => set(e.target.value)}>
          <option value="">All statuses</option>
          <option>Published</option>
          <option>Draft</option>
        </select>
      )}
      <small role="status">{items.filter(matches).length} results</small>
    </div>
  )
  return { controls, matches, mark, discard: () => !dirty || confirm('Discard unsaved changes?') }
}

export function EditorDialog({
  children,
  close,
  label,
}: {
  children: React.ReactNode
  close: () => void
  label: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    el?.showModal()
    return () => el?.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="fixed inset-0 h-dvh w-full max-w-none max-h-none text-inherit overflow-y-auto overscroll-contain bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
    >
      {children}
    </dialog>
  )
}
