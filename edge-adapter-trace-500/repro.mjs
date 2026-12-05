import http from 'node:http'

const baseUrl = new URL(process.env.URL || 'http://127.0.0.1:3000')

function send(pathName, method) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: baseUrl.hostname,
        port: Number(baseUrl.port || 80),
        path: pathName,
        method,
      },
      (res) => {
        let body = ''
        res.on('data', (chunk) => (body += chunk))
        res.on('end', () =>
          resolve({ path: pathName, method, status: res.statusCode, bodyPreview: body.slice(0, 140) })
        )
      }
    )
    req.on('error', reject)
    req.end()
  })
}

console.log(await send('/api/node', 'TRACE'))
console.log(await send('/api/edge', 'TRACE'))
