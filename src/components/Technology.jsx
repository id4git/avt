import { useEffect, useRef } from 'react'
import styles from './Technology.module.css'

const techs = [
  { n: '01', title: 'AI Image Processing', desc: 'Real-time computer vision and deep learning models analyze imagery in-flight, delivering instant insights without post-processing delays.', pct: 95, label: 'Capability Level' },
  { n: '02', title: 'LiDAR Sensor Fusion', desc: 'Multi-return LiDAR combined with RGB and thermal data creates ultra-precise point clouds for sub-centimeter 3D reconstruction.', pct: 90, label: 'Accuracy Rating' },
  { n: '03', title: 'Autonomous Flight Systems', desc: 'GPS-denied navigation, obstacle avoidance, and pre-programmed mission profiles for consistent, repeatable data capture every time.', pct: 93, label: 'Reliability' },
  { n: '04', title: 'Encrypted Data Delivery', desc: 'End-to-end encrypted telemetry and imagery streams with cloud-based processing and secure stakeholder delivery portals.', pct: 98, label: 'Security Grade' },
]

function TechCard({ n, title, desc, pct, label }) {
  const barRef = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        setTimeout(() => {
          if (barRef.current) barRef.current.style.width = pct + '%'
        }, 200)
      }
    }, { threshold: 0.15 })
    if (barRef.current) io.observe(barRef.current.closest(`.${styles.card}`))
    return () => io.disconnect()
  }, [pct])

  return (
    <div className={`${styles.card} reveal`}>
      <div className={styles.ghost}>{n}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className={styles.barWrap}>
        <div className={styles.barBg}>
          <div className={styles.barFg} ref={barRef} />
        </div>
        <div className={styles.barMeta}><span>{label}</span><span>{pct}%</span></div>
      </div>
    </div>
  )
}

export default function Technology() {
  return (
    <section className={styles.sec} id="technology">
      <div style={{ maxWidth: '600px' }}>
        <div className="sec-label reveal">Our Tech Stack</div>
        <h2 className="sec-h2 reveal">Engineering<br /><strong>Built for Precision</strong></h2>
        <p className="sec-body reveal">
          Every mission powered by aerospace-grade hardware and AI-driven software
          engineered for reliability and unmatched accuracy.
        </p>
      </div>
      <div className={styles.grid}>
        {techs.map(t => <TechCard key={t.n} {...t} />)}
      </div>
    </section>
  )
}
