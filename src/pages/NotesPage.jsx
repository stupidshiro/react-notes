import { useEffect, useMemo, useState } from 'react'
import CategoryFilter from '../components/CategoryFilter'
import EmptyState from '../components/EmptyState'
import Navbar from '../components/Navbar'
import NoteModal from '../components/NoteModal'
import NotesGrid from '../components/NotesGrid'
import SearchBar from '../components/SearchBar'
import Toast from '../components/Toast'
import { DEFAULT_CATEGORIES } from '../data/categories'
import { useLocalStorage } from '../hooks/useLocalStorage'

const STORAGE_KEY = 'notes-app-v1'
const LEGACY_STORAGE_KEY = 'zen-notes-v1'

function NotesPage() {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, [])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedNote, setSelectedNote] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [theme, setTheme] = useLocalStorage('notes-app-theme', 'dark')
  const [toastMessage, setToastMessage] = useState('')

  const categories = useMemo(() => ['All', ...DEFAULT_CATEGORIES], [])
  const isDark = theme === 'dark'

  // One-time migration from older "ZenNotes" localStorage key
  useEffect(() => {
    if (notes.length > 0) return
    try {
      const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY)
      if (!legacy) return
      const parsed = JSON.parse(legacy)
      if (Array.isArray(parsed) && parsed.length > 0) {
        setNotes(parsed)
        window.localStorage.removeItem(LEGACY_STORAGE_KEY)
      }
    } catch {
      /* ignore */
    }
  }, [notes.length, setNotes])

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return [...notes]
      .filter((note) => {
        const searchMatch =
          !query ||
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          (note.tags || []).join(' ').toLowerCase().includes(query)
        const categoryMatch = activeCategory === 'All' || note.category === activeCategory
        return searchMatch && categoryMatch
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.createdAt) - new Date(a.createdAt))
  }, [notes, searchQuery, activeCategory])

  const openCreateModal = () => {
    setSelectedNote(null)
    setIsModalOpen(true)
  }

  const openEditModal = (note) => {
    setSelectedNote(note)
    setIsModalOpen(true)
  }

  const handleSaveNote = (noteData) => {
    if (noteData.id) {
      setNotes((current) => current.map((item) => (item.id === noteData.id ? noteData : item)))
      triggerToast('Note updated')
    } else {
      setNotes((current) => [{ ...noteData, id: crypto.randomUUID() }, ...current])
      triggerToast('Note created')
    }
    setIsModalOpen(false)
  }

  const handleDeleteNote = (noteId) => {
    setNotes((current) => current.filter((note) => note.id !== noteId))
    triggerToast('Note deleted')
  }

  const toggleField = (noteId, field) => {
    setNotes((current) =>
      current.map((note) => (note.id === noteId ? { ...note, [field]: !note[field] } : note))
    )
  }

  const triggerToast = (message) => {
    setToastMessage(message)
    window.setTimeout(() => setToastMessage(''), 1800)
  }

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDark ? 'bg-app-dark text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} onCreateNote={openCreateModal} />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        <section
          className={`mb-5 rounded-2xl border p-4 shadow-sm ${
            isDark
              ? 'border-slate-700/80 bg-slate-900/95 shadow-black/20'
              : 'border-slate-200 bg-white shadow-slate-200/50'
          }`}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
            <SearchBar isDark={isDark} value={searchQuery} onChange={setSearchQuery} />
            <CategoryFilter
              isDark={isDark}
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
          </div>
        </section>

        {filteredNotes.length ? (
          <NotesGrid
            isDark={isDark}
            notes={filteredNotes}
            onEdit={openEditModal}
            onDelete={handleDeleteNote}
            onTogglePin={(id) => toggleField(id, 'pinned')}
            onToggleFavorite={(id) => toggleField(id, 'favorite')}
          />
        ) : (
          <EmptyState isDark={isDark} onCreateNote={openCreateModal} />
        )}
      </main>

      <NoteModal
        isDark={isDark}
        isOpen={isModalOpen}
        note={selectedNote}
        categories={categories}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
      />
      <Toast isDark={isDark} message={toastMessage} />
    </div>
  )
}

export default NotesPage
