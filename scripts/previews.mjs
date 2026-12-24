// Node 22+, Chrome on Linux or Windows. Chrome has no network proxy to reach the web.
// Fulfill only approved static GETs from Node, with no browser headers or cookies.
import { spawn } from 'node:child_process'
import { readFile, writeFile, mkdtemp, mkdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

const demos = JSON.parse(await readFile('src/data/demos.json', 'utf8'))
const manifest = {}
const directory = 'public/previews'
await mkdir(directory, { recursive: true })

async function capture({ url, marker }) {
  const profile = await mkdtemp(join(tmpdir(), 'preview-'))
  const chrome = spawn(process.platform === 'win32'
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : 'google-chrome', [
    '--headless', '--remote-debugging-port=0', '--user-data-dir=' + profile,
    '--disable-background-networking', '--disable-extensions', '--disable-quic',
    '--proxy-server=http://127.0.0.1:1', '--proxy-bypass-list=<-loopback>',
    '--force-webrtc-ip-handling-policy=disable_non_proxied_udp',
    '--no-first-run', 'about:blank',
  ], { stdio: 'ignore', windowsHide: true, env: {
    PATH: process.env.PATH, SYSTEMROOT: process.env.SYSTEMROOT, TEMP: profile, TMP: profile, HOME: profile, LANG: 'en_US.UTF-8',
  } })
  let seq = 0
  let sessionId
  let socket
  let bytes = 0
  let requests = 0
  let documentSeen = false
  const pending = new Map()
  const deadline = AbortSignal.timeout(25000)
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      if (deadline.aborted || chrome.exitCode !== null) return reject(new Error('closed'))
      const id = ++seq
      pending.set(id, { resolve, reject })
      socket.send(JSON.stringify({ id, method, params, sessionId }))
    })
  }
  function stop() {
    for (const call of pending.values()) call.reject(new Error('closed'))
    pending.clear()
  }
  deadline.addEventListener('abort', stop)
  chrome.once('exit', stop)
  chrome.once('error', stop)

  async function serve({ requestId, request, resourceType }) {
    try {
      const asset = new URL(request.url)
      if (request.method !== 'GET' || asset.origin !== new URL(url).origin ||
          asset.username || asset.password || asset.search || ++requests > 80)
        throw new Error()
      if (resourceType === 'Document') {
        if (documentSeen || request.url !== url) throw new Error()
        documentSeen = true
      } else if (!['Image', 'Script', 'Stylesheet', 'Font'].includes(resourceType) ||
                 !/\.(js|css|png|jpe?g|webp|svg|woff2?)$/i.test(asset.pathname)) {
        throw new Error()
      }
      const res = await fetch(asset, { redirect: 'error', credentials: 'omit', signal: deadline })
      if (res.status !== 200) throw new Error()
      const chunks = []
      for await (const chunk of res.body) {
        bytes += chunk.length
        if (bytes > 16 * 1024 * 1024) throw new Error()
        chunks.push(chunk)
      }
      const responseHeaders = [
        { name: 'Content-Type', value: res.headers.get('content-type') || 'application/octet-stream' },
        { name: 'Content-Security-Policy', value: "default-src 'self' data: 'unsafe-inline'; connect-src 'none'; frame-src 'none'; worker-src 'none'; form-action 'none'" },
      ]
      await send('Fetch.fulfillRequest', {
        requestId, responseCode: 200, responseHeaders, body: Buffer.concat(chunks).toString('base64'),
      })
    } catch {
      await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }).catch(() => {})
    }
  }
  try {
    let endpoint
    for (let i = 0; i < 80 && !endpoint; i++) {
      await sleep(100)
      endpoint = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')
    }
    const [port, path] = endpoint.trim().split(/\r?\n/)
    if (!/^\d+$/.test(port) || !path?.startsWith('/devtools/browser/')) throw new Error('Chrome startup')
    socket = new WebSocket('ws://127.0.0.1:' + port + path)
    await new Promise((resolve, reject) => {
      socket.onopen = resolve
      socket.onerror = () => reject(new Error('Chrome connection'))
      deadline.addEventListener('abort', () => reject(new Error('timeout')))
    })
    socket.onclose = stop
    socket.onmessage = ({ data }) => {
      const event = JSON.parse(data)
      if (event.method === 'Fetch.requestPaused') void serve(event.params)
      const call = pending.get(event.id)
      if (!call) return
      pending.delete(event.id)
      if (event.error) call.reject(new Error('CDP'))
      else call.resolve(event.result)
    }
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    sessionId = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false })
    await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] })
    await send('Page.navigate', { url })
    for (let i = 0; i < 32; i++) {
      await sleep(500)
      const { result } = await send('Runtime.evaluate', {
        expression: `location.href === ${JSON.stringify(url)} &&
          document.readyState === 'complete' && document.body.innerText.toLowerCase().includes(${JSON.stringify(marker.toLowerCase())}) &&
          !document.querySelector('input[type=password],form') &&
          [...document.images].filter(img => img.getBoundingClientRect().top < 720).every(img => img.naturalWidth > 0)`,
      })
      if (!result.value) continue
      const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 })
      const jpeg = Buffer.from(data, 'base64')
      if (jpeg.length < 5000 || jpeg.length > 350000) throw new Error('size')
      return jpeg
    }
    throw new Error('unavailable')
  } finally {
    socket?.close()
    if (chrome.exitCode === null && chrome.pid) {
      const exited = new Promise(resolve => chrome.once('exit', resolve))
      chrome.kill('SIGKILL')
      await exited
    }
    await rm(profile, { recursive: true, force: true, maxRetries: 3 })
  }
}

if (demos.length > 5) throw new Error('Review demo limit')
for (const demo of demos) {
  if (!/^[A-Za-z0-9-]+$/.test(demo.repo) || !demo.marker ||
      !/^https:\/\/[a-z0-9-]+\.vercel\.app\/$/.test(demo.url)) throw new Error('Invalid demo')
  try {
    const jpeg = await capture(demo)
    const path = '/previews/' + demo.repo + '.jpg'
    await writeFile('public' + path, jpeg)
    manifest[demo.repo] = path
  } catch (error) {
    console.warn('Text fallback:', demo.repo, error.message)
  }
}
await writeFile('src/data/previews.json', JSON.stringify(manifest, null, 2) + '\n')
