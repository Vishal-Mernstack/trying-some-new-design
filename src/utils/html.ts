export const html = (value: string) => ({ __html: value })

export const stripRootElement = (markup: string) =>
  markup.replace(/^<[a-z][^>]*>/i, '').replace(/<\/[a-z][^>]*>$/i, '')
