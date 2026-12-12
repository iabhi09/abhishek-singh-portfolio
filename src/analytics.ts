type AnalyticsEvent = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: AnalyticsEvent
  }
}

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

export function initialiseAnalytics() {
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId)) return

  window.dataLayer = window.dataLayer || []
  // Use Google's standard gtag queue format so commands are processed reliably.
  window.gtag = function (..._args: unknown[]) {
    window.dataLayer?.push(arguments)
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)

  window.gtag('js', new Date())
  window.gtag('config', measurementId, { send_page_view: true })

  // Record interaction categories and public destination domains only.
  // Do not send email addresses, form contents, names or other personal data.
  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const link = target.closest('a')
    if (!(link instanceof HTMLAnchorElement)) return

    const href = link.getAttribute('href') || ''
    const label = (link.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80)

    if (href.startsWith('mailto:')) {
      window.gtag?.('event', 'contact_click', { contact_method: 'email', link_text: label })
      return
    }

    if (!/^https?:\/\//i.test(href)) return
    let destination: URL
    try { destination = new URL(href, window.location.href) } catch { return }

    const domain = destination.hostname.replace(/^www\./, '')
    const social = domain === 'linkedin.com' || domain === 'github.com'
    const project = Boolean(link.closest('.project-row, .insight-card')) || link.classList.contains('project-link')
    const eventName = social ? 'social_link_click' : project ? 'project_click' : 'external_link_click'

    window.gtag?.('event', eventName, { link_domain: domain, link_text: label })
  })
}
