export function GET() {
  return new Response(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32"><rect width="32" height="32" fill="#F5F2EA"/><text x="16" y="22" text-anchor="middle" font-family="Noto Serif Devanagari,serif" font-size="20" fill="#111827">बि</text></svg>',
    { headers: { 'Content-Type': 'image/svg+xml' } },
  )
}
