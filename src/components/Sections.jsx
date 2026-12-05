import React, { useEffect, useState } from 'react'
import { Orn, Use, Temple } from './ArtDefs.jsx'
import { W } from '../data/wedding.js'

const Img = ({ src, alt }) => <img src={src} alt={alt} onError={e => e.currentTarget.remove()} />

export function Parchment({ id, children, style }) {
  return (
    <div className="parch" id={id} style={style}>
      <div className="rod" />
      <div className="paper"><div className="pi c">{children}</div></div>
      <div className="rod" />
    </div>
  )
}

export function Title() {
  return (
    <section className="scene" id="s1">
      <Use id="leaf" vb="0 0 320 200" className="leaf" speed=".25" style={{ left: -60, bottom: -30, width: 'min(70vw,520px)' }} />
      <Use id="leaf" vb="0 0 320 200" className="leaf" speed=".4" style={{ left: -90, top: '6%', width: 'min(40vw,300px)', transform: 'scaleY(-1) rotate(-20deg)' }} />
      <Use id="lotus" vb="0 0 260 230" speed=".3" style={{ right: -40, bottom: -20, width: 'min(52vw,360px)' }} />
      <Use id="tas" vb="0 0 120 150" className="hideM" speed=".15" style={{ right: '8%', top: '8%', width: 90 }} />
      <Parchment id="p1">
        <p className="cz sm">Two hearts,<br />one beautiful beginning</p>
        <Orn />
        <h3 className="sc">{W.bride}</h3>
        <p className="sm">{W.brideParents}</p>
        <p className="cz" style={{ margin: '6px 0' }}>weds</p>
        <h3 className="sc">{W.groom}</h3>
        <p className="sm">{W.groomParents}</p>
        <Orn />
        <p className="cz" style={{ fontSize: '1.2em' }}>{W.dateLine.month} <b style={{ fontSize: '1.8em', color: '#a3162b' }}>{W.dateLine.day}</b> &nbsp;|&nbsp; {W.dateLine.year}</p>
        <p className="cz sm">{W.weddingTime}</p>
      </Parchment>
    </section>
  )
}

export function Swagatam() {
  return (
    <section className="scene" id="s2">
      <div className="in">
        <p className="cz sm rv">|| Shubha Vivaham ||</p>
        <h2 className="cz rv" style={{ fontSize: 'clamp(30px,6vw,48px)' }}>SWAGATAM</h2>
        <Orn className="rv" />
        <p className="rv">{W.welcome}</p>
        <p className="sm rv" style={{ marginTop: 22 }}>{W.families[0]}<br />{W.families[1]}</p>
      </div>
    </section>
  )
}

