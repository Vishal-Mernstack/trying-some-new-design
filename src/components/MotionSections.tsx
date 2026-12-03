import { useEffect, useRef, useState } from 'react'
import { events, programs } from '../data/catalog'
import { EventCard } from './EventCard'
import { useReducedMotion } from '../hooks/useMotion'

const skills = ['Product Discovery', 'Software Systems', 'AI Workflows', 'Peer Feedback', 'Rapid Prototyping', 'System Design', 'Experiments', 'Portfolio Projects']
export function SkillMarquee() {
  return <section className="skills-strip" aria-label="Learning disciplines">
    <div className="container skills-label"><span className="eyebrow">Skills in motion</span><span>From curiosity to capability</span></div>
    <div className="marquee-mask"><div className="marquee-track">
      {[0, 1].map(copy => <div className="marquee-group" key={copy} aria-hidden={copy === 1}>{skills.map((skill, i) => <span key={skill} className="skill-chip"><span aria-hidden="true">{['✳', '◈', '↗', '◎'][i % 4]}</span>{skill}</span>)}</div>)}
    </div></div>
  </section>
}

export function EventCarousel({ onApply }: { onApply: (s: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [positions, setPositions] = useState([0])
  const reduced = useReducedMotion()
  useEffect(() => {
    const container = track.current
    if (!container) return
    const measure = () => {
      const max = Math.max(0, container.scrollWidth - container.clientWidth)
      const next = Array.from(new Set(Array.from(container.children, e => Math.round(Math.min(max, (e as HTMLElement).offsetLeft - container.offsetLeft)))))
      setPositions(next)
      setIndex(next.indexOf(next.reduce((a, b) => Math.abs(b - container.scrollLeft) < Math.abs(a - container.scrollLeft) ? b : a, 0)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])
  function move(next: number) {
    const target = Math.min(positions.length - 1, Math.max(0, next))
    track.current?.scrollTo({ left: positions[target], behavior: reduced ? 'instant' : 'smooth' })
  }
  function sync() {
    const container = track.current
    if (!container) return
    const distances = positions.map(position => Math.abs(position - container.scrollLeft))
    setIndex(distances.indexOf(Math.min(...distances)))
  }
  return <div className="event-carousel" aria-label="Explore events" aria-roledescription="carousel">
    <div ref={track} className="event-track" onScroll={sync} tabIndex={0} onKeyDown={e => {
      if (e.target !== e.currentTarget) return
      if (e.key === 'ArrowRight') { e.preventDefault(); move(index + 1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(index - 1) }
    }}>{events.map(event => <EventCard key={event.slug} event={event} onApply={onApply} />)}</div>
    <div className="carousel-controls"><span className="carousel-count" aria-live="polite">0{index + 1} / 0{positions.length}</span><div className="carousel-buttons"><button type="button" aria-label="Previous event" disabled={index === 0} onClick={() => move(index - 1)}>←</button><button type="button" aria-label="Next event" disabled={index === positions.length - 1} onClick={() => move(index + 1)}>→</button></div></div>
  </div>
}

const stories = [
  { role: 'Product thinker', heading: 'Make an idea testable.', from: 'Customer problem', to: 'Validated prototype', text: 'A sample learning journey: interview potential users, sharpen the problem statement, then test a lightweight prototype before investing in a full product.', symbol: '◈', accent: 'mint', program: programs[0].slug },
  { role: 'Software builder', heading: 'Take an app from concept to deployment.', from: 'First API', to: 'Working application', text: 'A sample learning journey: design an API, model the data, write tests, document the architecture and deploy a reliable application.', symbol: '↗', accent: 'peach', program: programs[1].slug },
  { role: 'AI practitioner', heading: 'Turn a repeated task into a useful workflow.', from: 'Manual process', to: 'Evaluated AI tool', text: 'A sample learning journey: define a task, build a retrieval or agent workflow, evaluate results and refine the experience with human feedback.', symbol: '✳', accent: 'lavender', program: programs[2].slug },
]
export function JourneyCarousel({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0)
  const [engaged, setEngaged] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const item = stories[index]
  useEffect(() => {
    const handler = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [])
  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (paused || reduced || engaged || !visible || !pageVisible) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % stories.length), 6500)
    return () => window.clearInterval(timer)
  }, [paused, reduced, engaged, visible, pageVisible])
  const move = (delta: number) => setIndex(i => (i + delta + stories.length) % stories.length)
  return <section ref={ref} className="section journey-section" aria-label="Illustrative learning journeys" onMouseEnter={() => setEngaged(true)} onMouseLeave={() => { if (!ref.current?.contains(document.activeElement)) setEngaged(false) }} onFocusCapture={() => setEngaged(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setEngaged(false) }}>
    <div className="container"><div className="section-head" data-reveal><div><p className="eyebrow">The next milestone</p><h2>See what you can <em>build.</em></h2></div><p>Illustrative practice journeys, not testimonials or promises of employment.</p></div>
      <div className="journey-card" key={item.program}><div className={'journey-art '+item.accent}><span className="eyebrow">Practice pathway / 0{index + 1}</span><strong aria-hidden="true">{item.symbol}</strong><div className="journey-path"><span>{item.from}</span><span aria-hidden="true">→</span><span>{item.to}</span></div></div><div className="journey-copy"><span className="eyebrow">{item.role}</span><h3>{item.heading}</h3><p>{item.text}</p><a className="button outline" href={'/programs/' + item.program}>Explore path ↗</a></div></div>
      <div className="carousel-controls"><div className="carousel-dots" aria-label="Select learning journey">{stories.map((story, i) => <button key={story.program} type="button" aria-label={'Show ' + story.role} aria-pressed={index === i} onClick={() => setIndex(i)}><span/></button>)}</div><span className="carousel-count" aria-live={paused || engaged || reduced ? 'polite' : 'off'}>0{index + 1} / 0{stories.length}</span><div className="carousel-buttons"><button type="button" aria-label="Previous journey" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next journey" onClick={() => move(1)}>→</button></div></div>
    </div>
  </section>
}
