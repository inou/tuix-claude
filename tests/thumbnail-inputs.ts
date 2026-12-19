import type { ThumbnailInput } from '../hooks/thumbnail'
import { base64Of, png } from './png'

// Reuse the compressed bytes across tests. Each call to makeThumbnail still decodes
// and resizes its own copy. The two halves are red on the left and blue on the right.
let screenshot: ThumbnailInput | undefined

export function desktop(): ThumbnailInput {
  return screenshot ??= {
    mediaType: 'image/png',
    base64: base64Of(png({
      width: 2880, height: 1800, type: 2, depth: 8, stream: 'runs',
      sample: (x, _y, c) => c === (x < 1440 ? 0 : 2) ? 255 : 0,
    })),
  }
}

export function largest(): ThumbnailInput {
  return {
    mediaType: 'image/png',
    base64: base64Of(png({ width: 3200, height: 3200, type: 0, depth: 8, stream: 'runs', sample: () => 90 })),
  }
}
