import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Real 3D petals + warm bokeh lights drawn over the whole page.
export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true })
    const S = new THREE.Scene()
    const C = new THREE.PerspectiveCamera(50, 1, 0.1, 60)
    C.position.z = 9
    R.setPixelRatio(Math.min(devicePixelRatio, 2))
    const resize = () => { R.setSize(innerWidth, innerHeight, false); C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix() }
    resize(); addEventListener('resize', resize)

    const k = document.createElement('canvas'); k.width = k.height = 64
    const x = k.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32)
    gr.addColorStop(0, 'rgba(255,200,110,1)'); gr.addColorStop(0.5, 'rgba(255,160,60,.35)'); gr.addColorStop(1, 'rgba(255,140,40,0)')
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64)
    const tex = new THREE.CanvasTexture(k), B = []
    for (let i = 0; i < 34; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.12 + Math.random() * 0.25, depthWrite: false }))
      sp.position.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 12, -5 + Math.random() * 6)
      const sc = 0.5 + Math.random() * 2; sp.scale.set(sc, sc, 1)
      sp.userData = { p: Math.random() * 6, v: 0.002 + Math.random() * 0.004 }
      S.add(sp); B.push(sp)
    }
    const sh = new THREE.Shape()
    sh.moveTo(0, 0); sh.bezierCurveTo(0.3, 0.15, 0.3, 0.65, 0, 0.95); sh.bezierCurveTo(-0.3, 0.65, -0.3, 0.15, 0, 0)
    const geo = new THREE.ShapeGeometry(sh), cols = [0xffffff, 0xffffff, 0xffa53a, 0xff7a3c, 0xff5f86], P = []
    const n = innerWidth < 700 ? 36 : 70
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: cols[i % 5], side: THREE.DoubleSide, transparent: true, opacity: 0.92 }))
      const s = 0.12 + Math.random() * 0.2; m.scale.set(s, s, s)
      m.position.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 14, -3 + Math.random() * 8)
      m.userData = { v: 0.01 + Math.random() * 0.02, r: new THREE.Vector3(Math.random() * 0.04, Math.random() * 0.04, Math.random() * 0.03), p: Math.random() * 6 }
      S.add(m); P.push(m)
    }
    let mx = 0, my = 0, ly = scrollY, wind = 0, raf
    const move = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
    addEventListener('pointermove', move)
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const dy = scrollY - ly; ly = scrollY
      wind += (Math.min(Math.abs(dy), 60) - wind) * 0.1
      P.forEach(m => {
        const u = m.userData
        m.position.y -= u.v * (1 + wind * 0.12); m.position.x += Math.sin((u.p += 0.015)) * 0.012
        m.rotation.x += u.r.x; m.rotation.y += u.r.y; m.rotation.z += u.r.z
        if (m.position.y < -8) { m.position.y = 8; m.position.x = (Math.random() - 0.5) * 18 }
      })
      B.forEach(b => { b.position.y += b.userData.v; b.material.opacity = 0.1 + Math.abs(Math.sin((b.userData.p += 0.01))) * 0.28; if (b.position.y > 7) b.position.y = -7 })
      C.position.x += (mx * 1.2 - C.position.x) * 0.04; C.position.y += (-my * 0.8 - C.position.y) * 0.04
      C.lookAt(0, 0, 0); R.render(S, C)
    }
    loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); R.dispose() }
  }, [])
  return <canvas id="fx" ref={ref} aria-hidden="true" />
}
