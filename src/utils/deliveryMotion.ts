export const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
export const ease = (value: number) => {
  const x = clamp01(value)
  return x * x * (3 - 2 * x)
}
export const phase = (progress: number, start: number, end: number) => ease((progress - start) / (end - start))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function deliveryFrame(raw: number) {
  const p = clamp01(raw)
  const arrive = phase(p, 0, 0.29)
  const offer = phase(p, 0.27, 0.54)
  const handoff = phase(p, 0.52, 0.74)
  return {
    arrive,
    offer,
    handoff,
    sceneOpacity: 1 - phase(p, 0.60, 0.78),
    noteOpacity: phase(p, 0.55, 0.77),
    noteScale: mix(0.82, 1, phase(p, 0.55, 0.79)),
    readable: p >= 0.77,
    stage: p < 0.29 ? 'approach' : p < 0.55 ? 'offer' : p < 0.77 ? 'deliver' : 'read',
  } as const
}
