// Browsers request /favicon.ico automatically. Without this route the request falls into
// the [locale] segment and is treated as a language. The site has no icon yet, so answer 204.
export function GET() {
  return new Response(null, { status: 204 })
}
