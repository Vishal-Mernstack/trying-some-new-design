import { useCallback, useEffect, useState } from 'react'
import { SiteContent } from './components/SiteContent'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SiteMenu } from './components/SiteMenu'
import { mainMarkup, sharedMarkup } from './data/siteMarkup'
import { useViewportMarkup } from './hooks/useViewportMarkup'

const CLOSED_CHEVRON =
  'origin-center scale-y-100 transition-transform duration-180 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] [transform-box:fill-box] motion-reduce:transition-none'
const OPEN_CHEVRON =
  'origin-center transition-transform duration-180 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] [transform-box:fill-box] motion-reduce:transition-none -scale-y-100'

const PROGRAM_DROPDOWN = `
<div data-program-dropdown class="absolute top-full left-0 pt-3">
  <div class="border-nova-guide flex min-w-64 flex-col border bg-black py-2">
    <a href="/courses/product-management-launchpad" class="font-nova-sans leading-nova-body text-nova-grey-99 hover:bg-nova-surface block px-5 py-3 text-[16px] font-medium whitespace-nowrap transition-colors hover:text-white">AI-First Product Management</a>
    <a href="/courses/backend-engineering-launchpad" class="font-nova-sans leading-nova-body text-nova-grey-99 hover:bg-nova-surface block px-5 py-3 text-[16px] font-medium whitespace-nowrap transition-colors hover:text-white">AI-First Software Engineering</a>
    <a href="/courses/generative-ai-launchpad" class="font-nova-sans leading-nova-body text-nova-grey-99 hover:bg-nova-surface block px-5 py-3 text-[16px] font-medium whitespace-nowrap transition-colors hover:text-white">The GenAI Launchpad</a>
  </div>
</div>`

export default function App() {
  const viewportKey = useViewportMarkup()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Header menu toggles live inside the injected markup, so rebind on breakpoint changes.
  useEffect(() => {
    const toggles = [...document.querySelectorAll<HTMLElement>('[aria-controls="site-menu"]')]
    const toggle = () => setMenuOpen((open) => !open)

    toggles.forEach((button) => button.addEventListener('click', toggle))
    return () => toggles.forEach((button) => button.removeEventListener('click', toggle))
  }, [viewportKey])

  useEffect(() => {
    document
      .querySelectorAll<HTMLElement>('[aria-controls="site-menu"]')
      .forEach((button) => button.setAttribute('aria-expanded', String(menuOpen)))
  }, [menuOpen, viewportKey])

  // Restore the desktop Programs dropdown behaviour from the reference site.
  useEffect(() => {
    const button = document.querySelector<HTMLButtonElement>('header button[aria-haspopup="true"]')
    const wrapper = button?.parentElement
    if (!button || !wrapper) return

    if (!wrapper.querySelector('[data-program-dropdown]')) {
      wrapper.insertAdjacentHTML('beforeend', PROGRAM_DROPDOWN)
    }

    const dropdown = wrapper.querySelector<HTMLElement>('[data-program-dropdown]')
    const chevron = button.querySelector<SVGPathElement>('path')
    if (!dropdown || !chevron) return

    const setOpen = (next: boolean) => {
      dropdown.classList.toggle('hidden', !next)
      button.setAttribute('aria-expanded', String(next))
      chevron.setAttribute('class', next ? OPEN_CHEVRON : CLOSED_CHEVRON)
    }
    setOpen(false)

    const onEnter = () => setOpen(true)
    const onLeave = () => setOpen(false)
    const onClick = (event: MouseEvent) => {
      event.stopPropagation()
      setOpen(true)
    }
    const onFocusIn = () => setOpen(true)
    const onFocusOut = (event: FocusEvent) => {
      if (!wrapper.contains(event.relatedTarget as Node | null)) setOpen(false)
    }
    const onDocumentClick = (event: MouseEvent) => {
      if (!wrapper.contains(event.target as Node)) setOpen(false)
    }

    wrapper.addEventListener('mouseenter', onEnter)
    wrapper.addEventListener('mouseleave', onLeave)
    button.addEventListener('click', onClick)
    wrapper.addEventListener('focusin', onFocusIn)
    wrapper.addEventListener('focusout', onFocusOut)
    document.addEventListener('click', onDocumentClick)

    return () => {
      wrapper.removeEventListener('mouseenter', onEnter)
      wrapper.removeEventListener('mouseleave', onLeave)
      button.removeEventListener('click', onClick)
      wrapper.removeEventListener('focusin', onFocusIn)
      wrapper.removeEventListener('focusout', onFocusOut)
      document.removeEventListener('click', onDocumentClick)
    }
  }, [viewportKey])

  return (
    <div className="nova u6CWYa_variable RF9BqW_variable _21VNNa_variable nMsRmG_variable">
      <div className="bg-nova-bg min-h-screen overflow-x-clip [--bleed:2px] [--font-editorial:var(--font-editorial-tight)] [--gutter:clamp(16px,16px_+_(100vw_-_768px)_*_44_/_256,60px)]">
        <SiteHeader markup={sharedMarkup.header} />
        <SiteMenu markup={sharedMarkup.menu} open={menuOpen} onClose={closeMenu} />
        <SiteContent markup={mainMarkup[viewportKey]} />
        <SiteFooter markup={sharedMarkup.footer} />
      </div>
    </div>
  )
}
