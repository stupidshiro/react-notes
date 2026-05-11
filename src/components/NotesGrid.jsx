import NoteCard from './NoteCard'

function NotesGrid({ isDark, notes, onEdit, onDelete, onTogglePin, onToggleFavorite }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          isDark={isDark}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default NotesGrid
