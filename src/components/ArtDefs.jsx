import React from 'react'

// tiny seeded random so the generated art is identical on every load
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

function leaf() {
  let v = '<path d="M0,190 C40,90 160,20 318,10 C250,60 200,150 110,185 C70,198 30,198 0,190Z" fill="url(#lg)"/><g clip-path="url(#lc)" stroke="#d6f5a0" stroke-opacity=".45" stroke-width="1.4">'
  for (let i = 1; i < 14; i++) {
    const t = i / 14
    const x = 2 * (1 - t) * t * 130 + t * t * 318
    const y = (1 - t) * (1 - t) * 190 + 2 * (1 - t) * t * 70 + t * t * 10
    v += `<path d="M${x},${y} l46,-62 M${x},${y} l30,78"/>`
  }
  return v + '</g><path d="M0,190 Q130,70 318,10" stroke="#e6ffb0" stroke-width="2.5" fill="none" opacity=".7"/>'
}
function lotus() {
  let l = '<path d="M25,125 Q130,240 235,125Z" fill="url(#gold)"/><ellipse cx="130" cy="125" rx="105" ry="14" fill="#ffd47a"/>'
  for (let a = -72; a <= 72; a += 24) l += `<ellipse cx="130" cy="92" rx="21" ry="56" fill="url(#pk)" transform="rotate(${a} 130 130)"/>`
  for (let a = -60; a <= 60; a += 30) l += `<ellipse cx="130" cy="100" rx="17" ry="42" fill="#ff9fc0" opacity=".9" transform="rotate(${a} 130 130)"/>`
  for (let i = 0; i < 22; i++) l += `<circle cx="${40 + rnd() * 180}" cy="${105 + rnd() * 28}" r="${5 + rnd() * 5}" fill="#fff" opacity=".95"/>`
  return l
}
function sun() {
  let s = '<circle r="96" fill="url(#gold)"/>'
  for (let a = 0; a < 360; a += 15) s += `<path d="M0,-96 L9,-70 L0,-60 L-9,-70Z" fill="#c4521a" transform="rotate(${a})"/>`
  for (let a = 0; a < 360; a += 30) s += `<ellipse cx="0" cy="-48" rx="10" ry="24" fill="#ffd47a" stroke="#7a3a10" stroke-width="2" transform="rotate(${a})"/>`
  return s + '<circle r="22" fill="#a3162b"/><circle r="12" fill="#ffd47a"/>'
}
function tassel() {
  let t = '<rect x="10" y="0" width="100" height="8" rx="4" fill="url(#gold)"/>'
  for (let i = 0; i < 9; i++) {
    const x = 16 + i * 11, n = 5 + (i % 3) * 2
    t += `<path d="M${x},8 V${20 + n * 10}" stroke="#e2b04a" stroke-width="1.4"/>`
    for (let j = 0; j < n; j++) t += `<circle cx="${x}" cy="${18 + j * 10}" r="3.2" fill="${j % 2 ? '#ffd47a' : '#c4521a'}"/>`
  }
  return t
}
function gopuram() {
  const tower = (cx, w, h, n) => {
    let o = ''
    for (let i = 0; i < n; i++) {
      const ww = w * (1 - i / (n + 1.4)), th = h / n, y = 300 - (i + 1) * th
      o += `<rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="${th * 0.92}" fill="url(#tm)" stroke="#7a3a10" stroke-width="1.2"/>`
      for (let k = 0; k < Math.floor(ww / 22); k++) o += `<rect x="${cx - ww / 2 + 10 + k * 22}" y="${y + th * 0.25}" width="9" height="${th * 0.45}" rx="4" fill="#4a1c0a" opacity=".7"/>`
    }
    return o + `<path d="M${cx - 14},${300 - h} Q${cx},${300 - h - 34} ${cx + 14},${300 - h}Z" fill="#ffd47a"/>`
  }
  return tower(120, 170, 230, 9) + tower(480, 170, 230, 9) + tower(300, 120, 170, 7) + tower(30, 90, 110, 5) + tower(570, 90, 110, 5) + '<rect x="0" y="290" width="600" height="10" fill="#7a3a10"/>'
}

const GRADS = `
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a3"/><stop offset=".5" stop-color="#c68c20"/><stop offset="1" stop-color="#ffd47a"/></linearGradient>
<linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f7a2a"/><stop offset="1" stop-color="#8fd04c"/></linearGradient>
<radialGradient id="pk" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#ff7aa8"/><stop offset="1" stop-color="#c3124f"/></radialGradient>
<linearGradient id="tm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf7a"/><stop offset="1" stop-color="#b8521a"/></linearGradient>
<clipPath id="lc"><path d="M0,190 C40,90 160,20 318,10 C250,60 200,150 110,185 C70,198 30,198 0,190Z"/></clipPath>`

const ORN = '<path d="M0,10 H55 M95,10 H150" stroke="currentColor" fill="none"/><circle cx="75" cy="10" r="5" fill="currentColor"/><circle cx="62" cy="10" r="2.5" fill="currentColor"/><circle cx="88" cy="10" r="2.5" fill="currentColor"/>'
const ELE = `<path d="M30,70 Q110,-14 190,70Z" fill="#f08a1c"/><path d="M110,0 L70,70 M110,0 V70 M110,0 L150,70" stroke="#ffd27a" stroke-width="3" fill="none"/><path d="M110,70 V130" stroke="#e2b04a" stroke-width="4"/>
<ellipse cx="120" cy="175" rx="62" ry="48" fill="#2f6f9a"/><rect x="84" y="205" width="20" height="46" rx="6" fill="#2a6288"/><rect x="146" y="205" width="20" height="46" rx="6" fill="#2a6288"/>
<rect x="82" y="236" width="24" height="6" fill="#e2b04a"/><rect x="144" y="236" width="24" height="6" fill="#e2b04a"/>
<circle cx="62" cy="150" r="34" fill="#3a82b0"/><path d="M40,165 Q16,200 38,232 Q48,242 52,230 Q40,205 58,178Z" fill="#3a82b0"/>
<ellipse cx="84" cy="152" rx="16" ry="26" fill="#2a6288"/><path d="M44,172 Q28,176 26,190" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="56" cy="142" r="3.5" fill="#111"/><path d="M40,124 Q62,110 84,124" stroke="#e2b04a" stroke-width="4" fill="none"/>
<path d="M92,142 Q124,128 176,142 L180,192 Q134,204 90,192Z" fill="#b3122b" stroke="#ffd27a" stroke-width="3"/><circle cx="135" cy="168" r="9" fill="#ffd27a"/>`

const sym = (id, vb, body) => `<symbol id="${id}" viewBox="${vb}">${body}</symbol>`
const DEFS = `<defs>${GRADS}${sym('leaf', '0 0 320 200', leaf())}${sym('lotus', '0 0 260 230', lotus())}${sym('sun', '-100 -100 200 200', sun())}${sym('tas', '0 0 120 150', tassel())}${sym('orn', '0 0 150 20', ORN)}${sym('ele', '0 0 220 260', ELE)}</defs>`

export function ArtDefs() {
  return <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: DEFS }} />
}
export const Orn = ({ className = '' }) => (
  <svg className={`div ${className}`} viewBox="0 0 150 20" aria-hidden="true"><use href="#orn" /></svg>
)
export const Use = ({ id, vb, className, style, speed }) => (
  <svg className={`deco ${className || ''}`} data-speed={speed} style={style} viewBox={vb} aria-hidden="true"><use href={`#${id}`} /></svg>
)
export const Temple = () => (
  <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: gopuram() }} />
)
