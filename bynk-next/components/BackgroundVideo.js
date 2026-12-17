'use client'

import { useEffect } from 'react'

// Uses Mux's <mux-background-video> custom element rather than its React
// wrapper: the wrapper doesn't tear down its engine on unmount, so React's
// dev-mode double mount leaves two engines on one <video> and throws
// "Cannot read properties of undefined (reading 'buffered')".
export default function BackgroundVideo({
  playbackId,
  maxResolution = '1080p',
  className,
}) {
  useEffect(() => {
    // Registers the custom element; browser-only, so it's loaded here.
    import('@mux/mux-background-video/html')
  }, [])

  return (
    <mux-background-video
      className={className}
      src={`https://stream.mux.com/${playbackId}.m3u8`}
      max-resolution={maxResolution}
    >
      <img
        src={`https://image.mux.com/${playbackId}/thumbnail.webp?time=0`}
        alt=''
      />
    </mux-background-video>
  )
}
