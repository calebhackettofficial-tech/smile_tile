/**
 * Shrinks a phone photo to a JPEG the site can take. Drawing it again also turns it the right way up,
 * changes iPhone HEIC to JPEG, and drops hidden details such as where the photo was taken.
 */

const MAX_SIDE = 2000
const QUALITY = 0.85

/** Throws when the browser cannot open the file as a photo. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file)
  try {
    const picture = new Image()
    picture.src = url
    await picture.decode()
    const scale = Math.min(1, MAX_SIDE / Math.max(picture.naturalWidth, picture.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(picture.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(picture.naturalHeight * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('No canvas')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(picture, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', QUALITY))
    if (!blob) throw new Error('No photo')
    return blob
  } finally {
    URL.revokeObjectURL(url)
  }
}
