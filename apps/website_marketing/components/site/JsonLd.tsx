import { type JsonLdValue, serializeJsonLd } from '@/lib/schema'

/** Renders one JSON-LD node in the initial HTML (server-rendered, never injected by client JS). */
export function JsonLd({ data }: { data: JsonLdValue }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  )
}
