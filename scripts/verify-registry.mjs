import fs from 'node:fs'
import { Script } from 'node:vm'
import Module from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../registry/', import.meta.url))
const names = new Set()
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(entry => !['node_modules','.git','dist'].includes(entry.name))
    .flatMap(entry => entry.isDirectory() ? files(path.join(dir,entry.name)) : [path.join(dir,entry.name)])
}
let total = 0
for (const id of fs.readdirSync(root)) {
  if (id === 'utils') continue
  const dir = path.join(root, id)
  const manifest = JSON.parse(fs.readFileSync(path.join(dir,'package.json'), 'utf8'))
  if (!manifest.name || names.has(manifest.name) || !manifest.nodeDrop?.nodes?.length || !/^\d+\.\d+\.\d+$/.test(manifest.version))
    throw Error('Invalid manifest for ' + id)
  names.add(manifest.name)
  const paths = files(dir).map(f => path.relative(dir,f).split(path.sep).join('/'))
  const { nodes, credentials, oauthProviders } = manifest.nodeDrop
  for (const file of [manifest.main,...nodes,...credentials,...oauthProviders])
    if (!paths.includes(file)) throw Error('Missing file ' + id + '/' + file)
  for (const file of paths) {
    if (file.endsWith('.node.js') && !nodes.includes(file)) throw Error('Unlisted node ' + file)
    if (file.endsWith('.js')) {
      const source = fs.readFileSync(path.join(dir, file), 'utf8').replace(/^#![^\n]*/, '')
      new Script(Module.wrap(source), { filename: file })
      if (/getNodeParameter\(\s*['"][^'"]+['"]\s*,\s*(?:['"{}[\x60]|true\b|false\b|null\b|item\.json\b|[1-9]\d*\b)/.test(source))
        throw Error('Use SDK parameter() for fallback values in ' + id + '/' + file)
    }
  }
  total += nodes.length
}
console.log('Verified', names.size, 'packages and', total, 'node definitions')
