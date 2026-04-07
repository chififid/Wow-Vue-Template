/**
 * URL normalization middleware.
 *
 * Enforces a single canonical form for every URL:
 *  1. Strip trailing slash   (/about/  → /about)
 *  2. Collapse double slashes (//about → /about)
 *  3. Lowercase the path      (/About  → /about)
 *  4. Legacy locale prefixes  (/ru/… → /…)
 *
 * All redirects are 301 so crawlers update their index.
 * Static assets and API routes are skipped.
 */
const SKIP_RE = /^\/(api|_nuxt|__nuxt)\//

const LEGACY_LOCALE_RE = /^\/(ru)(\/|$)/

export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  let path = url.pathname

  if (SKIP_RE.test(path)) return

  let changed = false

  // 1 ── collapse double slashes
  const collapsed = path.replace(/\/{2,}/g, '/')
  if (collapsed !== path) {
    path = collapsed
    changed = true
  }

  // 2 ── strip legacy locale prefix  (/ru/about → /about, /ru → /)
  if (LEGACY_LOCALE_RE.test(path)) {
    path = path.replace(LEGACY_LOCALE_RE, '/')
    if (path === '') path = '/'
    changed = true
  }

  // 3 ── strip trailing slash (keep root /)
  if (path !== '/' && path.endsWith('/')) {
    path = path.replace(/\/+$/, '')
    changed = true
  }

  // 4 ── lowercase
  const lower = path.toLowerCase()
  if (lower !== path) {
    path = lower
    changed = true
  }

  if (changed) {
    const target = path + url.search
    return sendRedirect(event, target, 301)
  }
})
