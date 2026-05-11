import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'

function NoteModal({ isDark, isOpen, note, categories, onClose, onSave }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState(categories[1] || 'General')
  const [tagsInput, setTagsInput] = useState('')

  useEffect(() => {
    if (!isOpen) return
    setTitle(note?.title || '')
    setContent(note?.content || '')
    setCategory(note?.category || categories[1] || 'General')
    setTagsInput((note?.tags || []).join(', '))
  }, [isOpen, note, categories])

  const characterCount = content.length
  const tagList = useMemo(
    () =>
      tagsInput
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    [tagsInput]
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!title.trim() || !content.trim()) return

    onSave({
      id: note?.id,
      title: title.trim(),
      content: content.trim(),
      category,
      tags: [...new Set(tagList)],
      pinned: note?.pinned ?? false,
      favorite: note?.favorite ?? false,
      createdAt: note?.createdAt || new Date().toISOString(),
    })
  }

  if (!isOpen) return null

  const inputClass = isDark
    ? 'border-slate-600 bg-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/70 focus:ring-cyan-500/25'
    : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 focus:border-violet-500 focus:ring-violet-500/20'

  const formShell = isDark
    ? 'border-slate-700 bg-slate-900 text-slate-100 shadow-2xl shadow-black/40'
    : 'border-slate-200 bg-white text-slate-900 shadow-2xl shadow-slate-300/50'

  const secondaryBtn = isDark
    ? 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
    : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200'

  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center p-4 backdrop-blur-sm ${
        isDark ? 'bg-black/65' : 'bg-slate-900/40'
      }`}
      role="presentation"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-modal-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className={`w-full max-w-xl rounded-2xl border p-5 ${formShell}`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="note-modal-title" className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {note ? 'Edit note' : 'Create note'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className={`rounded-lg p-1.5 transition focus-visible:outline-none focus-visible:ring-2 ${
              isDark
                ? 'text-slate-300 hover:bg-slate-800 focus-visible:ring-cyan-500'
                : 'text-slate-600 hover:bg-slate-100 focus-visible:ring-violet-500'
            }`}
            aria-label="Close form"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Note title"
            className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
          />
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write your note..."
            rows={6}
            className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
          />
          <div className={`text-right text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {characterCount} characters
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
            >
              {categories.filter((entry) => entry !== 'All').map((entry) => (
                <option key={entry} value={entry} className={isDark ? 'bg-slate-900' : 'bg-white'}>
                  {entry}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={tagsInput}
              onChange={(event) => setTagsInput(event.target.value)}
              placeholder="Tags (comma separated)"
              className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${inputClass}`}
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={`rounded-xl border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 ${
              isDark ? `${secondaryBtn} focus-visible:ring-slate-500` : `${secondaryBtn} focus-visible:ring-violet-500`
            }`}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
              isDark ? 'focus-visible:ring-offset-slate-900' : 'focus-visible:ring-offset-white'
            }`}
          >
            Save note
          </button>
        </div>
      </form>
    </div>
  )
}

export default NoteModal
