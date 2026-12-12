import { useEffect, useRef } from 'react'

export function MobileTicket({ market, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className="tt-ticket-sheet"
      aria-label={'Trade ' + market.symbol}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="tt-sheet-surface">
        <header>
          <button aria-label="Close order entry" onClick={close}>
            <i />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
