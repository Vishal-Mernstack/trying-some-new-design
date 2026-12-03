import type { events } from '../data/catalog'
export function EventCard({ event, onApply }: {event:typeof events[number]; onApply:(s:string)=>void}) {
 return <article className="event-card"><div className="event-icon"><span>{event.day}</span><strong>{event.icon}</strong></div><div><p className="eyebrow">{event.type}</p><h3>{event.title}</h3><p>{event.description}</p><p className="meta">{event.format} · Sample session</p></div><button className="link-button" onClick={()=>onApply(event.title)}>Express interest ↗</button></article>
}
