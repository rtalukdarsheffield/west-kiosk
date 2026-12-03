const CONFIG = {
  owner: 'rtalukdarsheffield',
  repo: 'west-kiosk',
  /** Live site content (updates iPad without rebuild) */
  liveBranch: 'gh-pages',
  livePath: 'content/kiosk.json',
  /** Source copy on main */
  sourceBranch: 'main',
  sourcePath: 'public/content/kiosk.json',
}

const TOKEN_KEY = 'west-kiosk-admin-token'

const app = document.getElementById('app')

/** @type {any} */
let content = null
/** @type {string | null} */
let liveSha = null
/** @type {string | null} */
let sourceSha = null
let view = 'home'
/** @type {string | null} */
let selectedPageId = null

function token() {
  return sessionStorage.getItem(TOKEN_KEY) || ''
}

function setStatus(message, kind = '') {
  const el = document.querySelector('[data-status]')
  if (!el) return
  el.textContent = message
  el.className = `status ${kind}`.trim()
}

function apiHeaders() {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token()}`,
    'X-GitHub-Api-Version': '2022-11-28',
  }
}

async function githubGetFile(branch, path) {
  const url = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}/contents/${path}?ref=${encodeURIComponent(branch)}`
  const res = await fetch(url, { headers: apiHeaders() })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`GitHub GET ${path} failed (${res.status}): ${body}`)
  }
  const data = await res.json()
  const decoded = decodeURIComponent(escape(atob(data.content.replace(/\n/g, ''))))
  return { sha: data.sha, json: JSON.parse(decoded) }
}

