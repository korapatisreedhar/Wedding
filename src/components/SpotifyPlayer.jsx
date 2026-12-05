import React, { useEffect, useRef, useState } from 'react'

let spotifyApiPromise

function loadSpotifyIframeApi() {
  if (!spotifyApiPromise) {
    spotifyApiPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://open.spotify.com/embed/iframe-api/v1'
      script.async = true
      window.onSpotifyIframeApiReady = resolve
      script.onerror = () => reject(new Error('Spotify Embed API failed to load'))
      document.body.appendChild(script)
    })
  }
  return spotifyApiPromise
}

export default function SpotifyPlayer({ controllerRef, trackUrl }) {
  const embedRef = useRef(null)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let cancelled = false
    let controller

    loadSpotifyIframeApi()
      .then((iframeApi) => {
        if (cancelled || !embedRef.current) return
        iframeApi.createController(
          embedRef.current,
          { url: trackUrl, width: '100%', height: 152 },
          (embedController) => {
            if (cancelled) {
              embedController.destroy()
              return
            }
            controller = embedController
            controllerRef.current = embedController
          }
        )
      })
      .catch((error) => {
        if (cancelled) return
        console.error(error)
        setLoadError(true)
      })

    return () => {
      cancelled = true
      if (controllerRef.current === controller) controllerRef.current = null
      controller?.destroy()
    }
  }, [controllerRef, trackUrl])

  return (
    <aside id="spotify-player" aria-label="Wedding music">
      {loadError ? (
        <a href={trackUrl} target="_blank" rel="noreferrer">Open this track in Spotify</a>
      ) : (
        <div ref={embedRef} />
      )}
    </aside>
  )
}
