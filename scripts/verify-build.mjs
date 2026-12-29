import { readFile, readdir } from 'node:fs/promises'
import { join, relative, resolve, sep } from 'node:path'
import { normalizeBase } from '../src/utils/paths.ts'

const base = normalizeBase(process.env.BASE_PATH)
const origin = 'https://portfolio.invalid'
const requiredFiles = ['index.html', 'print/index.html', 'projects/gamerin/index.html', 'projects/ieum/index.html', 'projects/ieum-tour/index.html', 'portfolio.pdf']
const privateNames = new Set(['docs', 'AGENTS.md', 'CLAUDE.md', '.agents', '.claude', 'skills-lock.json', '_workspace'])
const draftSlug = /template-springboot/i

// Match attributes on tags and skip comments and raw text in generated HTML.
const tags = /<!--[\s\S]*?-->|<(script|style|title|textarea)(?=[\s>])((?:[^"'<>]|"[^"]*"|'[^']*')*)>[\s\S]*?<\/\1\s*>|<[a-z][\w:-]*((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi
const attributes = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g

async function verifyBuild() {
  const dist = resolve('dist')
  const entries = await readdir(dist, { recursive: true, withFileTypes: true })
  const errors = []
  const files = new Set()

  for (const entry of entries) {
    const file = relative(dist, join(entry.parentPath, entry.name)).split(sep).join('/')
    if (privateNames.has(entry.name)) errors.push(`Private artifact: ${file}`)
    if (draftSlug.test(file)) errors.push(`Draft path exposed: ${file}`)
    if (entry.isSymbolicLink()) errors.push(`Symbolic link in build: ${file}`)
    if (entry.isFile() && !file.split('/').some(name => privateNames.has(name))) files.add(file)
  }

  for (const file of requiredFiles) {
    if (!files.has(file)) errors.push(`Missing dist/${file}`)
  }

  const pdf = files.has('portfolio.pdf') ? await readFile(join(dist, 'portfolio.pdf')) : null
  if (pdf && pdf.subarray(0, 5).toString() !== '%PDF-') errors.push('Invalid PDF signature: portfolio.pdf')

  const htmlFiles = [...files].filter(file => /\.html$/i.test(file))
  const idsByFile = new Map(htmlFiles.map(file => [file, new Set()]))
  const anchors = []
  let links = 0
  for (const file of htmlFiles) {
    const html = await readFile(join(dist, file), 'utf8')
    if (draftSlug.test(html)) errors.push(`Draft slug exposed in ${file}`)

    const pagePath = file.split('/').map(encodeURIComponent).join('/').replace(/(^|\/)index\.html$/, '$1')
    const pageUrl = new URL(`${base}${pagePath}`, origin)

    for (const tag of html.matchAll(tags)) {
      const markup = tag[2] ?? tag[3] ?? ''
      for (const [, name, doubleQuoted, singleQuoted, unquoted] of markup.matchAll(attributes)) {
        const link = (doubleQuoted ?? singleQuoted ?? unquoted ?? '').trim().replace(/&amp;/gi, '&')
        if (name.toLowerCase() === 'id') idsByFile.get(file).add(link)
        if (!/^(?:href|src)$/i.test(name)) continue
        if (/^(?:https?:\/\/|\/\/|mailto:|tel:|data:|javascript:)/i.test(link)) continue
        links += 1

        try {
          if (link === '#') {
            errors.push(`${file}: Empty anchor #`)
            continue
          }
          const url = new URL(link, pageUrl)
          if (url.origin !== origin || !url.pathname.startsWith(base) || (link.startsWith('/') && !link.startsWith(base))) {
            errors.push(`${file}: ${link} is outside BASE_PATH ${base}`)
            continue
          }
          const target = decodeURIComponent(url.pathname.slice(base.length))
          const index = target.endsWith('/') || !target ? `${target}index.html` : `${target}/index.html`
          const destination = files.has(target) ? target : index
          if (!files.has(destination)) errors.push(`${file}: ${link} has no matching build file`)
          if (url.hash && idsByFile.has(destination)) {
            anchors.push({ file, link, destination, id: decodeURIComponent(url.hash.slice(1)) })
          }
        } catch {
          errors.push(`${file}: Invalid URL ${link}`)
        }
      }
    }
  }

  for (const { file, link, destination, id } of anchors) {
    if (!idsByFile.get(destination).has(id)) errors.push(`${file}: ${link} has no matching HTML id`)
  }

  if (errors.length) {
    console.error(`Build verification failed (${errors.length} errors):\n${errors.map(error => `- ${error}`).join('\n')}`)
    process.exitCode = 1
    return
  }
  console.log(`Build verified (${htmlFiles.length} HTML files, ${links} internal links, ${pdf.length} PDF bytes).`)
}

try {
  await verifyBuild()
} catch (error) {
  console.error(`Build verification failed: ${error.message}`)
  process.exitCode = 1
}
