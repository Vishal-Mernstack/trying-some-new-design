import { html, stripRootElement } from '../utils/html'

type SiteFooterProps = {
  markup: string
}

export function SiteFooter({ markup }: SiteFooterProps) {
  return <footer className="w-full bg-black" dangerouslySetInnerHTML={html(stripRootElement(markup))} />
}
