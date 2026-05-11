import { Heart, Pencil, Pin, Trash2 } from 'lucide-react'
import { formatDate } from '../utils/date'
import { truncateText } from '../utils/text'

function NoteCard({ isDark, note, onEdit, onDelete, onTogglePin, onToggleFavorite }) {
  const cardBase = isDark
    ? 'border-slate-700 bg-slate-800/95 shadow-lg shadow-black/30 hover:border-cyan-500/50 hover:bg-slate-800'
    : 'border-slate-200 bg-white shadow-md shadow-slate-200/80 hover:border-violet-300 hover:shadow-lg'

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border p-4 transition hover:-translate-y-0.5 ${cardBase}`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className={`line-clamp-1 text-base font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {note.title}
          </h3>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{formatDate(note.createdAt)}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onTogglePin(note.id)}
            className={`rounded-lg p-1.5 transition focus-visible:outline-none focus-visible:ring-2 ${
              note.pinned
                ? 'text-cyan-400'
                : isDark
                  ? 'text-slate-500 hover:bg-slate-700 hover:text-slate-300 focus-visible:ring-cyan-500'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:ring-violet-500'
            }`}
            aria-label="Pin note"
          >
            <Pin className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(note.id)}
            className={`rounded-lg p-1.5 transition focus-visible:outline-none focus-visible:ring-2 ${
              note.favorite
                ? 'text-pink-500'
                : isDark
                  ? 'text-slate-500 hover:bg-slate-700 hover:text-slate-300 focus-visible:ring-pink-500'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:ring-pink-500'
            }`}
            aria-label="Favorite note"
          >
            <Heart className={`h-4 w-4 ${note.favorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <p className={`mb-4 line-clamp-4 flex-grow text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
        {truncateText(note.content, 170)}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {(note.tags || []).map((tag) => (
          <span
            key={`${note.id}-${tag}`}
            className={`rounded-full px-2 py-1 text-xs font-medium ${
              isDark ? 'bg-slate-900 text-cyan-300 ring-1 ring-slate-600' : 'bg-violet-50 text-violet-800 ring-1 ring-violet-200'
            }`}
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(note)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 ${
            isDark
              ? 'border-slate-600 bg-slate-900/80 text-slate-200 hover:bg-slate-700 focus-visible:ring-cyan-500'
              : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 focus-visible:ring-violet-500'
          }`}
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(note.id)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 ${
            isDark
              ? 'border-rose-500/50 bg-rose-950/50 text-rose-300 hover:bg-rose-950/80 focus-visible:ring-rose-400'
              : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 focus-visible:ring-rose-500'
          }`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>
    </article>
  )
}

export default NoteCard
