import LogoMark from './LogoMark'
import styles from './Footer.module.css'

const serviceLinks = ['Aerial Surveying','Infrastructure Inspection','Mapping & GIS','Surveillance','3D Modeling & BIM']
const companyLinks = ['About Us','Technology','Case Studies','Careers','Blog']

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <a href="#" className="logo-wrap">
            <div className="logo-svg-wrap">
              <LogoMark id="lg-footer" />
            </div>
            <div className="logo-text-wrap" style={{ marginLeft: '13px' }}>
              <span className="logo-name light">AERIAL <em>VISION</em></span>
              <span className="logo-sub">Technologies LLC</span>
            </div>
          </a>
          <p>Precision aerial intelligence for the industries that shape our world. FAA Part 107 certified, fully insured, and mission-ready.</p>
        </div>

        <div className={styles.col}>
          <h4>Services</h4>
          <ul>{serviceLinks.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
        </div>

        <div className={styles.col}>
          <h4>Company</h4>
          <ul>{companyLinks.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
        </div>

        <div className={styles.col}>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:info@aerialvisiontech.com">info@aerialvisiontech.com</a></li>
            <li><a href="tel:+14045550199">(404) 555-0199</a></li>
            <li><a href="#">Alpharetta, GA</a></li>
            <li><a href="#contact">Request a Quote</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.copy}>© 2026 Aerial Vision Technologies LLC. All rights reserved.</div>
        <div className={styles.legal}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">FAA Compliance</a>
        </div>
      </div>
    </footer>
  )
}
