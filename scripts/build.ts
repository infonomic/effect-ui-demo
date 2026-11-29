// Builds the site without a bundler: tsc compiles src/ to build/, then this
// script walks the compiled module graph, resolves every bare specifier
// (effect, @effect/ui, @effect/ui-kit, and @effect/ui's #dev/#hot imports)
// with Node's own resolver, and writes an import map into build/index.html.
import { execFileSync } from 'node:child_process'
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
execFileSync(resolve(root, 'node_modules/.bin/tsc'), ['-p', 'tsconfig.build.json'], {
  cwd: root,
  stdio: 'inherit',
})

const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(?\s*)["']([^"']+)["']/g
const toUrl = (file: string) => '/' + relative(root, file).split('\\').join('/')

// Relative imports resolve against their file. Bare ones resolve from the
// project root, where pnpm links effect, @effect/ui and @effect/ui-kit.
// "#dev" and "#hot" are @effect/ui's private imports: take their browser
// (non-production) targets from its package.json.
const uiDir = resolve(fileURLToPath(import.meta.resolve('@effect/ui')), '../..')
const uiImports: Record<string, { default: string }> = JSON.parse(
  readFileSync(resolve(uiDir, 'package.json'), 'utf8')
).imports

const imports: Record<string, string> = {}
const scopes: Record<string, Record<string, string>> = {}
const seen = new Set<string>()
const queue = [resolve(root, 'build/main.js')]

while (queue.length > 0) {
  const file = queue.pop()!
  if (seen.has(file)) continue
  seen.add(file)
  for (const [, specifier] of readFileSync(file, 'utf8').matchAll(SPECIFIER)) {
    if (specifier.startsWith('node:') || /[${}+ ]/.test(specifier)) continue
    let target: string
    if (specifier.startsWith('.')) {
      target = fileURLToPath(new URL(specifier, pathToFileURL(file)))
    } else if (specifier.startsWith('#')) {
      const entry = uiImports[specifier]
      if (entry === undefined) continue
      target = resolve(uiDir, entry.default)
      const scope = `${toUrl(uiDir)}/`
      scopes[scope] = { ...scopes[scope], [specifier]: toUrl(target) }
    } else {
      try {
        target = fileURLToPath(import.meta.resolve(specifier))
      } catch {
        continue // a dev-only or server-only package the browser never loads
      }
      imports[specifier] = toUrl(target)
    }
    if (target.endsWith('.js')) queue.push(target)
  }
}

const html = readFileSync(resolve(root, 'index.html'), 'utf8').replace(
  '<!-- importmap -->',
  `<script type="importmap">${JSON.stringify({ imports, scopes }, null, 2)}</script>`
)
writeFileSync(resolve(root, 'build/index.html'), html)
copyFileSync(resolve(root, 'style.css'), resolve(root, 'build/style.css'))
console.log(
  `build/index.html: ${Object.keys(imports).length} mapped specifiers, ${seen.size} modules`
)
