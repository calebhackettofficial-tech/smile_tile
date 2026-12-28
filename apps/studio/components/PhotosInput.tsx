import { Button } from '@sanity/ui'
import { useToast } from '@sanity/ui/toast'
import { type ChangeEvent, useRef, useState } from 'react'
import { type ArrayOfObjectsInputProps, insert, setIfMissing, useClient } from 'sanity'

/**
 * The photo list with one big "Add photos" button. Sanity's own list adds photos one at a time on a
 * phone; this opens the camera roll once and takes as many as are picked.
 *
 * HEIC is left out of `accept` on purpose: iPhones then hand over JPEGs.
 */
const ACCEPT = 'image/jpeg,image/png,image/webp'

export function PhotosInput(props: ArrayOfObjectsInputProps) {
  const { onChange, readOnly, renderDefault } = props
  const client = useClient({ apiVersion: '2025-02-19' })
  const toast = useToast()
  const picker = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)

  async function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    // Lets the same photo be picked again after a failed upload.
    event.target.value = ''
    if (files.length === 0) return

    const failed: string[] = []
    // One at a time: keeps the picked order and is kinder to a phone connection.
    for (const [index, file] of files.entries()) {
      setProgress({ done: index, total: files.length })
      try {
        const asset = await client.assets.upload('image', file)
        onChange([
          setIfMissing([]),
          insert(
            [
              {
                _type: 'image',
                _key: crypto.randomUUID().slice(0, 12),
                asset: { _type: 'reference', _ref: asset._id },
              },
            ],
            'after',
            [-1]
          ),
        ])
      } catch (error) {
        console.error(error)
        failed.push(file.name)
      }
    }
    setProgress(null)
    if (failed.length > 0) {
      toast.push({
        status: 'error',
        title: failed.length === 1 ? 'One photo did not upload' : `${failed.length} photos did not upload`,
        description: 'Check your signal and add them again.',
      })
    }
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <input ref={picker} type="file" accept={ACCEPT} multiple hidden onChange={addPhotos} />
      <Button
        type="button"
        tone="primary"
        padding={4}
        text={
          progress ? `Adding photo ${progress.done + 1} of ${progress.total}…` : 'Add photos'
        }
        disabled={readOnly || progress !== null}
        onClick={() => picker.current?.click()}
      />
      {renderDefault(props)}
    </div>
  )
}
