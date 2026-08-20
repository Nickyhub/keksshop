import type { NextFunction, Request, Response } from 'express'
import { MulterError } from 'multer'
import { InvalidFileError } from '../lib/uploads.js'

export class HttpError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message })
    return
  }

  // Covers both multer's own errors (e.g. file too large) and the
  // fileFilter validation error thrown in lib/uploads.ts.
  if (err instanceof MulterError || err instanceof InvalidFileError) {
    res.status(400).json({ error: err.message })
    return
  }

  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
}
