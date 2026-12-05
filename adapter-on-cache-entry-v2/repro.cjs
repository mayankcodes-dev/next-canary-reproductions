require('next/dist/server/node-environment')
const http = require('node:http')
const path = require('node:path')
const { PassThrough } = require('node:stream')
const { addRequestMeta } = require('next/dist/server/request-meta')

async function invoke(entrypoint, urlPath) {
  const { handler } = require(path.resolve(entrypoint))
  const called = []
  const socket = new PassThrough()
  const req = new http.IncomingMessage(socket)
  req.url = urlPath
  req.method = 'GET'
  req.headers = { host: 'localhost:3000' }
  addRequestMeta(req, 'initURL', `http://localhost:3000${urlPath}`)
  addRequestMeta(req, 'minimalMode', true)
  addRequestMeta(req, 'onCacheEntryV2', async (entry) => {
    called.push(`onCacheEntryV2:${entry?.value?.kind}`)
    return false
  })
  addRequestMeta(req, 'onCacheEntry', async (entry) => {
    called.push(`onCacheEntry:${entry?.value?.kind}`)
    return false
  })
  const res = new http.ServerResponse(req)
  res.assignSocket(socket)
  await handler(req, res, { waitUntil: () => {} })
  return { status: res.statusCode, called }
}

;(async () => {
  console.log('app/page:', await invoke('.next/server/app/page.js', '/'))
  console.log('app/api/isr:', await invoke('.next/server/app/api/isr/route.js', '/api/isr'))
  console.log('pages/isr:', await invoke('.next/server/pages/isr.js', '/isr'))
})()
