/*
 * Inline search for the local copy of the Skrooge API docs.
 *
 * Mintlify opens search as a modal over a dimmed page. Here the header field
 * itself becomes the input and results drop down right under it. Mintlify's
 * own trigger stays in the DOM (hidden) so React keeps its tree; ⌘K is caught
 * before Mintlify's listener so the modal never opens.
 *
 * Results come from Mintlify's own search API, the same request its modal
 * makes (POST leaves.mintlify.com/api/search/<subdomain>), one hit per page
 * like the modal shows.
 */
(function () {
  const PLACEHOLDER = 'Search the Skrooge docs'
  const SEARCH_URL = 'https://leaves.mintlify.com/api/search/skrooge-ai'

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  const mark = (text, words) => {
    let html = escapeHtml(text)
    words.forEach((w) => {
      html = html.replace(new RegExp(`(${escapeRe(escapeHtml(w))})`, 'gi'), '<mark>$1</mark>')
    })
    return html
  }

  const plain = (md) =>
    md
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[`*_>#|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

  const snippet = (text, words) => {
    const lower = text.toLowerCase()
    const at = Math.min(...words.map((w) => lower.indexOf(w)).filter((i) => i >= 0))
    if (!isFinite(at)) return text.slice(0, 160)
    const start = Math.max(0, at - 50)
    return (start > 0 ? '…' : '') + text.slice(start, start + 160) + (start + 160 < text.length ? '…' : '')
  }

  // Site prefix when hosted under a subpath (GitHub Pages copy): taken from
  // this script's own URL, empty on the local mirror.
  const BASE = (document.querySelector('script[src$="/api-docs/local/inline-search.js"]')?.getAttribute('src') || '')
    .replace(/\/local\/inline-search\.js$/, '')
  const hrefOf = (r) => {
    const path = BASE + (r.page === 'index' ? '/' : `/${r.page}`)
    return r.metadata?.hash ? `${path}#${r.metadata.hash}` : path
  }

  let pending = null
  async function search(query) {
    const q = query.trim()
    if (!q) return []
    pending?.abort()
    pending = new AbortController()
    const res = await fetch(SEARCH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q }),
      signal: pending.signal
    })
    if (!res.ok) throw new Error(`search ${res.status}`)
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    const seen = new Set()
    return ((await res.json()).results || [])
      .filter((r) => !seen.has(r.page) && seen.add(r.page))
      .map((r) => {
        const title = r.metadata?.title || r.header
        const crumbs = (r.metadata?.breadcrumbs || []).filter(Boolean)
        const path = [...crumbs, r.header !== title ? title : null].filter(Boolean).join(' › ')
        return { href: hrefOf(r), title: r.header || title, path, text: plain(r.content || ''), words }
      })
  }

  // ── UI ───────────────────────────────────────────────────────────────────
  let box, input, list, hint
  let results = []
  let active = -1

  let timer = null
  let lastQuery = ''

  function show(query, list_) {
    results = list_
    active = results.length ? 0 : -1
    if (!results.length) {
      list.innerHTML = `<div class="isearch__empty">No results for “${escapeHtml(query.trim())}”</div>`
    } else {
      list.innerHTML = results
        .map(
          (r, i) => `
        <a class="isearch__item${i === active ? ' is-active' : ''}" href="${r.href}" data-i="${i}" role="option">
          ${r.path ? `<span class="isearch__path">${escapeHtml(r.path)}</span>` : ''}
          <span class="isearch__title">${mark(r.title, r.words)}</span>
          <span class="isearch__snippet">${mark(snippet(r.text, r.words), r.words)}</span>
        </a>`
        )
        .join('')
    }
    list.hidden = false
  }

  function render(query) {
    lastQuery = query
    clearTimeout(timer)
    if (!query.trim()) {
      pending?.abort()
      results = []
      list.hidden = true
      return
    }
    timer = setTimeout(() => {
      search(query)
        .then((found) => query === lastQuery && show(query, found))
        .catch((e) => e.name !== 'AbortError' && query === lastQuery && show(query, []))
    }, 150)
  }

  function setActive(i) {
    if (!results.length) return
    active = (i + results.length) % results.length
    list.querySelectorAll('.isearch__item').forEach((el, n) => el.classList.toggle('is-active', n === active))
    list.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' })
  }

  function close() {
    list.hidden = true
  }

  function build(trigger) {
    box = document.createElement('div')
    box.className = 'isearch'
    box.setAttribute('role', 'search')

    const icon = trigger.querySelector('[data-search-item="trigger-icon"]')?.cloneNode(true)
    hint = trigger.querySelector('[data-search-item="trigger-hint"]')?.cloneNode(true)

    input = document.createElement('input')
    input.type = 'search'
    input.className = 'isearch__input'
    input.placeholder = PLACEHOLDER
    input.setAttribute('aria-label', PLACEHOLDER)
    input.autocomplete = 'off'
    input.spellcheck = false

    list = document.createElement('div')
    list.className = 'isearch__list'
    list.setAttribute('role', 'listbox')
    list.hidden = true

    const left = document.createElement('div')
    left.className = 'isearch__left'
    if (icon) left.append(icon)
    left.append(input)
    box.append(left)
    if (hint) box.append(hint)
    box.append(list)

    input.addEventListener('focus', () => {
      if (input.value && list.hidden) render(input.value)
    })
    input.addEventListener('input', () => {
      if (hint) hint.hidden = Boolean(input.value)
      render(input.value)
    })
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault()
        setActive(active + 1)
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault()
        setActive(active - 1)
      } else if (ev.key === 'Enter' && active >= 0) {
        ev.preventDefault()
        location.href = results[active].href
      } else if (ev.key === 'Escape') {
        if (input.value) {
          input.value = ''
          if (hint) hint.hidden = false
        }
        close()
        input.blur()
      }
    })
    list.addEventListener('mousemove', (ev) => {
      const item = ev.target.closest('.isearch__item')
      if (item) setActive(Number(item.dataset.i))
    })
    box.addEventListener('mousedown', (ev) => {
      if (ev.target === box || ev.target.closest('.isearch__left')) {
        if (ev.target !== input) ev.preventDefault()
        input.focus()
      }
    })
    return box
  }

  function mount() {
    const trigger = document.getElementById('search-bar-entry')
    if (!trigger) return
    trigger.classList.add('isearch-hidden-trigger')
    if (box && box.isConnected && box.previousElementSibling === trigger) return
    trigger.after(box || build(trigger))
  }

  // ⌘K / Ctrl+K: focus our field before Mintlify's listener opens the modal.
  window.addEventListener(
    'keydown',
    (ev) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k' && input && box.isConnected) {
        ev.preventDefault()
        ev.stopImmediatePropagation()
        input.focus()
        input.select()
      }
    },
    true
  )

  document.addEventListener('mousedown', (ev) => {
    if (box && list && !box.contains(ev.target)) close()
  })

  // React may re-render the header (hydration, client navigation): keep the
  // field mounted next to Mintlify's trigger.
  const start = () => {
    mount()
    new MutationObserver(mount).observe(document.body, { childList: true, subtree: true })
  }
  // Wait for React to finish hydrating the header: touching it earlier makes
  // React throw away the server HTML and re-render.
  const later = () => setTimeout(start, 400)
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later)
})()