async function githubPutFile(branch, path, sha, json, message) {
  const body = JSON.stringify(json, null, 2) + '\n'
  const encoded = btoa(unescape(encodeURIComponent(body)))
  const url = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}/contents/${path}`
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      ...apiHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      content: encoded,
      sha,
      branch,
    }),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`GitHub PUT ${path} failed (${res.status}): ${err}`)
  }
  return res.json()
}

function pages() {
  return content?.pages || []
}

function textBlocks(page) {
  return (page.blocks || [])
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => ['paragraph', 'heading', 'callout', 'list', 'address'].includes(block.type))
}

function profileBlocks(page) {
  return (page.blocks || [])
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.type === 'profiles' || block.type === 'profile')
}

function embedBlocks(page) {
  return (page.blocks || [])
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.type === 'embed')
}

function renderLogin() {
  app.innerHTML = `
    <div class="login-wrap">
      <div class="login-card">
        <h1>WEST kiosk admin</h1>
        <p>Sign in with a GitHub personal access token that can write to <strong>${CONFIG.owner}/${CONFIG.repo}</strong>. The token stays in this browser tab only (session storage) and is never saved into the website files.</p>
        <div class="field">
          <label for="token">GitHub token</label>
          <input id="token" type="password" autocomplete="off" placeholder="ghp_… or github_pat_…" />
        </div>
        <ol class="list-plain">
          <li>GitHub → Settings → Developer settings → Personal access tokens</li>
          <li>Create a token with <strong>Contents: Read and write</strong> on this repo</li>
          <li>Paste it here, then load content</li>
        </ol>
        <div class="actions" style="margin-top:1rem">
          <button type="button" class="btn btn-primary" data-login>Open admin</button>
        </div>
        <p class="status err" data-status></p>
      </div>
    </div>`

  app.querySelector('[data-login]')?.addEventListener('click', async () => {
    const value = app.querySelector('#token')?.value?.trim()
    if (!value) {
      setStatus('Paste a GitHub token first.', 'err')
      return
    }
    sessionStorage.setItem(TOKEN_KEY, value)
    try {
      await loadFromGithub()
      render()
    } catch (err) {
      sessionStorage.removeItem(TOKEN_KEY)
      setStatus(String(err.message || err), 'err')
    }
  })
}

async function loadFromGithub() {
  setStatus('Loading content from GitHub…')
  const live = await githubGetFile(CONFIG.liveBranch, CONFIG.livePath)
  liveSha = live.sha
  content = live.json
  try {
    const source = await githubGetFile(CONFIG.sourceBranch, CONFIG.sourcePath)
    sourceSha = source.sha
  } catch {
    sourceSha = null
  }
  if (!selectedPageId && pages()[0]) selectedPageId = pages()[0].id
  setStatus('Content loaded.', 'ok')
}

async function saveToGithub() {
  if (!content || !liveSha) throw new Error('Nothing loaded to save')
  const message = `Update kiosk content via admin (${new Date().toISOString().slice(0, 16)})`
  setStatus('Saving to live site…')
  const liveResult = await githubPutFile(CONFIG.liveBranch, CONFIG.livePath, liveSha, content, message)
  liveSha = liveResult.content.sha

  if (sourceSha) {
    setStatus('Saving source copy on main…')
    const sourceResult = await githubPutFile(
      CONFIG.sourceBranch,
      CONFIG.sourcePath,
      sourceSha,
      content,
      message,
    )
    sourceSha = sourceResult.content.sha
  }

  setStatus('Saved. Refresh the iPad kiosk to see changes (usually under a minute).', 'ok')
}

function render() {
  if (!token()) {
    renderLogin()
    return
  }
  if (!content) {
    app.innerHTML = `<div class="panel" style="padding:1rem"><p>Loading…</p><p class="status" data-status></p></div>`
    loadFromGithub()
      .then(() => render())
      .catch((err) => {
        sessionStorage.removeItem(TOKEN_KEY)
        renderLogin()
        setTimeout(() => setStatus(String(err.message || err), 'err'), 0)
      })
    return
  }

  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div>
          <h1>WEST kiosk admin</h1>
          <p>Edits publish straight to the live GitHub Pages site.</p>
        </div>
        <div class="actions">
          <a class="btn" href="../" target="_blank" rel="noreferrer">Open kiosk</a>
          <button type="button" class="btn" data-reload>Reload</button>
          <button type="button" class="btn btn-primary" data-save>Save to GitHub</button>
          <button type="button" class="btn btn-danger" data-logout>Sign out</button>
        </div>
      </header>
      <p class="status" data-status>Ready.</p>
      <div class="layout">
        <aside class="panel sidebar">
          <h2>Sections</h2>
          <div class="nav-list">
            <button type="button" class="nav-btn ${view === 'home' ? 'active' : ''}" data-view="home">Home &amp; branding</button>
            <button type="button" class="nav-btn ${view === 'pages' ? 'active' : ''}" data-view="pages">Pages</button>
            <button type="button" class="nav-btn ${view === 'staff' ? 'active' : ''}" data-view="staff">Staff profiles</button>
            <button type="button" class="nav-btn ${view === 'survey' ? 'active' : ''}" data-view="survey">FFT survey embed</button>
          </div>
        </aside>
        <section class="panel editor" data-editor></section>
      </div>
    </div>`

  app.querySelector('[data-logout]')?.addEventListener('click', () => {
    sessionStorage.removeItem(TOKEN_KEY)
    content = null
    renderLogin()
  })
  app.querySelector('[data-reload]')?.addEventListener('click', async () => {
    try {
      await loadFromGithub()
      render()
      setStatus('Reloaded from GitHub.', 'ok')
    } catch (err) {
      setStatus(String(err.message || err), 'err')
    }
  })
  app.querySelector('[data-save]')?.addEventListener('click', async () => {
    try {
      readEditorIntoContent()
      await saveToGithub()
    } catch (err) {
      setStatus(String(err.message || err), 'err')
    }
  })
  app.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      readEditorIntoContent()
      view = btn.getAttribute('data-view') || 'home'
      render()
    })
  })

  renderEditor()
}

