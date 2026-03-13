import { useEffect, useState } from 'react'
import LogoMark from './LogoMark'
import styles from './Nav.module.css'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#technology', label: 'Technology' },
  { href: '#industries', label: 'Industries' },
  { href: '#mission', label: 'About' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const secs = document.querySelectorAll('section[id]')
      let cur = ''
      secs.forEach(s => { if (window.scrollY >= s.offsetTop - 130) cur = s.id })
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#" className="logo-wrap">
        <div className="logo-svg-wrap">
          <LogoMark id="lg-nav" />
          <div className="logo-ring lr-a" />
          <div className="logo-ring lr-b" />
        </div>
        <div className="logo-text-wrap">
          <span className="logo-name">AERIAL <em>VISION</em></span>
          <span className="logo-sub">Technologies LLC</span>
        </div>
      </a>

      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} className={active === l.href.slice(1) ? styles.active : ''}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" className={styles.navBtn}>Request Quote</a>
    </nav>
  )
}
