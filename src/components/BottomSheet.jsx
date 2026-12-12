import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import './bottom-sheet.css'

export function BottomSheet({ title, onClose, children, footer, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={'bottom-sheet ' + className}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current && e.clientY < ref.current.getBoundingClientRect().top) onClose()
      }}
    >
      <div className="bs-handle" aria-hidden="true" />
      <header className="bs-heading">
        <h2>{title}</h2>
        <button type="button" aria-label={'Close ' + title} onClick={onClose}>
          <X size={18} />
        </button>
      </header>
      <div className="bs-scroll">{children}</div>
      {footer && <footer className="bs-footer">{footer}</footer>}
    </dialog>
  )
}
