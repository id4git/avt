import styles from './Industries.module.css'

const industries = [
  { em: '🏗️', title: 'Construction', desc: 'Progress tracking, volumetric surveys, and safety compliance at scale.' },
  { em: '⚡', title: 'Energy & Utilities', desc: 'Power line, pipeline, and wind turbine inspection across vast networks.' },
  { em: '🌾', title: 'Agriculture', desc: 'Precision farming intelligence from crop health to yield prediction.' },
  { em: '🛡️', title: 'Defense & Security', desc: 'Tactical reconnaissance, ISR, and perimeter security operations.' },
  { em: '🌊', title: 'Environmental', desc: 'Wildlife monitoring, habitat mapping, and disaster assessment.' },
  { em: '🏙️', title: 'Smart Cities', desc: 'Urban planning, traffic analysis, and infrastructure auditing.' },
  { em: '⛏️', title: 'Mining', desc: 'Stockpile measurement, blast planning, and site progression.' },
  { em: '🎬', title: 'Film & Media', desc: 'Cinematic aerial photography for production and broadcast.' },
]

export default function Industries() {
  return (
    <section className={styles.sec} id="industries">
      <div style={{ maxWidth: '600px' }}>
        <div className="sec-label reveal">Who We Serve</div>
        <h2 className="sec-h2 reveal">Built for <em>Every</em> Sector</h2>
        <p className="sec-body reveal">
          Our versatile platforms and specialized payloads are configured for the unique
          demands of each industry we enter.
        </p>
      </div>
      <div className={styles.grid}>
        {industries.map(ind => (
          <div className={`${styles.card} reveal`} key={ind.title}>
            <span className={styles.em}>{ind.em}</span>
            <h3>{ind.title}</h3>
            <p>{ind.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
