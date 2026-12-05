import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// Scroll-driven choreography for the whole page.
export function runScrollFx() {
  return gsap.context(() => {
    ;['#p1', '#p2', '#p3'].forEach(id => {
      const paper = document.querySelector(id + ' .paper')
      gsap.fromTo(paper, { height: 0 }, { height: 'auto', ease: 'none', scrollTrigger: { trigger: id, start: 'top 88%', end: 'top 35%', scrub: 0.8 } })
      gsap.from(id, { rotationX: 25, transformPerspective: 800, scale: 0.9, opacity: 0, scrollTrigger: { trigger: id, start: 'top 95%', end: 'top 70%', scrub: true } })
    })
    gsap.utils.toArray('[data-speed]').forEach(el =>
      gsap.to(el, { y: () => -parseFloat(el.dataset.speed) * 260, ease: 'none', scrollTrigger: { trigger: el.closest('.scene'), start: 'top bottom', end: 'bottom top', scrub: true } }))
    gsap.utils.toArray('.leaf').forEach((el, i) =>
      gsap.from(el, { x: i % 2 ? 160 : -160, opacity: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el.closest('.scene'), start: 'top 70%' } }))
    gsap.utils.toArray('.rv').forEach(el =>
      gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
    gsap.from('.ph', { x: i => (i % 2 ? 260 : -260), rotationY: i => (i % 2 ? -70 : 70), opacity: 0, transformPerspective: 900, duration: 1.8, stagger: 0.18, ease: 'power3.out', scrollTrigger: { trigger: '#row', start: 'top 80%' } })
    gsap.from('.eleph', { x: i => (i ? 200 : -200), opacity: 0, duration: 1.6, scrollTrigger: { trigger: '#s4', start: 'top 60%' } })
    document.querySelectorAll('.tilt').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
        gsap.to(el, { rotationY: x * 26, rotationX: -y * 22, scale: 1.06, transformPerspective: 700, duration: 0.4 })
      })
      el.addEventListener('mouseleave', () => gsap.to(el, { rotationY: 0, rotationX: 0, scale: 1, duration: 0.6 }))
    })
  })
}

