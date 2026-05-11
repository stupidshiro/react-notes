import { NotebookText } from 'lucide-react'

function EmptyState({ isDark, onCreateNote }) {
  return (
    <section
      className={`grid min-h-[300px] place-items-center rounded-2xl border border-dashed p-10 text-center ${
        isDark
          ? 'border-slate-600 bg-slate-900/90 shadow-lg shadow-black/20'
          : 'border-slate-300 bg-white shadow-md shadow-slate-200/80'
      }`}
    >
      <div>
        <div
          className={`mx-auto mb-4 w-fit rounded-2xl p-4 ${
            isDark ? 'bg-slate-800 ring-1 ring-slate-600' : 'bg-violet-50 ring-1 ring-violet-200'
          }`}
        >
          <NotebookText className={`h-10 w-10 ${isDark ? 'text-cyan-400' : 'text-violet-600'}`} />
        </div>
        <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>No notes yet</h3>
        <p className={`mx-auto mt-2 max-w-md text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          Start by creating your first note. Capture ideas, tasks, and thoughts in one place.
        </p>
        <button
          type="button"
          onClick={onCreateNote}
          className={`mt-5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
            isDark ? 'focus-visible:ring-offset-slate-950' : 'focus-visible:ring-offset-white'
          }`}
        >
          Create first note
        </button>
      </div>
    </section>
  )
}

export default EmptyState
