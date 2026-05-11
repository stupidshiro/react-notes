import { MoonStar, NotebookPen, Sun } from 'lucide-react'

function Navbar({ isDark, onToggleTheme, onCreateNote }) {
  return (
    <header
      className={`sticky top-0 z-40 border-b shadow-sm ${
        isDark
          ? 'border-slate-700/80 bg-slate-950/95 text-slate-100 shadow-black/30 backdrop-blur-md'
          : 'border-slate-200 bg-white text-slate-900 shadow-slate-200/60'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 p-2 shadow-md">
            <NotebookPen className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className={`text-lg font-semibold tracking-tight sm:text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Notes
            </h1>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Capture ideas clearly</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className={`rounded-xl border p-2 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700 focus-visible:ring-cyan-400'
                : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 focus-visible:ring-violet-500'
            }`}
            aria-label="Toggle color theme"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onCreateNote}
            className={`rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
              isDark ? 'focus-visible:ring-offset-slate-950' : 'focus-visible:ring-offset-white'
            }`}
          >
            New Note
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
