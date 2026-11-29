// A tiny static server: build/ at /, and node_modules/ for the import map.
import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
}

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname))
  const file = path.startsWith('/node_modules/')
    ? join(root, path)
    : join(root, 'build', path === '/' ? 'index.html' : path)
  try {
    if (!file.startsWith(root) || !statSync(file).isFile()) throw new Error()
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' })
    createReadStream(file).pipe(res)
  } catch {
    res.writeHead(404).end('Not found')
  }
}).listen(Number(process.env.PORT ?? 5173), () =>
  console.log(`http://localhost:${process.env.PORT ?? 5173}`)
)
