import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { programs } from '../data/catalog'

export type Application = { name:string; email:string; interest:string; message:string }
export function ApplyDialog({ interest, onClose }: { interest: string; onClose:()=>void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [done,setDone] = useState(false)
  const [error,setError] = useState('')
  useEffect(()=>{
    const dialog=ref.current
    const previous=document.activeElement as HTMLElement|null
    dialog?.showModal()
    const old=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{dialog?.close();document.body.style.overflow=old;previous?.focus()}
  },[])
  function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const item:Application={name:String(f.get('name')).trim(),email:String(f.get('email')).trim(),interest:String(f.get('interest')),message:String(f.get('message')).trim()}
    if(!item.name || !item.email){setError('Enter a valid name and email.');return}
    try { const data=JSON.parse(localStorage.getItem('forgepath-applications')||'[]');localStorage.setItem('forgepath-applications',JSON.stringify([...data,item]));setDone(true) }
    catch {setError('Could not save your draft. Please enable browser storage and try again.')}
  }
  return <dialog ref={ref} className="apply-dialog" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
    <div className="dialog-inner"><button className="close-button" onClick={onClose} aria-label="Close dialog">✕</button>
      {done?<div role="status"><span className="success-mark">✓</span><h2>Application draft saved.</h2><p>Your interest has been saved on this device. No application has been sent to a server.</p><button className="button" onClick={onClose}>Done</button></div>:<>
      <p className="eyebrow">Your next chapter</p><h2>Let's build your path.</h2><p>Tell us what you're interested in. This is a demo form that stores your draft locally.</p>
      <form onSubmit={submit} className="form-stack"><label>Full name<input required name="name" autoComplete="name" maxLength={100} placeholder="Your name"/></label><label>Email address<input required type="email" name="email" autoComplete="email" maxLength={254} placeholder="you@example.com"/></label><label>I'm interested in<select name="interest" defaultValue={interest||'exploring'}><option value="exploring">Exploring my options</option>{programs.map(p=><option key={p.slug} value={p.title}>{p.title}</option>)}{interest&&!programs.some(p=>p.title===interest)&&<option value={interest}>{interest}</option>}</select></label><label>What would you like to learn? (optional)<textarea name="message" rows={3} maxLength={1000}/></label>{error&&<p role="alert">{error}</p>}<button className="button" type="submit">Save interest <span>↗</span></button></form></>}
    </div>
  </dialog>
}
