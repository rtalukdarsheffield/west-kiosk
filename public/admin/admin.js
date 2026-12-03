const CONFIG = {
  owner: 'rtalukdarsheffield',
  repo: 'west-kiosk',
  liveBranch: 'gh-pages',
  livePath: 'content/kiosk.json',
  sourceBranch: 'main',
  sourcePath: 'public/content/kiosk.json',
  liveMediaPrefix: 'media',
  sourceMediaPrefix: 'public/media',
}

const TOKEN_KEY = 'west-kiosk-admin-token'
const STAFF_PAGE_IDS = ['staff/management', 'staff/nurses', 'staff/support', 'staff/admin']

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
/** @type {string} */
let selectedStaffPageId = 'staff/management'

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

function ensureProfilesBlock(page) {
  let entry = profileBlocks(page)[0]
  if (entry) {
    if (entry.block.type === 'profile') {
      page.blocks[entry.index] = {
        type: 'profiles',
        people: [
          {
            name: entry.block.name,
            role: entry.block.role,
            photo: entry.block.photo,
            details: entry.block.details || [],
          },
        ],
      }
      entry = { block: page.blocks[entry.index], index: entry.index }
    }
    if (!Array.isArray(entry.block.people)) entry.block.people = []
    return entry
  }
  page.blocks = page.blocks || []
  page.blocks.push({ type: 'profiles', people: [] })
  const index = page.blocks.length - 1
  return { block: page.blocks[index], index }
}

function staffPeople(page) {
  const entry = ensureProfilesBlock(page)
  return entry.block.people
}

function mediaUrl(path) {
  if (!path) return ''
  const clean = String(path).replace(/^\.\//, '')
  return `../${clean}?v=${Date.now()}`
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

async function githubGetRawMeta(branch, path) {
  const url = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}/contents/${path}?ref=${encodeURIComponent(branch)}`
  const res = await fetch(url, { headers: apiHeaders() })
  if (res.status === 404) return null
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`GitHub GET ${path} failed (${res.status}): ${body}`)
  }
  return res.json()
}

async function githubPutFile(branch, path, sha, json, message) {
  const body = JSON.stringify(json, null, 2) + '\n'
  const encoded = btoa(unescape(encodeURIComponent(body)))
  return githubPutRaw(branch, path, sha, encoded, message)
}

async function githubPutRaw(branch, path, sha, base64Content, message) {
  const url = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}/contents/${path}`
  const payload = {
    message,
    content: base64Content,
    branch,
  }
  if (sha) payload.sha = sha
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      ...apiHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`GitHub PUT ${path} failed (${res.status}): ${err}`)
  }
  return res.json()
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error || new Error('Could not read file'))
    reader.readAsDataURL(file)
  })
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not load image'))
    img.src = src
  })
}

async function compressImageFile(file, maxSize = 900) {
  const dataUrl = await readFileAsDataURL(file)
  const img = await loadImage(dataUrl)
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
  const width = Math.max(1, Math.round(img.width * scale))
  const height = Math.max(1, Math.round(img.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas not available')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, width, height)
  ctx.drawImage(img, 0, 0, width, height)
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86))
  if (!blob) throw new Error('Could not compress image')
  const buffer = await blob.arrayBuffer()
  return {
    base64: arrayBufferToBase64(buffer),
    filename: `staff-${Date.now()}.jpg`,
  }
}

