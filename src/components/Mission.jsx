import styles from './Mission.module.css'

export default function Mission() {
  return (
    <section className={styles.sec} id="mission">
      <div className={styles.grid}>
        {/* Globe visual */}
        <div className={`${styles.visual} reveal`}>
          <div className={`${styles.orbit} ${styles.mo1}`}>
            <div className={styles.dot} />
          </div>
          <div className={`${styles.orbit} ${styles.mo2}`}>
            <div className={`${styles.dot} ${styles.dotBlue}`} />
          </div>
          <div className={`${styles.orbit} ${styles.mo3}`} />
          <div className={styles.globe}>
            <div className={styles.globeInner}>
              <div className={styles.globeNum}>12<sup style={{ fontSize: '1.7rem' }}>+</sup></div>
              <div className={styles.globeLbl}>Years of<br />Excellence</div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <div className="sec-label reveal">Our Mission</div>
          <h2 className="sec-h2 light reveal">
            Redefining What's<br /><em>Possible</em> From Above
          </h2>
          <p className="sec-body light reveal" style={{ marginBottom: '1.1rem' }}>
            Founded on the principle that altitude transforms perspective — and that
            perspective has the power to transform industries.
          </p>
          <p className="sec-body light reveal" style={{ marginBottom: '1.1rem' }}>
            We combine aerospace-grade hardware with proprietary AI processing software,
            delivering actionable intelligence that drives faster decisions, reduced costs,
            and safer operations across every sector we serve.
          </p>
          <p className="sec-body light reveal">
            Our FAA-certified pilots and data scientists operate at the intersection of
            aerospace, machine learning, and enterprise operations — bringing the future
            of aerial intelligence to your doorstep today.
          </p>
          <div className="cert-row reveal">
            <div className="cert-badge light">FAA Part 107</div>
            <div className="cert-badge light">Fully Insured</div>
            <div className="cert-badge light">NDAA Compliant</div>
          </div>
        </div>
      </div>
    </section>
  )
}
