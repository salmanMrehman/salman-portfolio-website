import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const targets = [
  {
    file: 'elixir-cloud.png',
    url: 'https://elixir.com/product/elixir-cloud',
  },
  { file: 'vehiclewallet.png', url: 'https://vehiclewallet.sa/' },
  { file: 'smallhaul.png', url: 'https://www.smallhaul.com/' },
  { file: 'berain.png', url: 'https://berain.com.sa/' },
]

const outDir = path.join(__dirname, '..', 'src', 'assets', 'projects')
fs.mkdirSync(outDir, { recursive: true })

for (const { file, url } of targets) {
  const api = `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false`
  const res = await fetch(api)
  const json = await res.json()
  if (json.status !== 'success' || !json.data?.screenshot?.url) {
    console.error('Microlink failed for', url, json)
    process.exitCode = 1
    continue
  }
  const imgRes = await fetch(json.data.screenshot.url)
  if (!imgRes.ok) {
    console.error('Image download failed', file, imgRes.status)
    process.exitCode = 1
    continue
  }
  const buf = Buffer.from(await imgRes.arrayBuffer())
  fs.writeFileSync(path.join(outDir, file), buf)
  console.log('Wrote', file)
}