async function uploadStaffPhoto(file) {
  const { base64, filename } = await compressImageFile(file)
  const message = `Upload staff photo ${filename} via admin`
  const livePath = `${CONFIG.liveMediaPrefix}/${filename}`
  const sourcePath = `${CONFIG.sourceMediaPrefix}/${filename}`

  const liveMeta = await githubGetRawMeta(CONFIG.liveBranch, livePath)
  await githubPutRaw(CONFIG.liveBranch, livePath, liveMeta?.sha || null, base64, message)

  try {
    const sourceMeta = await githubGetRawMeta(CONFIG.sourceBranch, sourcePath)
    await githubPutRaw(CONFIG.sourceBranch, sourcePath, sourceMeta?.sha || null, base64, message)
  } catch (err) {
    console.warn('Source media upload failed', err)
  }

  return `media/${filename}`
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
  if (!STAFF_PAGE_IDS.includes(selectedStaffPageId)) selectedStaffPageId = STAFF_PAGE_IDS[0]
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
    renderStaffEditor(host)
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

function renderStaffEditor(host) {
  const staffPages = STAFF_PAGE_IDS.map((id) => pages().find((p) => p.id === id)).filter(Boolean)
  if (!staffPages.length) {
    host.innerHTML = `<h2>Staff profiles</h2><p class="hint">No staff profile pages found.</p>`
    return
  }
  if (!staffPages.some((p) => p.id === selectedStaffPageId)) {
    selectedStaffPageId = staffPages[0].id
  }
  const page = staffPages.find((p) => p.id === selectedStaffPageId)
  const people = staffPeople(page)
  const profiles = profileBlocks(page)[0]
  const blockIndex = profiles.index

  host.innerHTML = `
    <h2>Staff profiles</h2>
    <p class="hint">Add, edit, or remove people. Change a photo by choosing a new image, then click <strong>Save to GitHub</strong> so the kiosk picks up the profile text changes.</p>
    <div class="field">
      <label>Team</label>
      <select data-staff-team>
        ${staffPages
          .map(
            (p) =>
              `<option value="${esc(p.id)}" ${p.id === selectedStaffPageId ? 'selected' : ''}>${esc(p.title)} (${peopleCount(p)} people)</option>`,
          )
          .join('')}
      </select>
    </div>
    <div class="actions" style="margin-bottom:1rem">
      <button type="button" class="btn btn-primary" data-add-person>Add person</button>
    </div>
    <div data-staff-list>
      ${people
        .map(
          (person, pi) => `
        <div class="person-card" data-person-card="${pi}">
          <div class="person-head">
            <div class="person-photo-wrap">
              ${
                person.photo
                  ? `<img class="person-photo" src="${esc(mediaUrl(person.photo))}" alt="" />`
                  : `<div class="person-photo person-photo-empty">No photo</div>`
              }
            </div>
            <div class="person-head-copy">
              <h3>${esc(person.name || 'New person')}</h3>
              <p class="hint">${esc(person.role || 'No role set')}</p>
            </div>
          </div>
          <div class="field"><label>Name</label><input data-person-name="${page.id}::${blockIndex}::${pi}" value="${esc(person.name || '')}" /></div>
          <div class="field"><label>Role</label><input data-person-role="${page.id}::${blockIndex}::${pi}" value="${esc(person.role || '')}" /></div>
          <div class="field"><label>Details (one per line: Label | Value)</label>
            <textarea data-person-details="${page.id}::${blockIndex}::${pi}">${esc(
              (person.details || []).map((d) => `${d.label} | ${d.value}`).join('\n'),
            )}</textarea>
          </div>
          <div class="field">
            <label>Photo</label>
            <input type="file" accept="image/*" data-person-photo="${page.id}::${blockIndex}::${pi}" />
            <p class="hint">JPG/PNG. Image is resized automatically before upload.</p>
          </div>
          <div class="actions">
            <button type="button" class="btn btn-danger" data-delete-person="${pi}">Delete person</button>
          </div>
        </div>`,
        )
        .join('') || '<p class="hint">No people in this team yet. Click Add person.</p>'}
    </div>`

  host.querySelector('[data-staff-team]')?.addEventListener('change', (e) => {
    readEditorIntoContent()
    selectedStaffPageId = e.target.value
    renderEditor()
  })

  host.querySelector('[data-add-person]')?.addEventListener('click', () => {
    readEditorIntoContent()
    const current = pages().find((p) => p.id === selectedStaffPageId)
    if (!current) return
    const list = staffPeople(current)
    list.push({
      name: 'New staff member',
      role: current.title || 'Staff',
      photo: '',
      details: [
        { label: 'Likes', value: '' },
        { label: 'Favourite film', value: '' },
      ],
    })
    renderEditor()
    setStatus('Added a new person. Fill in details, then Save to GitHub.', 'ok')
  })

  host.querySelectorAll('[data-delete-person]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.getAttribute('data-delete-person'))
      readEditorIntoContent()
      const current = pages().find((p) => p.id === selectedStaffPageId)
      if (!current) return
      const list = staffPeople(current)
      const person = list[index]
      if (!person) return
      if (!confirm(`Delete ${person.name || 'this person'}?`)) return
      list.splice(index, 1)
      renderEditor()
      setStatus('Person removed locally. Click Save to GitHub to publish.', 'ok')
    })
  })

  host.querySelectorAll('[data-person-photo]').forEach((input) => {
    input.addEventListener('change', async () => {
      const key = input.getAttribute('data-person-photo')
      const file = input.files?.[0]
      if (!key || !file) return
      readEditorIntoContent()
      const person = resolvePerson(key)
      if (!person) return
      try {
        setStatus(`Uploading photo for ${person.name || 'staff member'}…`)
        const path = await uploadStaffPhoto(file)
        person.photo = path
        renderEditor()
        setStatus('Photo uploaded. Click Save to GitHub to update the profile record.', 'ok')
      } catch (err) {
        setStatus(String(err.message || err), 'err')
      } finally {
        input.value = ''
      }
    })
  })
}

function peopleCount(page) {
  try {
    return staffPeople(page).length
  } catch {
    return 0
  }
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
