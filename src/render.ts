import { getPage, getSection, site } from './content/site'
import type { Page, PageBlock } from './content/types'
import { navigate } from './router'

function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

function renderBlock(block: PageBlock): string {
  switch (block.type) {
    case 'paragraph':
      return `<p class="prose">${esc(block.text)}</p>`
    case 'heading':
      return `<h3 class="block-heading">${esc(block.text)}</h3>`
    case 'list':
      return `<ul class="bullet-list">${block.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
    case 'address':
      return `<address class="address-block">${block.lines.map((l) => `<div>${esc(l)}</div>`).join('')}</address>`
    case 'callout':
      return `<aside class="callout callout-${block.tone ?? 'info'}">${
        block.title ? `<strong>${esc(block.title)}</strong>` : ''
      }<p>${esc(block.text)}</p></aside>`
    case 'image':
      return `<figure class="media-figure media-figure-contain"><img src="${esc(block.src)}" alt="${esc(block.alt)}" loading="lazy" /></figure>`
    case 'gallery':
      return `<div class="gallery">${block.images
        .map((img) => {
          const fitClass = img.fit === 'contain' ? ' media-figure-contain' : ''
          const caption = img.caption
            ? `<figcaption class="media-caption">${esc(img.caption)}</figcaption>`
            : ''
          return `<figure class="media-figure${fitClass}"><img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy" />${caption}</figure>`
        })
        .join('')}</div>`
    case 'profile':
      return renderProfiles([block])
    case 'profiles':
      return renderProfiles(block.people)
    case 'tiles':
      return `<div class="tile-grid">${block.items
        .map(
          (item) => `
        <button type="button" class="tile" data-nav="${esc(item.id)}">
          <span class="tile-title">${esc(item.title)}</span>
          ${item.subtitle ? `<span class="tile-sub">${esc(item.subtitle)}</span>` : ''}
        </button>`,
        )
        .join('')}</div>`
    case 'prohibited':
      return `<div class="prohibited-grid">${block.items
        .map(
          (item) => `
        <div class="prohibited-item">
          <span class="prohibited-badge" aria-hidden="true">${esc(item.icon)}</span>
          <span class="prohibited-label">${esc(item.label)}</span>
        </div>`,
        )
        .join('')}</div>`
    case 'medSearch':
      return `
        <div class="med-search" data-med-search>
          <label class="med-search-label" for="med-query">Search medications</label>
          <input id="med-query" class="med-search-input" type="search" inputmode="search" autocomplete="off" placeholder="Type a medication name…" />
          <div class="med-az" role="group" aria-label="Jump to letter">
            ${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
              .split('')
              .map((l) => `<button type="button" class="az-btn" data-letter="${l}">${l}</button>`)
              .join('')}
          </div>
          <ul class="med-list" data-med-list>
            ${block.drugs.map((d) => `<li data-name="${esc(d.toLowerCase())}" data-letter="${esc(d[0]!.toUpperCase())}"><button type="button" class="med-item" data-drug="${esc(d)}">${esc(d)}</button></li>`).join('')}
          </ul>
          <p class="med-hint" data-med-hint hidden></p>
        </div>`
    case 'embed': {
      const cover = block.coverBottomPx ?? 56
      const minHeight = block.minHeightPx ?? 640
      return `
        <div class="embed-frame" style="--embed-min-height: ${minHeight}px; --embed-cover: ${cover}px">
          <iframe
            class="embed-frame-iframe"
            src="${esc(block.src)}"
            title="${esc(block.title)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allow="fullscreen"
          ></iframe>
          <div class="embed-frame-cover" aria-hidden="true"></div>
        </div>`
    }
    default:
      return ''
  }
}

function renderProfiles(
  people: { name: string; role: string; photo?: string; details: { label: string; value: string }[] }[],
): string {
  return `<div class="profile-grid">${people
    .map((person) => {
      const photo = person.photo
        ? `<div class="portrait"><img src="${esc(person.photo)}" alt="${esc(person.name)}" loading="lazy" /></div>`
        : `<div class="avatar" aria-hidden="true">${esc(initials(person.name))}</div>`
      return `
    <article class="profile-card ${person.photo ? 'has-photo' : ''}">
      ${photo}
      <div class="profile-body">
        <h3>${esc(person.name)}</h3>
        <p class="role">${esc(person.role)}</p>
        <dl>
          ${person.details
            .map(
              (d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`,
            )
            .join('')}
        </dl>
      </div>
    </article>`
    })
    .join('')}</div>`
}

function shell(opts: {
  title: string
  sectionId?: string
  body: string
  prev?: string
  next?: string
  isHome?: boolean
}): string {
  const section = opts.sectionId ? getSection(opts.sectionId) : undefined

  return `
  <div class="app-shell ${opts.isHome ? 'is-home' : ''}">
    <header class="topbar">
      <button type="button" class="brand" data-nav="home" aria-label="Home">
        <img class="trust-logo" src="media/nhs-trust-logo.png" alt="Sheffield Health Partnership University NHS Foundation Trust" />
      </button>
      <div class="topbar-meta">
        <time class="live-clock" data-live-clock datetime=""> </time>
        <button type="button" class="btn-home" data-nav="home">Home</button>
      </div>
    </header>

    <div class="layout">
      ${
        !opts.isHome
          ? `<nav class="sidenav" aria-label="Sections">
        <button type="button" class="side-link side-home" data-nav="home">Home Screen</button>
        ${site.sections
          .map((s) => {
            const active = s.id === opts.sectionId ? 'is-active' : ''
            return `<button type="button" class="side-link ${active}" data-nav="${esc(s.hubPageId)}">${esc(s.navLabel)}</button>`
          })
          .join('')}
      </nav>`
          : ''
      }

      <main class="content" id="main-content">
        ${
          opts.isHome
            ? ''
            : `<div class="content-header">
          ${section ? `<p class="eyebrow">${esc(section.title)}</p>` : ''}
          <h1>${esc(opts.title)}</h1>
        </div>`
        }
        <div class="content-body">
          ${opts.body}
        </div>
        ${
          opts.prev || opts.next
            ? `<div class="pager">
            ${opts.prev ? `<button type="button" class="btn-pager" data-nav="${esc(opts.prev)}">Previous</button>` : '<span></span>'}
            ${opts.next ? `<button type="button" class="btn-pager primary" data-nav="${esc(opts.next)}">Next</button>` : '<span></span>'}
          </div>`
            : ''
        }
      </main>
    </div>
    <div class="idle-banner" data-idle-banner hidden>Returning to home soon — touch the screen to stay here.</div>
  </div>`
}

export function renderWelcome(): string {
  return `
  <div class="welcome-screen">
    <header class="welcome-top">
      <button type="button" class="welcome-qr-card" data-nav="care/feedback" aria-label="Open Friends and Family Test feedback page">
        <img class="welcome-qr" src="media/qr-friends-family.png?v=fft" alt="Friends and Family Test QR code" />
        <div class="welcome-qr-copy">
          <p class="welcome-qr-title">Friends and Family Test</p>
          <p class="welcome-qr-text">Scan with your phone, or tap here to complete the Friends and Family Test on this screen.</p>
        </div>
      </button>
      <div class="welcome-logos">
        <img class="welcome-trust" src="media/nhs-trust-logo.png" alt="NHS Foundation Trust" />
        <img class="welcome-flourish" src="media/image4.png" alt="Improving lives" />
      </div>
    </header>

    <div class="welcome-centre">
      <div class="welcome-atmosphere" aria-hidden="true">
        <img class="welcome-tree" src="media/image1.png" alt="" />
      </div>
      <div class="welcome-copy">
        <p class="welcome-line">Welcome to the</p>
        <h1 class="welcome-title">DECISIONS UNIT</h1>
        <p class="welcome-sub">Ward Electronic Service-User Terminal</p>
        <button type="button" class="welcome-menu-btn" data-nav="menu">MAIN MENU</button>
      </div>
    </div>

    <footer class="welcome-bottom">
      <img class="welcome-lines" src="media/image2.jpeg" alt="" aria-hidden="true" />
      <p class="welcome-version">Version: ${esc(site.version)}</p>
    </footer>
    <div class="idle-banner" data-idle-banner hidden>Returning to home soon — touch the screen to stay here.</div>
  </div>`
}

export function renderMenu(): string {
  return shell({
    title: 'Main menu',
    isHome: true,
    body: `
      <div class="menu-screen">
        <p class="menu-lead">${esc(site.homeIntro)}</p>
        <div class="menu-grid">
          ${site.homeTiles
            .map(
              (tile) => `
            <button type="button" class="menu-tile accent-${esc(tile.accent)}" data-nav="${esc(tile.route)}">
              <span class="menu-tile-copy">
                <span class="menu-tile-title">${esc(tile.title)}</span>
                <span class="menu-tile-sub">${esc(tile.subtitle)}</span>
              </span>
              ${
                tile.image
                  ? `<span class="menu-tile-visual${tile.imagePosition === 'top' ? ' pos-top' : ''}${tile.image?.endsWith('.svg') ? ' is-graphic' : ''}"><img src="${esc(tile.image)}" alt="${esc(tile.imageAlt ?? '')}" /></span>`
                  : ''
              }
            </button>`,
            )
            .join('')}
        </div>
      </div>
    `,
  })
}

export function renderHome(): string {
  return renderWelcome()
}

export function renderPage(page: Page): string {
  const body = page.blocks.map(renderBlock).join('')
  return shell({
    title: page.title,
    sectionId: page.section,
    body,
    prev: page.prev,
    next: page.next,
  })
}

export function renderRoute(route: string): string {
  if (route === 'home' || route === '') return renderWelcome()
  if (route === 'menu') return renderMenu()
  const page = getPage(route)
  if (!page) {
    return shell({
      title: 'Page not found',
      body: `<p class="prose">That screen could not be found.</p>
        <button type="button" class="tile" data-nav="home">Return home</button>`,
    })
  }
  return renderPage(page)
}

export function bindUI(root: HTMLElement): void {
  root.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-nav]')
    if (target?.dataset.nav) {
      navigate(target.dataset.nav)
      return
    }

    const az = (e.target as HTMLElement).closest<HTMLElement>('[data-letter]')
    if (az?.dataset.letter && az.classList.contains('az-btn')) {
      const list = root.querySelector<HTMLElement>('[data-med-list]')
      const first = list?.querySelector<HTMLElement>(`li[data-letter="${az.dataset.letter}"]`)
      first?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    const drugBtn = (e.target as HTMLElement).closest<HTMLElement>('[data-drug]')
    if (drugBtn?.dataset.drug) {
      const hint = root.querySelector<HTMLElement>('[data-med-hint]')
      if (hint) {
        hint.hidden = false
        hint.textContent = `${drugBtn.dataset.drug}: please ask a member of staff for a printed information leaflet about this medication.`
      }
    }
  })

  root.addEventListener('input', (e) => {
    const input = e.target as HTMLInputElement
    if (!input.matches('.med-search-input')) return
    const q = input.value.trim().toLowerCase()
    const items = root.querySelectorAll<HTMLElement>('[data-med-list] li')
    items.forEach((li) => {
      const name = li.dataset.name ?? ''
      li.hidden = Boolean(q) && !name.includes(q)
    })
  })
}