export function Moments() {
  return (
    <section className="scene" id="s3">
      <Use id="sun" vb="-100 -100 200 200" className="mand" speed=".3" style={{ left: '-8%', top: '6%' }} />
      <Use id="sun" vb="-100 -100 200 200" className="mand hideM" speed=".2" style={{ right: '-8%', bottom: '4%' }} />
      <div className="in" style={{ maxWidth: 980 }}>
        <svg className="rv" style={{ width: 90, height: 110, margin: '0 auto', display: 'block' }} viewBox="0 0 120 150" aria-hidden="true"><use href="#tas" /></svg>
        <p className="cz sm rv">Captured with love</p>
        <h2 className="cz rv" style={{ fontSize: 'clamp(28px,6vw,46px)' }}>OUR MOMENTS</h2>
        <Orn className="rv" />
        <div className="row" id="row">
          {W.photos.map((p, i) => (
            <figure className="ph tilt" key={p}>
              <div className="w"><Img src={p} alt={`${W.bride} and ${W.groom}`} /><span>Add photo {i + 1}</span></div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Events() {
  return (
    <section className="scene" id="s4">
      <div className="deco eleph" data-speed=".12" style={{ left: '3%', top: '30%' }}><svg viewBox="0 0 220 260" aria-hidden="true"><use href="#ele" /></svg></div>
      <div className="deco eleph" data-speed=".12" style={{ right: '3%', top: '30%' }}><svg viewBox="0 0 220 260" style={{ transform: 'scaleX(-1)' }} aria-hidden="true"><use href="#ele" /></svg></div>
      <div className="in">
        {W.events.map((e, i) => (
          <React.Fragment key={e.name}>
            <div className="ev rv">
              <h4>{e.name}</h4>
              <p>{e.when}</p>
              <p className="sm">{e.where}{e.extra && <><br />{e.extra}</>}</p>
            </div>
            {i < W.events.length - 1 && <Orn className="rv" />}
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}

export function Rsvp() {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    setBusy(true); setMsg('')
    try {
      const r = await fetch('/api/rsvp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok) throw new Error('bad')
      setMsg('Thank you! Your reply has been received. We look forward to seeing you.')
      e.target.reset()
    } catch {
      // backend not running (static hosting): fall back to WhatsApp
      const text = `Hello! ${f.name} here. ${f.attending}. Guests: ${f.guests}. ${f.blessing ? 'Blessing: ' + f.blessing : ''}`
      setMsg('Opening WhatsApp to send your reply...')
      window.open(`https://wa.me/${W.phoneWa}?text=${encodeURIComponent(text)}`, '_blank')
    }
    setBusy(false)
  }
  return (
    <section className="scene" id="s5">
      <Parchment id="p2" style={{ width: 'min(90vw,460px)' }}>
        <p className="cz sm">Will you bless us?</p>
        <h3 className="sc">Kindly reply</h3>
        <form onSubmit={submit}>
          <label>Your name<input name="name" required maxLength="80" autoComplete="name" /></label>
          <label>Will you join us?
            <select name="attending"><option>Joyfully attending</option><option>Sorry, unable to attend</option></select></label>
          <label>Number of guests
            <select name="guests"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6+</option></select></label>
          <label>A blessing for the couple<textarea name="blessing" rows="2" maxLength="400" /></label>
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending...' : 'Send my reply'}</button>
          <p className="sm" role="status" style={{ marginTop: 8 }}>{msg}</p>
        </form>
      </Parchment>
    </section>
  )
}

function Countdown() {
  const [t, setT] = useState(0)
  useEffect(() => {
    const target = new Date(W.weddingISO).getTime()
    const tick = () => setT(Math.max(0, target - Date.now()) / 1000)
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id)
  }, [])
  const cells = [['days', Math.floor(t / 86400)], ['hours', Math.floor((t % 86400) / 3600)], ['mins', Math.floor((t % 3600) / 60)], ['secs', Math.floor(t % 60)]]
  return <div id="cd">{cells.map(([l, v]) => <div key={l}><b>{v}</b>{l}</div>)}</div>
}

export function Venue() {
  return (
    <section className="scene" id="s6" style={{ minHeight: '115vh', alignContent: 'start' }}>
      <Use id="leaf" vb="0 0 320 200" className="leaf" speed=".2" style={{ left: -70, top: -20, width: 'min(50vw,360px)', transform: 'scaleY(-1)' }} />
      <Use id="leaf" vb="0 0 320 200" className="leaf" speed=".2" style={{ right: -70, top: -20, width: 'min(50vw,360px)', transform: 'scale(-1,-1)' }} />
      <Use id="tas" vb="0 0 120 150" className="hideM" style={{ left: '12%', top: 0, width: 80 }} />
      <Use id="tas" vb="0 0 120 150" className="hideM" style={{ right: '12%', top: 0, width: 80 }} />
      <div className="temple"><Temple /></div>
      <Parchment id="p3" style={{ marginTop: 40 }}>
        <p className="cz sm">Wedding venue</p>
        <h3 className="sc" style={{ fontSize: 'clamp(30px,6vw,46px)' }}>{W.venue.name[0]}<br />{W.venue.name[1]}</h3>
        <p className="sm">{W.venue.line1}<br />{W.venue.line2}</p>
        <Countdown />
        <a className="btn" target="_blank" rel="noopener" href={W.venue.mapVenue}>Open venue map</a>
        {W.venue.mapHome && <a className="btn o" style={{ color: '#a3162b', borderColor: '#a3162b' }} target="_blank" rel="noopener" href={W.venue.mapHome}>Home map (17 Dec)</a>}
        {W.phone && <p className="cz sm" style={{ marginTop: 10 }}>Contact: {W.phone}</p>}
      </Parchment>
    </section>
  )
}

export function Footer() {
  const share = `https://wa.me/?text=${encodeURIComponent(`${W.bride} weds ${W.groom}, ${W.dateLine.day} ${W.dateLine.month} ${W.dateLine.year}. Will you bless us? ${location.href}`)}`
  return (
    <footer>
      <p className="sm">With love and blessings, from</p>
      <h2 className="cz gold" style={{ fontSize: '1.5em', margin: '6px 0' }}>{W.hosts[0]}<br />{W.hosts[1]}</h2>
      {W.address && <p className="sm">{W.address}</p>}
      <p style={{ margin: '16px 0' }}>
        {W.phoneTel && <a className="btn" href={`tel:${W.phoneTel}`}>Call us</a>}
        <a className="btn o" target="_blank" rel="noopener" href={share}>Share on WhatsApp</a>
      </p>
      <p className="sm" style={{ maxWidth: 560, margin: '20px auto 0' }}>{W.organisers}</p>
    </footer>
  )
}
