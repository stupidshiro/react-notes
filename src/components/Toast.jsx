function Toast({ isDark, message }) {
  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 right-4 z-50 rounded-xl border px-4 py-2 text-sm shadow-lg ${
        isDark
          ? 'border-emerald-500/40 bg-emerald-950/90 text-emerald-200'
          : 'border-emerald-200 bg-emerald-50 text-emerald-900'
      }`}
    >
      {message}
    </div>
  )
}

export default Toast
