import { base } from './paths'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './style.css'
import './shell/shell.css'

export function Workspace() {
  return (
    <BrowserRouter basename={base || "/"}>
      <App />
    </BrowserRouter>
  )
}