function renderEditor() {
  const host = app.querySelector('[data-editor]')
  if (!host) return

  if (view === 'home') {
    host.innerHTML = `
      <h2>Home &amp; branding</h2>
      <div class="field"><label>Version label</label><input data-field="version" value="${esc(content.version || '')}" /></div>
      <div class="field"><label>Brand</label><input data-field="brand" value="${esc(content.brand || '')}" /></div>
      <div class="field"><label>Tagline</label><input data-field="tagline" value="${esc(content.tagline || '')}" /></div>
      <div class="field"><label>Main menu intro</label><textarea data-field="homeIntro">${esc(content.homeIntro || '')}</textarea></div>
      <h2>Main menu tiles</h2>
      ${(content.homeTiles || [])
        .map(
          (tile, i) => `
        <div class="block-card">
          <h3>${esc(tile.title || tile.id)}</h3>
          <div class="field"><label>Title</label><input data-tile-title="${i}" value="${esc(tile.title || '')}" /></div>
          <div class="field"><label>Subtitle</label><input data-tile-sub="${i}" value="${esc(tile.subtitle || '')}" /></div>
        </div>`,
        )
        .join('')}`
    return
  }

  if (view === 'survey') {
    const feedback = pages().find((p) => p.id === 'care/feedback')
    const embeds = feedback ? embedBlocks(feedback) : []
    host.innerHTML = `
      <h2>Friends and Family Test embed</h2>
      <p class="hint">This is the survey framed inside the Service user feedback page.</p>
      ${
        embeds.length
          ? embeds
              .map(
                ({ block, index }) => `
          <div class="block-card">
            <h3>Embed #${index + 1}</h3>
            <div class="field"><label>Title</label><input data-embed-title="${index}" value="${esc(block.title || '')}" /></div>
            <div class="field"><label>Survey URL</label><input data-embed-src="${index}" value="${esc(block.src || '')}" /></div>
          </div>`,
              )
              .join('')
          : '<p class="hint">No embed block found on care/feedback.</p>'
      }`
    return
  }

  if (view === 'staff') {
    const staffPages = pages().filter((p) => profileBlocks(p).length)
    host.innerHTML = `
      <h2>Staff profiles</h2>
      <p class="hint">Edit names, roles, and detail lines. Photo filenames stay the same unless you rename media files in the repo.</p>
      ${staffPages
        .map((page) => {
          return `
          <div class="block-card">
            <h3>${esc(page.title)} <small>(${esc(page.id)})</small></h3>
            ${profileBlocks(page)
              .map(({ block, index }) => {
                const people = block.type === 'profile' ? [block] : block.people || []
                return people
                  .map(
                    (person, pi) => `
                  <div class="person-card">
                    <h3>${esc(person.name || 'Person')}</h3>
                    <div class="field"><label>Name</label><input data-person-name="${page.id}::${index}::${pi}" value="${esc(person.name || '')}" /></div>
                    <div class="field"><label>Role</label><input data-person-role="${page.id}::${index}::${pi}" value="${esc(person.role || '')}" /></div>
                    <div class="field"><label>Details (one per line: Label | Value)</label>
                      <textarea data-person-details="${page.id}::${index}::${pi}">${esc(
                        (person.details || []).map((d) => `${d.label} | ${d.value}`).join('\n'),
                      )}</textarea>
                    </div>
                  </div>`
                  )
                  .join('')
              })
              .join('')}
          </div>`
        })
        .join('')}`
    return
  }

  // pages view
  const page = pages().find((p) => p.id === selectedPageId) || pages()[0]
  selectedPageId = page?.id || null
  host.innerHTML = `
    <h2>Pages</h2>
    <div class="field">
      <label>Choose page</label>
      <select data-page-select>
        ${pages()
          .map(
            (p) =>
              `<option value="${esc(p.id)}" ${p.id === selectedPageId ? 'selected' : ''}>${esc(p.title)} (${esc(p.id)})</option>`,
          )
          .join('')}
      </select>
    </div>
    ${
      page
        ? `
      <div class="field"><label>Page title</label><input data-page-title value="${esc(page.title || '')}" /></div>
      ${textBlocks(page)
        .map(({ block, index }) => {
          if (block.type === 'list') {
            return `<div class="block-card"><h3>List</h3>
              <div class="field"><label>Items (one per line)</label>
              <textarea data-block-list="${index}">${esc((block.items || []).join('\n'))}</textarea></div></div>`
          }
          if (block.type === 'address') {
            return `<div class="block-card"><h3>Address</h3>
              <div class="field"><label>Lines (one per line)</label>
              <textarea data-block-address="${index}">${esc((block.lines || []).join('\n'))}</textarea></div></div>`
          }
          if (block.type === 'callout') {
            return `<div class="block-card"><h3>Callout</h3>
              <div class="field"><label>Title (optional)</label><input data-block-callout-title="${index}" value="${esc(block.title || '')}" /></div>
              <div class="field"><label>Text</label><textarea data-block-text="${index}">${esc(block.text || '')}</textarea></div></div>`
          }
          return `<div class="block-card"><h3>${block.type === 'heading' ? 'Heading' : 'Paragraph'}</h3>
            <div class="field"><label>Text</label><textarea data-block-text="${index}">${esc(block.text || '')}</textarea></div></div>`
        })
        .join('')}`
        : '<p class="hint">No pages found.</p>'
    }`

  host.querySelector('[data-page-select]')?.addEventListener('change', (e) => {
    readEditorIntoContent()
    selectedPageId = e.target.value
    renderEditor()
  })
}

