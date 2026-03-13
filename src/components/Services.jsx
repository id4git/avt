import styles from './Services.module.css'

const services = [
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="22" cy="22" r="8"/><circle cx="22" cy="22" r="17" strokeDasharray="3 4" opacity=".35"/>
        <line x1="22" y1="5" x2="22" y2="13"/><line x1="22" y1="31" x2="22" y2="39"/>
        <line x1="5" y1="22" x2="13" y2="22"/><line x1="31" y1="22" x2="39" y2="22"/>
        <circle cx="22" cy="22" r="2.5" fill="currentColor"/>
      </svg>
    ),
    title: 'Aerial Surveying',
    desc: 'High-res topographic surveys, volumetric analysis, and 3D modeling with sub-centimeter precision.',
    tag: 'LiDAR · Photogrammetry',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="6" y="10" width="32" height="24" rx="2"/>
        <circle cx="22" cy="22" r="7"/><circle cx="22" cy="22" r="3" fill="currentColor" opacity=".6"/>
        <path d="M6 16 L22 10 L38 16" opacity=".35"/>
      </svg>
    ),
    title: 'Infrastructure Inspection',
    desc: 'Non-destructive inspection of bridges, towers, and pipelines using thermal and multispectral imaging.',
    tag: 'Thermal · Multispectral',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M4 34 L14 22 L22 28 L30 16 L40 24"/>
        <rect x="3" y="7" width="7" height="7" rx="1" opacity=".45"/>
        <rect x="34" y="7" width="7" height="7" rx="1" opacity=".45"/>
        <line x1="6.5" y1="14" x2="6.5" y2="34"/><line x1="37.5" y1="14" x2="37.5" y2="34"/>
        <line x1="6.5" y1="34" x2="37.5" y2="34" opacity=".35"/>
      </svg>
    ),
    title: 'Mapping & GIS',
    desc: 'Precision orthomosaic maps, DEMs, and GIS-ready datasets for planning and land management.',
    tag: 'Orthomosaic · DEM',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M22 6 L36 14 L36 30 L22 38 L8 30 L8 14 Z"/>
        <path d="M22 14 L30 18 L30 26 L22 30 L14 26 L14 18 Z" opacity=".45"/>
        <circle cx="22" cy="22" r="3" fill="currentColor" opacity=".6"/>
      </svg>
    ),
    title: 'Surveillance & Security',
    desc: 'Real-time perimeter monitoring, crowd analysis, and event security with AI-enhanced video analytics.',
    tag: 'AI Video · Encrypted',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4">
        <ellipse cx="22" cy="30" rx="14" ry="5"/>
        <path d="M8 30 Q8 20 22 20 Q36 20 36 30"/>
        <circle cx="22" cy="14" r="7"/>
        <path d="M6 12 Q6 4 22 4 Q38 4 38 12" opacity=".35"/>
      </svg>
    ),
    title: 'Agricultural Intelligence',
    desc: 'Crop health monitoring, precision spraying guidance, and yield prediction for modern farming.',
    tag: 'NDVI · Crop Analysis',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="8" y="8" width="28" height="28" rx="2"/>
        <line x1="8" y1="20" x2="36" y2="20"/><line x1="8" y1="32" x2="36" y2="32" opacity=".35"/>
        <line x1="20" y1="8" x2="20" y2="36"/><line x1="32" y1="8" x2="32" y2="36" opacity=".35"/>
        <circle cx="14" cy="14" r="2" fill="currentColor" opacity=".55"/>
      </svg>
    ),
    title: '3D Modeling & BIM',
    desc: 'Point-cloud capture and BIM deliverables for construction tracking and digital twin creation.',
    tag: 'Point Cloud · BIM',
  },
]

export default function Services() {
  return (
    <section className={styles.sec} id="services">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <div className="sec-label reveal">What We Do</div>
          <h2 className="sec-h2 reveal">Precision<br /><strong>Aerial Services</strong></h2>
          <p className="sec-body reveal">
            From real-time surveillance to centimeter-accurate mapping, our solutions
            deliver actionable intelligence with unmatched reliability.
          </p>
          <div className={styles.vline + ' reveal'} />
          <div className="cert-row reveal">
            <div className="cert-badge">FAA Part 107</div>
            <div className="cert-badge">ISO 9001</div>
            <div className="cert-badge">Fully Insured</div>
          </div>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <div className={`${styles.card} reveal`} key={s.title}>
              <div className={styles.ico}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className={styles.tag}>{s.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
