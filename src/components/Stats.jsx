import { useEffect, useRef, useState } from 'react'
import styles from './Stats.module.css'

const stats = [
  { target: 500, sup: '+', label: 'Missions Completed' },
  { target: 98, suf: '.7%', label: 'Flight Accuracy' },
  { target: 40, sup: '+', label: 'Industries Served' },
  { static: '24', sup: '/7', label: 'Operational Support' },
]

function Counter({ target, sup, suf }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const inc = target / 112
        let v = 0
        const t = setInterval(() => {
          v = Math.min(v + inc, target)
          setVal(Math.floor(v))
          if (v >= target) clearInterval(t)
        }, 16)
      }
    }, { threshold: 0.3 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [target])

  return (
    <div className={styles.num} ref={ref}>
      {val}{suf || ''}{sup ? <sup>{sup}</sup> : null}
    </div>
  )
}

export default function Stats() {
  return (
    <div className={styles.band}>
      {stats.map((s, i) => (
        <div key={i} className={`${styles.cell} reveal`}>
          {s.static
            ? <div className={styles.num}>{s.static}{s.sup ? <sup>{s.sup}</sup> : null}</div>
            : <Counter target={s.target} sup={s.sup} suf={s.suf} />
          }
          <div className={styles.label}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
