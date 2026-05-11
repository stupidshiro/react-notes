import { Search } from 'lucide-react'

function SearchBar({ isDark, value, onChange }) {
  return (
    <label className="relative block">
      <Search
        className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
          isDark ? 'text-slate-400' : 'text-slate-500'
        }`}
      />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search notes by title or content..."
        className={`w-full rounded-xl border py-2.5 pl-10 pr-3 text-sm transition focus:outline-none focus:ring-2 ${
          isDark
            ? 'border-slate-600 bg-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/60 focus:ring-cyan-500/30'
            : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 shadow-inner shadow-slate-100 focus:border-violet-500 focus:ring-violet-500/25'
        }`}
      />
    </label>
  )
}

export default SearchBar
