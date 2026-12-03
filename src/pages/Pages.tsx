import { useState } from 'react'
import type { FormEvent } from 'react'
import { articles, events, programs, resources } from '../data/catalog'
import { ProgramCard } from './Home'
import { EventCard } from '../components/EventCard'

type Apply = (s?:string)=>void
export function PageHead({label,title,description}:{label:string;title:string;description:string}) {
 return <div className="page-head"><div className="container"><a className="breadcrumb" href="/">Home / </a><span className="breadcrumb">{label}</span><p className="eyebrow">{label}</p><h1>{title}</h1><p>{description}</p></div></div>
}
export function ProgramPage({slug,onApply}:{slug:string;onApply:Apply}) {
 const p=programs.find(p=>p.slug===slug)
 if(!p)return <NotFound/>
 return <><PageHead label="Programs" title={p.title} description={p.description}/><section className="section"><div className="container detail-grid"><div><p className="eyebrow">What you'll learn</p><h2>{p.tagline}</h2><ul className="outcome-list">{p.outcomes.map(x=><li key={x}>{x}</li>)}</ul><h2>Curriculum</h2>{p.modules.map((m,i)=><details key={m}><summary>Module {i+1} — {m}<span>+</span></summary><p>Explore foundational concepts, guided practice and a practical exercise in {m.toLowerCase()}.</p></details>)}<h2>Capstone project</h2><p>{p.project}</p></div><aside className="detail-aside"><div className={'program-art '+p.accent}><span className="art-label">BUILD / PRACTICE / SHIP</span><span className="art-icon">{p.icon}.</span></div><div className="detail-aside-body"><h3>Program overview</h3><p>{p.duration} · {p.level}</p><p>Illustrative curriculum. Enrollment is not currently live.</p><button className="button" onClick={()=>onApply(p.title)}>Express interest ↗</button><a href="/#programs">Compare all programs →</a></div></aside></div></section></>
}
function ResumeBuilder(){
 const [fields,setFields]=useState({name:'',email:'',headline:'',skills:'',experience:'',education:''})
 const update=(key:keyof typeof fields,val:string)=>setFields(prev=>({...prev,[key]:val}))
 const output=[fields.name,fields.email,fields.headline,'SKILLS',fields.skills,'EXPERIENCE & PROJECTS',fields.experience,'EDUCATION',fields.education].join('\n')
 function download(e:FormEvent){e.preventDefault();const a=document.createElement('a');const url=URL.createObjectURL(new Blob([output],{type:'text/plain'}));a.href=url;a.download='resume-draft.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <div className="tool-grid"><form className="form-stack" onSubmit={download}>{(Object.keys(fields) as (keyof typeof fields)[]).map(key=><label key={key}>{key[0].toUpperCase()+key.slice(1)}{['skills','experience','education'].includes(key)?<textarea value={fields[key]} rows={3} onChange={e=>update(key,e.target.value)}/>:<input required={key==='name'} type={key==='email'?'email':'text'} value={fields[key]} onChange={e=>update(key,e.target.value)}/>}</label>)}<button className="button">Download resume draft ↓</button></form><div className="resume-preview"><p className="eyebrow">Live preview</p><pre>{output}</pre></div></div>
}
const checklistItems={
 'resume-review':['Clear name and contact information','Relevant, specific professional summary','Role-specific technical skills','Impact-focused experience bullets','Projects with evidence or links','Consistent dates and formatting','Spelling and readability checked'],
 'linkedin-review':['Professional headline','Clear and relevant About section','Experience highlights your work','Skills match target role','Projects or portfolio in Featured','Current education and credentials','Profile is proofread'],
}
function Checklist({kind}:{kind:keyof typeof checklistItems}) {
 const items=checklistItems[kind], [checked,setChecked]=useState<string[]>([])
 return <div className="checklist"><h3>{checked.length} of {items.length} completed</h3><progress value={checked.length} max={items.length}/>{items.map(x=><label key={x}><input type="checkbox" checked={checked.includes(x)} onChange={e=>setChecked(prev=>e.target.checked?[...prev,x]:prev.filter(v=>v!==x))}/>{x}</label>)}<button className="button outline" onClick={()=>setChecked([])}>Reset checklist</button></div>
}
export function ResourcesPage({slug,onApply}:{slug?:string;onApply:Apply}) {
 const r=resources.find(x=>x.slug===slug)
 if(slug&&!r)return <NotFound/>
 return <><PageHead label="Resources" title={r?.title||'The builder toolkit'} description={r?.description||'Practical starting points for learning, career planning and building better projects.'}/><section className="section"><div className="container">
 {!slug?<div className="resource-grid">{resources.map(x=><a className="resource-card" key={x.slug} href={'/resources/'+x.slug}><span className="eyebrow">{x.label}</span><h3>{x.title}</h3><p>{x.description}</p><span className="text-link">Open resource ↗</span></a>)}</div>:slug==='resume-builder'?<ResumeBuilder/>:slug==='resume-review'||slug==='linkedin-review'?<Checklist kind={slug}/>:slug==='events'?<div className="events-grid">{events.map(event=><EventCard key={event.slug} event={event} onApply={onApply}/>)}</div>:slug==='blog'?<div className="notes-list">{articles.map((a,i)=><article id={'note-'+i} key={a.title}><p className="eyebrow">{a.category} · {a.time}</p><h2>{a.title}</h2><p>{a.text}</p></article>)}</div>:slug==='projects'?<div className="project-grid">{programs.map(p=><article className={'project-card '+p.accent} key={p.slug}><h3>{p.title}</h3><p>{p.project}</p><a className="text-link" href={'/programs/'+p.slug}>Get started ↗</a></article>)}</div>:slug==='free-learning'?<div className="program-grid">{programs.map(p=><ProgramCard program={p} key={p.slug}/>)}</div>:<div className="resource-grid">{programs.map(p=><article className="resource-card" key={p.slug}><p className="eyebrow">Career direction</p><h3>{p.title}</h3><p>Build relevant skills, research employers, and tailor your portfolio to roles in this discipline. No live listings are available in this demo.</p><a className="text-link" href={'/programs/'+p.slug}>Explore skills ↗</a></article>)}</div>}
 </div></section></>
}
export function InfoPage({path,onApply}:{path:string;onApply:Apply}){
 const descriptions:Record<string,[string,string,string[]]> = {
 '/about':['About ForgePath','A concept platform for hands-on, purposeful learning.',['Learn through practical projects and real-world constraints.','Bring learners together to share feedback and grow skills.','Keep the focus on evidence of learning, not promises of guaranteed outcomes.']],
 '/community':['Find your people','A space for learning, sharing work and building together.',['Join a build session and work on a problem with peers.','Share a project brief and ask for actionable feedback.','Explore the resources and plan your next learning milestone.']],
 '/business':['Learning for teams','Explore guided learning paths for teams developing product, engineering and AI capabilities.',['Define learning outcomes for your team.','Explore a project-based delivery model.','Save a local interest draft to discuss your training requirements.']],
 '/contact':['Get in touch','Tell us what you want to explore.',['This concept website has no connected support service.','Use the form to save a draft of your inquiry on your device.']],
 '/privacy':['Privacy information','This is an independent demo website.',['The application form stores a draft in your browser local storage only.','No server, analytics or third-party image calls are configured.','Clear your browser site data to remove saved drafts.']],
 '/terms':['Demo terms','Information about the scope of this prototype.',['All learning content and program details are illustrative.','No live enrollments, job placements, accreditation or outcomes are promised.','The site is provided for demonstration and development purposes.']],
 '/refunds':['Refund information','No payments are accepted on this website.',['There is no checkout, purchase or payment processing in this demonstration.','A refund policy must be established before any commercial launch.']],
 }
 const info=descriptions[path];if(!info)return <NotFound/>
 const policy=['/privacy','/terms','/refunds'].includes(path)
 return <><PageHead label="ForgePath" title={info[0]} description={info[1]}/><section className="section"><div className="container prose"><ul className="outcome-list">{info[2].map(x=><li key={x}>{x}</li>)}</ul>{!policy&&<button className="button" onClick={()=>onApply(info[0])}>Express interest ↗</button>}</div></section></>
}
export function EventsPage({onApply}:{onApply:Apply}){return <><PageHead label="Events" title="Build together." description="Explore sample workshops and practical sessions designed for curious builders."/><section className="section"><div className="container events-grid">{events.map(e=><EventCard event={e} key={e.slug} onApply={onApply}/>)}</div></section></>}
export function NotFound(){return <><PageHead label="404" title="This path is not here." description="The page may have moved or the address may be incorrect."/><section className="section"><div className="container"><a className="button" href="/">Return home →</a></div></section></>}
