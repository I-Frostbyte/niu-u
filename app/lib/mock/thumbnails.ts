const THUMBNAILS = [
  "/inspo/006d2d6da8d2eddb209a0ad12d3fc6c3.webp",
  "/inspo/original-842f9338d7601d5b99a5721eb9a1b492.webp",
  "/inspo/original-concept.webp",
]

let cursor = 0

export function nextThumbnail(): string {
  const thumbnail = THUMBNAILS[cursor % THUMBNAILS.length]
  cursor += 1
  return thumbnail
}
