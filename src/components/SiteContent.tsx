import { html } from '../utils/html'

type SiteContentProps = {
  markup: string
}

export function SiteContent({ markup }: SiteContentProps) {
  return (
    <main
      className="@container/home mx-auto w-full max-w-360"
      dangerouslySetInnerHTML={html(markup)}
    />
  )
}
