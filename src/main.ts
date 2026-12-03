import './fonts/fonts.css'
import './style.css'
import { loadContent } from './content/site'
import { enterFullscreen, startIdleWatch } from './kiosk'
import { navigate, startRouter } from './router'
import { bindUI, renderRoute } from './render'

const root = document.querySelector<HTMLDivElement>('#app')
if (!root) throw new Error('#app missing')
const app: HTMLDivElement = root

bindUI(app)

function showIdleBanner(show: boolean): void {
  const banner = app.querySelector<HTMLElement>('[data-idle-banner]')
  if (banner) banner.hidden = !show
}

function formatClock(now: Date): { label: string; iso: string } {
  const label = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now)
  return { label, iso: now.toISOString() }
}

function tickClock(): void {
  const el = app.querySelector<HTMLTimeElement>('[data-live-clock]')
  if (!el) return
  const { label, iso } = formatClock(new Date())
  el.dateTime = iso
  el.textContent = label
}

let clockTimer: number | undefined
function startClock(): void {
  tickClock()
  if (clockTimer) window.clearInterval(clockTimer)
  clockTimer = window.setInterval(tickClock, 1000)
}

function boot(): void {
  startRouter((route) => {
    app.innerHTML = renderRoute(route)
    showIdleBanner(false)
    startClock()
    const main = app.querySelector('#main-content')
    main?.scrollTo({ top: 0 })
    window.scrollTo({ top: 0 })
  })

  startIdleWatch({
    onIdle: () => navigate('home'),
    onWarning: () => showIdleBanner(true),
    onActivity: () => showIdleBanner(false),
  })

  document.addEventListener(
    'pointerdown',
    () => {
      enterFullscreen()
    },
    { once: true },
  )
}

app.innerHTML = `<div class="boot-screen"><p>Loading Decisions Unit information…</p></div>`

loadContent()
  .then(() => boot())
  .catch((err) => {
    console.error(err)
    app.innerHTML = `<div class="boot-screen boot-error"><p>Could not load kiosk content.</p><p>${String(err)}</p></div>`
  })
