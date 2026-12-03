import { test, expect } from '@playwright/test'

test('each practitioner opens the right portrait and information with a desktop split layout', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  const section = page.locator('#mentors')
  const slot = section.locator('.mentor-stage-slot')
  const initialCard = section.getByRole('button', { name: /Product practitioner/ })
  await slot.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await initialCard.click({ trial: true })
  const initialPosition = await slot.evaluate(el => ({ top: el.getBoundingClientRect().top, scroll: window.scrollY }))
  for (const [title, image, topic] of [
    ['Product practitioner', 'product.svg', 'Customer discovery'],
    ['Engineering practitioner', 'engineering.svg', 'Software architecture'],
    ['AI practitioner', 'ai.svg', 'Applied AI workflow'],
  ]) {
    const panel = page.locator('#mentor-profile')
    if (title === 'Product practitioner') await initialCard.click()
    else await panel.getByRole('button', { name: title, exact: true }).click()
    await expect(slot.locator(':scope > #mentor-profile')).toHaveCount(1)
    await expect(section.locator('.mentor-layout')).toHaveCount(0)
    await expect(panel.getByRole('button', { name: title, exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(panel.getByRole('heading', { name: title })).toBeVisible()
    await expect(panel.locator('img')).toHaveAttribute('src', '/mentors/' + image)
    await expect(panel).toContainText(topic)
    await expect.poll(() => panel.locator('img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
    // Wait for the FLIP transform to finish; desktop needs no scrolling.
    await expect.poll(() => panel.locator('.mentor-profile-portrait').evaluate(el => el.getAnimations().length)).toBe(0)
    const layout = await panel.evaluate(el => {
      const portrait = el.querySelector('.mentor-profile-portrait')!.getBoundingClientRect()
      const info = el.querySelector('.mentor-profile-info')!.getBoundingClientRect()
      return { portraitRight: portrait.right, infoLeft: info.left }
    })
    expect(layout.portraitRight).toBeLessThan(layout.infoLeft)
    const position = await slot.evaluate(el => ({ top: el.getBoundingClientRect().top, scroll: window.scrollY }))
    expect(Math.abs(position.top - initialPosition.top)).toBeLessThan(2)
    expect(Math.abs(position.scroll - initialPosition.scroll)).toBeLessThan(2)
  }
  await page.keyboard.press('Escape')
  await expect(page.locator('#mentor-profile')).toHaveCount(0)
  await expect(section.getByRole('button', { name: /AI practitioner/ })).toBeFocused()
  await expect(page.locator('#robot-delivery')).toHaveCount(1)
  await expect(page.locator('.journey-section')).toHaveCount(1)
  expect(errors).toEqual([])
})

test('mobile portrait stacks above details and close restores the card', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const card = page.locator('#mentors').getByRole('button', { name: /Engineering practitioner/ })
  await card.click()
  const panel = page.locator('#mentor-profile')
  await expect(panel.getByRole('heading', { name: 'Engineering practitioner' })).toBeVisible()
  await expect(page.locator('.mentor-layout')).toHaveCount(0)
  await expect(page.locator('.mentor-stage-slot > #mentor-profile')).toHaveCount(1)
  await expect.poll(() => panel.locator('.mentor-profile-portrait').evaluate(el => el.getAnimations().length)).toBe(0)
  const layout = await panel.evaluate(el => {
    const portrait = el.querySelector('.mentor-profile-portrait')!.getBoundingClientRect()
    const info = el.querySelector('.mentor-profile-info')!.getBoundingClientRect()
    return { portraitBottom: portrait.bottom, infoTop: info.top }
  })
  expect(layout.portraitBottom).toBeLessThan(layout.infoTop)
  await panel.getByRole('button', { name: 'Close practitioner profile' }).click()
  await expect(panel).toHaveCount(0)
  await expect(card).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391)
})

test('reduced motion opens a profile without movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('#mentors').getByRole('button', { name: /AI practitioner/ }).click()
  const panel = page.locator('#mentor-profile')
  await expect(panel.getByRole('heading', { name: 'AI practitioner' })).toBeVisible()
  expect(await panel.locator('.mentor-profile-portrait').evaluate(el => el.getAnimations().length)).toBe(0)
})
