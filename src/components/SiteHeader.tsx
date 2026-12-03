import { html, stripRootElement } from '../utils/html'

type SiteHeaderProps = {
  markup: string
}

export function SiteHeader({ markup }: SiteHeaderProps) {
  return (
    <header
      className="z-50 w-full border-b border-nova-guide bg-black nova-desktop:sticky nova-desktop:top-0 transition-transform duration-500 ease-out motion-reduce:transition-none"
      dangerouslySetInnerHTML={html(stripRootElement(markup))}
    />
  )
}
