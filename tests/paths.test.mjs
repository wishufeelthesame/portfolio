import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { normalizeBase, withBase } from '../src/utils/paths.ts'

test('normalizeBase adds exactly one leading and trailing slash', () => {
  for (const input of [undefined, '', '/']) assert.equal(normalizeBase(input), '/')
  for (const input of ['/portfolio', 'portfolio', '/portfolio/', '//portfolio//']) {
    assert.equal(normalizeBase(input), '/portfolio/')
  }
  assert.equal(normalizeBase('/a/b/'), '/a/b/')
})

test('withBase resolves local paths at the root, including without Vite env', () => {
  assert.equal(withBase('/print'), '/print')
  assert.equal(withBase('', '/'), '/')
  assert.equal(withBase('/', '/'), '/')
  assert.equal(withBase('/print', '/'), '/print')
  assert.equal(withBase('projects/gamerin', '/'), '/projects/gamerin')
  assert.equal(withBase('/portfolio.pdf', '/'), '/portfolio.pdf')
})

test('withBase resolves local paths under the base exactly once', () => {
  for (const base of ['/portfolio', '/portfolio/']) {
    assert.equal(withBase('', base), '/portfolio/')
    assert.equal(withBase('/', base), '/portfolio/')
    assert.equal(withBase('/print', base), '/portfolio/print')
    assert.equal(withBase('/projects/gamerin', base), '/portfolio/projects/gamerin')
    assert.equal(withBase('portfolio.pdf', base), '/portfolio/portfolio.pdf')
    assert.equal(withBase('//projects//gamerin', base), '/portfolio/projects/gamerin')
    assert.equal(withBase('/portfolio/print', base), '/portfolio/print')
    assert.equal(withBase('/portfolio?tab=all', base), '/portfolio/?tab=all')
    assert.equal(withBase('/portfolio-archive', base), '/portfolio/portfolio-archive')
    assert.equal(withBase('/print?redirect=https://example.com/a#b', base), '/portfolio/print?redirect=https://example.com/a#b')
  }
})

test('withBase preserves external URLs and anchors as provided', () => {
  const external = ['#section', 'https://github.com', 'http://example.com', 'mailto:test@example.com', 'tel:+8212345678', '  https://github.com  ']
  for (const base of ['/', '/portfolio', '/portfolio/']) {
    for (const url of external) assert.equal(withBase(url, base), url)
  }
})

test('verify:build checks local HTML fragments under the configured base', async (t) => {
  const cwd = await mkdtemp(join(tmpdir(), 'portfolio-paths-'))
  t.after(() => rm(cwd, { recursive: true, force: true }))
  const dist = join(cwd, 'dist')
  const files = ['print', 'projects/gamerin', 'projects/ieum', 'projects/ieum-tour']
  for (const file of files) {
    const directory = join(dist, file)
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, 'index.html'), '<h1 id="한글">프로젝트</h1>')
  }
  await writeFile(join(dist, 'portfolio.pdf'), '%PDF-')

  const index = join(dist, 'index.html')
  const script = fileURLToPath(new URL('../scripts/verify-build.mjs', import.meta.url))
  const verify = () => spawnSync(process.execPath, [script], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, BASE_PATH: '/portfolio' },
  })
  await writeFile(index, '<main id="main"><a href="#main">본문</a><a href="/portfolio/projects/gamerin/#%ED%95%9C%EA%B8%80">프로젝트</a></main>')
  const valid = verify()
  assert.equal(valid.status, 0, valid.stderr)

  await writeFile(index, '<a href="#">빈 앵커</a><a href="#missing">현재 페이지</a><a href="/portfolio/print/#missing">다른 페이지</a>')
  const invalid = verify()
  assert.equal(invalid.status, 1)
  assert.match(invalid.stderr, /Empty anchor #/)
  assert.match(invalid.stderr, /: #missing has no matching HTML id/)
  assert.match(invalid.stderr, /: \/portfolio\/print\/#missing has no matching HTML id/)
})
