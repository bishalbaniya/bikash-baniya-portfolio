import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-static'

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" fill="#F5F2EA"/>
  <text x="16" y="22" text-anchor="middle" font-family="serif" font-size="20" fill="#111827">बि</text>
</svg>`

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
