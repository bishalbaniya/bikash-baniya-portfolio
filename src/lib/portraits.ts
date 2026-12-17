// Match the original Cloudinary assets so a replacement in Profile takes precedence.
const renditions = {
  home: { source: '/bikash-portraits/kqrp7iuomkeolp0gxs8x.webp', image: '/bikash-baniya.webp' },
  about: { source: '/bikash-portraits/d11jixf4i6cyv8ft1wlk.jpg', image: '/bikash-about.webp' },
}

export function portraitFor(page: keyof typeof renditions, url?: string | null) {
  const { source, image } = renditions[page]
  return url?.split('?')[0].endsWith(source) ? image : url || undefined
}
