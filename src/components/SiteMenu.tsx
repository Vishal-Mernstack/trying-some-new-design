import { useEffect, useRef } from 'react'
import { html, stripRootElement } from '../utils/html'

type SiteMenuProps = {
  markup: string
  open: boolean
  onClose: () => void
}

export function SiteMenu({ markup, open, onClose }: SiteMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    const backdrop = menu.querySelector<HTMLElement>(':scope > div[aria-hidden="true"]')
    const panels = [...menu.children].filter(
      (child): child is HTMLElement =>
        child.tagName === 'ASIDE' || child.classList.contains('nova-desktop:hidden'),
    )

    backdrop?.classList.toggle('opacity-100', open)
    backdrop?.classList.toggle('opacity-0', !open)

    panels.forEach((panel) => {
      panel.classList.toggle('translate-x-0', open)
      panel.classList.toggle('translate-x-full', !open)
    })

    const closeButtons = [...menu.querySelectorAll<HTMLElement>('[aria-label="Close menu"]')]
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    closeButtons.forEach((button) => button.addEventListener('click', onClose))
    backdrop?.addEventListener('click', onClose)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      closeButtons.forEach((button) => button.removeEventListener('click', onClose))
      backdrop?.removeEventListener('click', onClose)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [markup, open, onClose])

  return (
    <div
      ref={menuRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className={`fixed inset-0 z-90 overflow-hidden transition-[visibility] duration-0 ${
        open ? 'visible' : 'pointer-events-none invisible delay-[600ms]'
      }`}
      inert={!open}
      dangerouslySetInnerHTML={html(stripRootElement(markup))}
    />
  )
}
