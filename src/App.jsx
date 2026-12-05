import React, { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArtDefs } from './components/ArtDefs.jsx'
import Particles from './components/Particles.jsx'
import Gate from './components/Gate.jsx'
import SpotifyPlayer from './components/SpotifyPlayer.jsx'
import { Title, Swagatam, Moments, Events, Rsvp, Venue, Footer } from './components/Sections.jsx'
import { runScrollFx } from './hooks.js'
import { W } from './data/wedding.js'

export default function App() {
  const [gate, setGate] = useState('closed')
  const spotify = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('lock', gate !== 'done')
  }, [gate])

  useEffect(() => {
    const ctx = runScrollFx()
    return () => ctx.revert()
  }, [])

  function open() {
    setGate('open')
    spotify.current?.play()
    setTimeout(() => { setGate('done'); ScrollTrigger.refresh() }, 2000)
  }

  return (
    <>
      <ArtDefs />
      <Particles />
      <Gate state={gate} onOpen={open} />
      <SpotifyPlayer controllerRef={spotify} trackUrl={W.spotifyTrack} />
      <main>
        <Title /><Swagatam /><Moments /><Events /><Rsvp /><Venue />
      </main>
      <Footer />
    </>
  )
}
