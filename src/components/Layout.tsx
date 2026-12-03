import { useEffect, useRef, useState } from 'react'
import { programs, resources } from '../data/catalog'

const currentYear = new Date().getFullYear()

export function Mark() {
  return <span className="brand"><span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>ForgePath<span className="brand-dot">.</span></span>
}
export function Header({ onApply }: { onApply: () => void }) {
  const [menu, setMenu] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const dropdownToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if(e.key === 'Escape') { if (menu) toggle.current?.focus(); else if (dropdown) dropdownToggle.current?.focus(); setMenu(false); setDropdown(false) }
    }
    const outside = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setDropdown(false) }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => { document.removeEventListener('keydown', escape); document.removeEventListener('pointerdown', outside) }
  }, [menu, dropdown])
  return <header className="site-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="container header-inner">
      <a href="/" aria-label="ForgePath home"><Mark/></a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <div className="dropdown" ref={wrap}>
          <button ref={dropdownToggle} className="nav-link" aria-expanded={dropdown} aria-controls="program-links" onClick={() => setDropdown(!dropdown)}>Programs <span aria-hidden="true">⌄</span></button>
          {dropdown && <div id="program-links" className="dropdown-panel">{programs.map(p => <a key={p.slug} href={'/programs/'+p.slug}><span className={'mini-icon '+p.accent}>{p.icon}</span><span>{p.title}<small>{p.duration} · Project based</small></span><span aria-hidden="true">↗</span></a>)}</div>}
        </div>
        <a href="/resources">Resources</a><a href="/events">Events</a><a href="/community">Community</a>
      </nav>
      <div className="header-actions"><a className="text-link desktop-only" href="/about">About</a><button className="button small" onClick={onApply}>Get started <span aria-hidden="true">↗</span></button><button ref={toggle} className="menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}>{menu?'✕':'☰'}</button></div>
    </div>
    {menu && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
      <div className="container"><p className="eyebrow">Explore programs</p>{programs.map(p=><a key={p.slug} href={'/programs/'+p.slug}>{p.title}<span>↗</span></a>)}{[['Resources','/resources'],['Events','/events'],['Community','/community'],['About','/about'],['Contact','/contact']].map(([label,href])=><a key={href} href={href}>{label}<span>→</span></a>)}<button className="button" onClick={()=>{setMenu(false);onApply()}}>Get started</button></div>
    </nav>}
  </header>
}
export function Footer({ onApply }: {onApply:()=>void}) {
  return <footer className="footer">
    <div className="container">
      <div className="footer-top"><div><a href="/"><Mark/></a><p>Practical learning for people who want to build meaningful things.</p><button className="button light" onClick={onApply}>Find your path <span>↗</span></button></div>
      <div><h3>Programs</h3>{programs.map(p=><a key={p.slug} href={'/programs/'+p.slug}>{p.title}</a>)}</div>
      <div><h3>Resources</h3>{resources.slice(0,5).map(r=><a key={r.slug} href={'/resources/'+r.slug}>{r.title}</a>)}</div>
      <div><h3>Company</h3><a href="/about">About us</a><a href="/community">Community</a><a href="/events">Events</a><a href="/business">For teams</a><a href="/contact">Contact</a></div></div>
      <div className="footer-bottom"><span>© {currentYear} ForgePath · Independent demo</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/refunds">Refunds</a></div></div>
    </div>
  </footer>
}
