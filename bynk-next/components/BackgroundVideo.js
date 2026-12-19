'use client'

import { useCallback, useEffect, useSyncExternalStore } from 'react'

const streamUrl = (id) => `https://stream.mux.com/${id}.m3u8`
const thumbnailUrl = (id) => `https://image.mux.com/${id}/thumbnail.webp?time=0`

// Uses Mux's <mux-background-video> custom element rather than its React
// wrapper: the wrapper doesn't tear down its engine on unmount, so React's
// dev-mode double mount leaves two engines on one <video> and throws
// "Cannot read properties of undefined (reading 'buffered')".
//
// Pass mobilePlaybackId to serve a different video below mobileQuery. Only
// the matching video is streamed; the poster image switches via <picture>,
// so the right one shows before any JavaScript runs.
export default function BackgroundVideo({
  playbackId,
  mobilePlaybackId,
  mobileQuery = '(max-width: 767px)',
  maxResolution = '1080p',
  className,
}) {
  const subscribe = useCallback(
    (onChange) => {
      const query = window.matchMedia(mobileQuery)
      query.addEventListener('change', onChange)
      return () => query.removeEventListener('change', onChange)
    },
    [mobileQuery],
  )
  const isMobile = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(mobileQuery).matches,
    () => null, // unknown on the server
  )

  useEffect(() => {
    // Registers the custom element; browser-only, so it's loaded here.
    import('@mux/mux-background-video/html')
  }, [])

  // No video until the screen size is known, so only one ever streams.
  let activeId = null
  if (isMobile !== null) {
    activeId = isMobile && mobilePlaybackId ? mobilePlaybackId : playbackId
  }

  return (
    <mux-background-video
      className={className}
      src={activeId ? streamUrl(activeId) : undefined}
      max-resolution={maxResolution}
    >
      <picture>
        {mobilePlaybackId && (
          <source
            media={mobileQuery}
            srcSet={thumbnailUrl(mobilePlaybackId)}
          />
        )}
        <img src={thumbnailUrl(playbackId)} alt='' />
      </picture>
    </mux-background-video>
  )
}
