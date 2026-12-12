import { useEffect, useRef, useState } from 'react'
import { Bold, Image as ImageIcon, Italic, List, ListOrdered, Star, Strikethrough, Underline, X } from 'lucide-react'
import './feedback.css'

const tools = [
  ['Bold', 'bold', Bold], ['Italic', 'italic', Italic], ['Underline', 'underline', Underline],
  ['Strikethrough', 'strikeThrough', Strikethrough], ['Bullet list', 'insertUnorderedList', List],
  ['Numbered list', 'insertOrderedList', ListOrdered],
]
const priorities = ['Minor', 'Low', 'Medium', 'High', 'Critical']

function saveReport(report) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('aurgate-feedback', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('reports', { keyPath: 'id' })
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      const transaction = db.transaction('reports', 'readwrite')
      transaction.objectStore('reports').add(report)
      transaction.oncomplete = () => { db.close(); resolve() }
      transaction.onabort = () => { db.close(); reject(transaction.error) }
    }
  })
}

function Attachment({ file, remove }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const url = URL.createObjectURL(file)
    setUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])
  return <span className="fb-thumb"><img alt={file.name} src={url}/><button type="button" aria-label={'Remove '+file.name} onClick={remove}><X size={12}/></button></span>
}

export function FeedbackDialog({ dismiss, flash, profile }) {
  const dialog = useRef(null)
  const editor = useRef(null)
  const picker = useRef(null)
  const [kind, setKind] = useState('Bug Report')
  const [priority, setPriority] = useState(0)
  const [rating, setRating] = useState(0)
  const [files, setFiles] = useState([])
  const [problem, setProblem] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    element.querySelector('.fb-types button')?.focus()
    return () => element.close()
  }, [])
  function addFiles(list) {
    const images = Array.from(list).filter(file => file.type.startsWith('image/'))
    setFiles(current => [...current, ...images].slice(0, 3))
  }
  async function submit(event) {
    event.preventDefault()
    if (saving) return
    if (kind === 'Bug Report' && !priority) { setProblem('Select a priority.'); return }
    const report = { id: crypto.randomUUID(), createdAt: Date.now(), type: kind, title: event.currentTarget.elements.title.value.trim(),
      description: editor.current.innerText, formattedDescription: editor.current.innerHTML, files,
      priority: kind === 'Bug Report' ? priority : null, rating: kind === 'Feedback' ? rating : null }
    if (!report.title) { setProblem('Enter a title.'); return }
    setSaving(true)
    try { await saveReport(report); dismiss(); flash('Feedback saved in this demo.') }
    catch { setSaving(false); setProblem('Could not save this feedback. Please try again.') }
  }
  return <dialog ref={dialog} aria-labelledby="feedback-title" className="feedback-dialog" onCancel={e=>{e.preventDefault();dismiss()}}
    onClick={e=>{if(e.target===dialog.current){const b=dialog.current.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()}}}>
    <header><h2 id="feedback-title">Send Feedback <span>DEMO</span></h2><button onClick={dismiss} aria-label="Close"><X size={18}/></button></header>
    <form onSubmit={submit}>
      <div className="fb-body">
        <div className="fb-types">{['Bug Report','Feedback','Feature Request'].map(name=><button key={name} type="button" aria-pressed={kind===name} onClick={()=>{setKind(name);setProblem('')}}>{name}</button>)}</div>
        <div className="fb-user">User: <code>{profile.name}</code> <small>Free</small></div>
        <label className="fb-field">Title <i>*</i><input name="title" autoComplete="off" placeholder="Brief summary" required/></label>
        <div className="fb-field">Description
          <div className="fb-editor"><div className="fb-toolbar">{tools.map(([label,command,Icon])=><button type="button" key={label} aria-label={label} title={label}
            onMouseDown={e=>e.preventDefault()} onClick={()=>{editor.current.focus();document.execCommand(command)}}><Icon size={14}/></button>)}</div>
            <div ref={editor} role="textbox" aria-label="Description" aria-multiline="true" contentEditable suppressContentEditableWarning
              onPaste={e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}}/>
          </div>
        </div>
        {kind==='Bug Report'&&<div className="fb-field">Priority <i>*</i><div className="fb-values">{priorities.map((label,i)=><button key={label} type="button" title={label} data-priority={i+1} aria-pressed={priority===i+1} onClick={()=>{setPriority(i+1);setProblem('')}}>{i+1}</button>)}</div></div>}
        {kind==='Feedback'&&<div className="fb-field">How would you rate your experience?<div className="fb-values fb-rating">{[1,2,3,4,5].map(n=><button type="button" key={n} aria-label={n+' stars'} aria-pressed={rating===n} onClick={()=>setRating(n)}><Star size={22} fill={rating>=n?'#fbbf24':'none'} color={rating>=n?'#fbbf24':'currentColor'}/></button>)}</div></div>}
        <div className="fb-field">Screenshots
          <div className="fb-files" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();addFiles(e.dataTransfer.files)}}>
            {files.map((f,i)=><Attachment key={i} file={f} remove={()=>setFiles(list=>list.filter((_,j)=>i!==j))}/>)}
            {files.length<3&&<button type="button" onClick={()=>picker.current.click()}><ImageIcon size={16}/> Drop images or click to upload ({files.length}/3)</button>}
            <input ref={picker} hidden type="file" multiple accept="image/*" onChange={e=>{addFiles(e.target.files);e.target.value=''}}/>
          </div>
        </div>
        {problem&&<p role="alert">{problem}</p>}
      </div>
      <footer><button type="button" onClick={dismiss}>Cancel</button><button disabled={saving}>Submit</button></footer>
    </form>
  </dialog>
}
