import fs from 'node:fs'
import path from 'node:path'
import multer from 'multer'

export const UPLOADS_DIR = path.join(process.cwd(), 'uploads')
export const AVATARS_DIR = path.join(UPLOADS_DIR, 'avatars')

fs.mkdirSync(AVATARS_DIR, { recursive: true })

const EXTENSION_BY_MIME: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
}

export class InvalidFileError extends Error {}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, AVATARS_DIR),
  filename: (req, file, cb) => {
    const ext = EXTENSION_BY_MIME[file.mimetype] ?? ''
    cb(null, `${req.userId}-${Date.now()}${ext}`)
  },
})

export const avatarUpload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (_req, file, cb) => {
    if (!EXTENSION_BY_MIME[file.mimetype]) {
      cb(new InvalidFileError('Only JPEG, PNG, or WebP images are allowed'))
      return
    }
    cb(null, true)
  },
})
