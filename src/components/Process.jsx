import styles from './Process.module.css'

const steps = [
  { n: '01', title: 'Briefing & Planning', desc: 'We assess your site, define objectives, file airspace authorizations, and configure the optimal payload and flight parameters.' },
  { n: '02', title: 'Flight Operations', desc: 'FAA-certified pilots execute precision missions with live ground monitoring and real-time telemetry oversight.' },
  { n: '03', title: 'AI Data Processing', desc: 'Raw data is processed through our proprietary AI pipeline — generating maps, models, and analytics within 24–48 hours.' },
  { n: '04', title: 'Secure Delivery', desc: 'Deliverables are packaged and shared via our encrypted client portal in industry-standard formats.' },
]

export default function Process() {
  return (
    <section className={styles.sec}>
      <div style={{ maxWidth: '600px' }}>
        <div className="sec-label reveal" style={{ '--gold': 'var(--gold-lt)' }}>How It Works</div>
        <h2 className={`sec-h2 light reveal`}><strong style={{ color: 'var(--white)' }}>Our Mission</strong> Process</h2>
        <p className="sec-body light reveal">
          From initial briefing to final deliverable — a structured four-phase workflow
          designed for maximum accuracy and zero surprises.
        </p>
      </div>
      <div className={styles.steps}>
        {steps.map((s, i) => (
          <div className={`${styles.step} reveal`} key={s.n}>
            <div className={styles.num}>{s.n}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            {i < steps.length - 1 && <span className={styles.arrow}>›</span>}
          </div>
        ))}
      </div>
    </section>
  )
}
