export function normalizeBase(base?: string): string {
  const path = (base ?? '').trim().replace(/\/+/g, '/').replace(/^\/|\/$/g, '')
  return path ? `/${path}/` : '/'
}

export function withBase(path: string, base?: string): string {
  const trimmed = path.trim()
  if (/^(?:https?:\/\/|mailto:|tel:|#)/i.test(trimmed)) return path

  const normalized = normalizeBase(base ?? (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL)
  const pathname = trimmed.split(/[?#]/, 1)[0] ?? ''
  const suffix = trimmed.slice(pathname.length)
  const absolute = `/${pathname.replace(/\/+/g, '/').replace(/^\//, '')}`

  if (`${absolute}/` === normalized) return `${normalized}${suffix}`
  return `${absolute.startsWith(normalized) ? absolute : normalized + absolute.slice(1)}${suffix}`
}
