import { useEffect, useState } from 'react'
import { Header, Footer } from './components/Layout'
import { ApplyDialog } from './components/ApplyDialog'
import { Home } from './pages/Home'
import { EventsPage, InfoPage, ProgramPage, ResourcesPage } from './pages/Pages'
import { resolvePath } from './utils/route'
import { programs, resources } from './data/catalog'

export default function App(){
 const path=resolvePath(window.location.pathname)
 const [interest,setInterest]=useState<string|null>(null)
 const apply=(s='')=>setInterest(s)
 useEffect(()=>{
  const title=programs.find(p=>path==='/programs/'+p.slug)?.title||resources.find(r=>path==='/resources/'+r.slug)?.title||({'/':'Learn. Build. Grow.','/events':'Events','/resources':'Resources','/community':'Community','/about':'About','/contact':'Contact'} as Record<string,string>)[path]||'Explore'
  document.title=title+' | ForgePath'
 },[path])
 const content=path==='/'?<Home onApply={apply}/>:path==='/events'?<EventsPage onApply={apply}/>:path==='/resources'?<ResourcesPage onApply={apply}/>:path.startsWith('/resources/')?<ResourcesPage slug={path.slice(11)} onApply={apply}/>:path.startsWith('/programs/')?<ProgramPage slug={path.slice(10)} onApply={apply}/>:<InfoPage path={path} onApply={apply}/>
 return <><Header onApply={apply}/><main id="main">{content}</main><Footer onApply={apply}/>{interest!==null&&<ApplyDialog interest={interest} onClose={()=>setInterest(null)}/>}</>
}
