import { useLayoutEffect, useRef, useState } from 'react'
import './table-frame.css'

export function TableFrame({ children, minimumWidth, className = '' }) {
  const frame = useRef(null)
  const [compact, setCompact] = useState(false)
  useLayoutEffect(() => {
    const element = frame.current
    function measure() {
      setCompact(element.clientWidth < minimumWidth)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [minimumWidth])

  return <div ref={frame} className={'record-frame ' + (compact ? 'records-compact ' : '') + className}>{children}</div>
}