function readEditorIntoContent() {
  if (!content) return
  const editor = app.querySelector('[data-editor]')
  if (!editor) return

  if (view === 'home') {
    const version = editor.querySelector('[data-field="version"]')
    const brand = editor.querySelector('[data-field="brand"]')
    const tagline = editor.querySelector('[data-field="tagline"]')
    const homeIntro = editor.querySelector('[data-field="homeIntro"]')
    if (version) content.version = version.value
    if (brand) content.brand = brand.value
    if (tagline) content.tagline = tagline.value
    if (homeIntro) content.homeIntro = homeIntro.value
    editor.querySelectorAll('[data-tile-title]').forEach((input) => {
      const i = Number(input.getAttribute('data-tile-title'))
      if (content.homeTiles?.[i]) content.homeTiles[i].title = input.value
    })
    editor.querySelectorAll('[data-tile-sub]').forEach((input) => {
      const i = Number(input.getAttribute('data-tile-sub'))
      if (content.homeTiles?.[i]) content.homeTiles[i].subtitle = input.value
    })
    return
  }

  if (view === 'survey') {
    const feedback = pages().find((p) => p.id === 'care/feedback')
    if (!feedback) return
    editor.querySelectorAll('[data-embed-src]').forEach((input) => {
      const i = Number(input.getAttribute('data-embed-src'))
      const block = feedback.blocks?.[i]
      if (block?.type === 'embed') block.src = input.value.trim()
    })
    editor.querySelectorAll('[data-embed-title]').forEach((input) => {
      const i = Number(input.getAttribute('data-embed-title'))
      const block = feedback.blocks?.[i]
      if (block?.type === 'embed') block.title = input.value.trim()
    })
    return
  }

  if (view === 'staff') {
    editor.querySelectorAll('[data-person-name]').forEach((input) => {
      const person = resolvePerson(input.getAttribute('data-person-name'))
      if (person) person.name = input.value
    })
    editor.querySelectorAll('[data-person-role]').forEach((input) => {
      const person = resolvePerson(input.getAttribute('data-person-role'))
      if (person) person.role = input.value
    })
    editor.querySelectorAll('[data-person-details]').forEach((input) => {
      const person = resolvePerson(input.getAttribute('data-person-details'))
      if (!person) return
      person.details = input.value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [label, ...rest] = line.split('|')
          return { label: (label || '').trim(), value: rest.join('|').trim() }
        })
    })
    return
  }

  if (view === 'pages' && selectedPageId) {
    const page = pages().find((p) => p.id === selectedPageId)
    if (!page) return
    const title = editor.querySelector('[data-page-title]')
    if (title) page.title = title.value
    editor.querySelectorAll('[data-block-text]').forEach((input) => {
      const i = Number(input.getAttribute('data-block-text'))
      if (page.blocks?.[i] && 'text' in page.blocks[i]) page.blocks[i].text = input.value
    })
    editor.querySelectorAll('[data-block-callout-title]').forEach((input) => {
      const i = Number(input.getAttribute('data-block-callout-title'))
      if (page.blocks?.[i]?.type === 'callout') page.blocks[i].title = input.value
    })
    editor.querySelectorAll('[data-block-list]').forEach((input) => {
      const i = Number(input.getAttribute('data-block-list'))
      if (page.blocks?.[i]?.type === 'list') {
        page.blocks[i].items = input.value
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
      }
    })
    editor.querySelectorAll('[data-block-address]').forEach((input) => {
      const i = Number(input.getAttribute('data-block-address'))
      if (page.blocks?.[i]?.type === 'address') {
        page.blocks[i].lines = input.value
          .split('\n')
          .map((line) => line.trimEnd())
          .filter((line) => line.length)
      }
    })
  }
}

function resolvePerson(key) {
  if (!key) return null
  const [pageId, blockIndex, personIndex] = key.split('::')
  const page = pages().find((p) => p.id === pageId)
  const block = page?.blocks?.[Number(blockIndex)]
  if (!block) return null
  if (block.type === 'profile') return block
  if (block.type === 'profiles') return block.people?.[Number(personIndex)] || null
  return null
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

render()
