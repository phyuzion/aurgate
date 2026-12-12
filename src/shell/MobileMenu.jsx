import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { ResourceMenu } from './HeaderMenus'

export function MobileMenu({ links, dismiss, feedback }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    element.querySelector('nav a')?.focus()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} className="mobile-nav-sheet" aria-label="Navigation menu" onCancel={e=>{e.preventDefault();dismiss()}}>
    <header><button aria-label="Close" onClick={dismiss}><X size={20}/></button></header>
    <nav className="menu-list">{links}</nav>
    <ResourceMenu dismiss={dismiss} feedback={feedback}/>
  </dialog>
}
