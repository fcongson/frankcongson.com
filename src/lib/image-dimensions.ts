// Server-only: reads the filesystem, so don't import this from a client component.
import fs from 'fs'
import { imageSize } from 'image-size'
import path from 'path'
import { resolveImagePath } from './image-utils'

// The displayed size of an image in public/content/images, read at build time.
export const getImageDimensions = (image: string): { width: number; height: number } => {
  const resolved = resolveImagePath(image)
  if (!resolved) throw new Error(`Invalid image path: "${image}"`)
  const { width, height, orientation } = imageSize(fs.readFileSync(path.join(process.cwd(), 'public', resolved)))
  // EXIF orientations 5-8 are rotated a quarter turn, so the browser shows them with the sides swapped.
  return orientation && orientation >= 5 ? { width: height, height: width } : { width, height }
}
