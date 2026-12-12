import { useEffect, useRef } from 'react'

export function Popover({ label, children, dismiss, className = '' }) {
  const panel = useRef(null)
  useEffect(() => {
    const trigger = document.activeElement
    function clickOutside(event) {
      if (!panel.current?.contains(event.target) && !event.target.closest('[data-popover-trigger]')) dismiss()
    }
    function escape(event) {
      if (event.key === 'Escape') { dismiss(); trigger?.focus() }
    }
    document.addEventListener('pointerdown', clickOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', clickOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [dismiss])
  return <section ref={panel} className={'nav-popover ' + className} role="dialog" aria-label={label}>{children}</section>
}
