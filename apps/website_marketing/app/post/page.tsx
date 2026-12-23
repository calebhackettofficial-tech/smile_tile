import type { Metadata } from 'next'

import { PostTool } from '@/components/post/PostTool'

/**
 * The crew's private posting page. Never linked, listed or indexed; posting needs the team passcode.
 * The manifest makes "Add to Home Screen" open this page.
 */
export const metadata: Metadata = {
  title: 'Post to the website',
  robots: { index: false, follow: false },
  manifest: '/post.webmanifest',
  appleWebApp: { title: 'Smile Tile Post' },
}

export default function PostPage() {
  return <PostTool />
}
