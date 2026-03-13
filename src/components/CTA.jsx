import styles from './CTA.module.css'

export default function CTA() {
  return (
    <section className={styles.sec} id="contact">
      <div className={styles.inner}>
        <div className="sec-label reveal" style={{ justifyContent: 'center' }}>Get Started</div>
        <h2 className="sec-h2 reveal">
          Ready to <em>Elevate</em><br />Your Operations?
        </h2>
        <p className="sec-body reveal" style={{ maxWidth: '500px', margin: '0 auto 3rem', textAlign: 'center' }}>
          Talk to our team about how aerial intelligence can transform your workflow.
          Mission-ready within 48 hours — nationwide coverage.
        </p>
        <div className={styles.actions + ' reveal'}>
          <a href="mailto:info@aerialvisiontech.com" className="btn-primary">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="2.5" width="11" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M1 4l5.5 3.5L12 4" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            Email Our Team
          </a>
          <a href="tel:+14045550199" className="btn-ghost-navy">Call (404) 555-0199</a>
        </div>
      </div>
    </section>
  )
}
