import { useEffect, useState } from 'react'
import { type ViewportMarkupKey, viewportKeys } from '../data/siteMarkup'

const keyForWidth = (width: number): ViewportMarkupKey => {
  if (width >= 1366) return 1440
  if (width >= 1024) return 1280
  if (width >= 768) return 768
  if (width >= 375) return 390
  return 360
}

export function useViewportMarkup(): ViewportMarkupKey {
  const [key, setKey] = useState<ViewportMarkupKey>(() =>
    typeof window === 'undefined' ? viewportKeys[0] : keyForWidth(window.innerWidth),
  )

  useEffect(() => {
    const update = () => setKey(keyForWidth(window.innerWidth))
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return key
}
