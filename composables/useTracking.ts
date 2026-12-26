export function trackRegisterClick(source: string, metadata?: Record<string, string>) {
  if (typeof window === 'undefined') return
  window.dataLayer?.push({
    event: 'register_cta_click',
    cta_location: source,
    ...(metadata ?? {}),
  })
}
