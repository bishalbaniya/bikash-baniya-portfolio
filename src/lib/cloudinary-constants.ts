export const CLOUDINARY_FOLDERS = {
  profile: 'bikash-website/profile',
  memories: 'bikash-website/memories',
  poetryCovers: 'bikash-website/poetry/covers',
  poetryAudio: 'bikash-website/poetry/audio',
  music: 'bikash-website/music',
  notebook: 'bikash-website/notebook',
} as const

export type CloudinaryFolderKey = keyof typeof CLOUDINARY_FOLDERS
