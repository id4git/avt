import { useEffect, useRef } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Mission from './components/Mission'
import Technology from './components/Technology'
import Industries from './components/Industries'
import Process from './components/Process'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const rx = useRef(0)
  const ry = useRef(0)
  const mx = useRef(0)
  const my = useRef(0)

  useEffect(() => {
    const onMove = (e) => {
      mx.current = e.clientX
      my.current = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', onMove)

    let raf
    const tick = () => {
      rx.current += (mx.current - rx.current) * 0.11
      ry.current += (my.current - ry.current) * 0.11
      if (ringRef.current) {
        ringRef.current.style.left = rx.current + 'px'
        ringRef.current.style.top = ry.current + 'px'
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const grow = () => {
      if (dotRef.current) { dotRef.current.style.width = '16px'; dotRef.current.style.height = '16px' }
      if (ringRef.current) { ringRef.current.style.width = '54px'; ringRef.current.style.height = '54px'; ringRef.current.style.borderColor = 'rgba(184,136,42,.65)' }
    }
    const shrink = () => {
      if (dotRef.current) { dotRef.current.style.width = '8px'; dotRef.current.style.height = '8px' }
      if (ringRef.current) { ringRef.current.style.width = '38px'; ringRef.current.style.height = '38px'; ringRef.current.style.borderColor = 'rgba(184,136,42,.45)' }
    }
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Scroll reveal
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const siblings = Array.from(e.target.parentElement.children).filter(c => c.classList.contains('reveal'))
          e.target.style.transitionDelay = (siblings.indexOf(e.target) * 0.09) + 's'
          e.target.classList.add('in')
        }
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(r => io.observe(r))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div className="cur cur-ring" ref={ringRef} />
      <div className="cur cur-dot" ref={dotRef} />
      <Nav />
      <Hero />
      <Stats />
      <Services />
      <Mission />
      <Technology />
      <Industries />
      <Process />
      <CTA />
      <Footer />
    </>
  )
}
