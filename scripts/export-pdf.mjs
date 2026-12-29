import { execFile } from 'node:child_process'
import { once } from 'node:events'
import { constants } from 'node:fs'
import { access, copyFile, mkdir, mkdtemp, readFile, realpath, rm, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { delimiter, extname, join, resolve, sep } from 'node:path'
import { promisify } from 'node:util'
import { normalizeBase } from '../src/utils/paths.ts'

const base = normalizeBase(process.env.BASE_PATH)
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
}

async function findChrome() {
  const names = ['google-chrome', 'chromium', 'chromium-browser']
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ...(process.env.PATH ?? '').split(delimiter).flatMap(directory => names.map(name => join(directory, name))),
  ]

  for (const candidate of candidates.filter(Boolean)) {
    const executable = resolve(candidate)
    if (!(await stat(executable).catch(() => null))?.isFile()) continue
    if (await access(executable, constants.X_OK).then(() => true, () => false)) return executable
  }
  throw new Error('Chrome executable not found. Set CHROME_PATH to the installed browser.')
}

async function serve(dist, request, response) {
  try {
    const { pathname } = new URL(request.url, 'http://127.0.0.1')
    if (!pathname.startsWith(base)) throw new Error('Path outside the site base')

    const target = resolve(dist, decodeURIComponent(pathname.slice(base.length)))
    if (target !== dist && !target.startsWith(`${dist}${sep}`)) throw new Error('Path outside dist')

    const entry = (await stat(target)).isDirectory() ? join(target, 'index.html') : target
    const file = await realpath(entry)
    if (!file.startsWith(`${dist}${sep}`) || !(await stat(file)).isFile()) throw new Error('Invalid build file')

    const body = await readFile(file)
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(file).toLowerCase()] ?? 'application/octet-stream' })
    response.end(body)
  } catch {
    response.writeHead(404).end('Not found')
  }
}

async function exportPdf() {
  const dist = await realpath('dist').catch(() => null)
  if (!dist || !(await stat(dist)).isDirectory()) throw new Error('Missing dist/ directory. Run npm run build first.')
  const printFile = await realpath(join(dist, 'print/index.html')).catch(() => null)
  if (!printFile?.startsWith(`${dist}${sep}`) || !(await stat(printFile)).isFile()) {
    throw new Error('Missing dist/print/index.html. Run npm run build first.')
  }

  const chrome = await findChrome()
  const playwright = await import('playwright-core').catch(() => null)
  const server = createServer((request, response) => serve(dist, request, response))
  const temporary = await mkdtemp(join(tmpdir(), 'portfolio-pdf-'))

  try {
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const url = `http://127.0.0.1:${server.address().port}${base}print/`
    const tempPdf = join(temporary, 'portfolio.pdf')

    if (playwright) {
      const browser = await playwright.chromium.launch({
        executablePath: chrome,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      })
      try {
        const page = await browser.newPage()
        await page.emulateMedia({ media: 'print' })
        const response = await page.goto(url, { waitUntil: 'networkidle' })
        if (!response?.ok()) throw new Error(`Failed to load ${url} (HTTP ${response?.status()})`)
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(200)
        await page.pdf({ path: tempPdf, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true })
      } finally {
        await browser.close()
      }
    } else {
      console.log('Playwright import unavailable. Exporting with the Chrome CLI.')
      await promisify(execFile)(chrome, [
        '--headless=new', '--disable-gpu', '--no-sandbox', '--no-pdf-header-footer', '--generate-pdf-document-outline',
        `--user-data-dir=${join(temporary, 'chrome')}`, `--print-to-pdf=${tempPdf}`, url,
      ], { timeout: 60_000 })
    }

    const pdf = await readFile(tempPdf)
    if (pdf.subarray(0, 5).toString() !== '%PDF-') throw new Error('Chrome output has an invalid PDF signature.')
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0

    await mkdir('public', { recursive: true })
    await copyFile(tempPdf, join(dist, 'portfolio.pdf'))
    await copyFile(tempPdf, 'public/portfolio.pdf')
    console.log(`Exported dist/portfolio.pdf and public/portfolio.pdf (${pdf.length} bytes, approximately ${pages} pages).`)
  } finally {
    await Promise.all([
      new Promise(resolveClose => {
        server.close(resolveClose)
        server.closeAllConnections()
      }),
      rm(temporary, { recursive: true, force: true }),
    ])
  }
}

try {
  await exportPdf()
} catch (error) {
  console.error(`PDF export failed: ${error.message}`)
  process.exitCode = 1
}
