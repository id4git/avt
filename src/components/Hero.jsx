import styles from './Hero.module.css'

function DroneSVG() {
  return (
    <svg width="270" height="230" viewBox="0 0 270 230" fill="none">
      <defs>
        <linearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8882A" stopOpacity=".9" />
          <stop offset="100%" stopColor="#1A5FC8" stopOpacity=".8" />
        </linearGradient>
        <filter id="df"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="gf"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <ellipse cx="135" cy="120" rx="95" ry="55" fill="url(#dg)" filter="url(#df)" opacity=".15" />
      <line x1="135" y1="113" x2="48" y2="70" stroke="#B8882A" strokeWidth="2" opacity=".7" />
      <line x1="135" y1="113" x2="222" y2="70" stroke="#B8882A" strokeWidth="2" opacity=".7" />
      <line x1="135" y1="127" x2="48" y2="168" stroke="#B8882A" strokeWidth="2" opacity=".7" />
      <line x1="135" y1="127" x2="222" y2="168" stroke="#B8882A" strokeWidth="2" opacity=".7" />
      {/* Motor housings */}
      <circle cx="48" cy="70" r="15" fill="#F7F8FA" stroke="#B8882A" strokeWidth="1.5" />
      <circle cx="222" cy="70" r="15" fill="#F7F8FA" stroke="#B8882A" strokeWidth="1.5" />
      <circle cx="48" cy="168" r="15" fill="#F7F8FA" stroke="#1A5FC8" strokeWidth="1.5" />
      <circle cx="222" cy="168" r="15" fill="#F7F8FA" stroke="#1A5FC8" strokeWidth="1.5" />
      {/* Motor glows */}
      <circle cx="48" cy="70" r="30" fill="#B8882A" opacity=".07" filter="url(#gf)" />
      <circle cx="222" cy="70" r="30" fill="#B8882A" opacity=".07" filter="url(#gf)" />
      <circle cx="48" cy="168" r="30" fill="#1A5FC8" opacity=".1" filter="url(#gf)" />
      <circle cx="222" cy="168" r="30" fill="#1A5FC8" opacity=".1" filter="url(#gf)" />
      {/* Spinning props */}
      <g style={{ transformOrigin: '48px 70px', animation: 'rSpin .26s linear infinite' }}>
        <line x1="20" y1="70" x2="76" y2="70" stroke="#B8882A" strokeWidth="3" strokeLinecap="round" opacity=".85" />
        <line x1="48" y1="42" x2="48" y2="98" stroke="#B8882A" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </g>
      <g style={{ transformOrigin: '222px 70px', animation: 'rSpin .3s linear infinite reverse' }}>
        <line x1="194" y1="70" x2="250" y2="70" stroke="#B8882A" strokeWidth="3" strokeLinecap="round" opacity=".85" />
        <line x1="222" y1="42" x2="222" y2="98" stroke="#B8882A" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </g>
      <g style={{ transformOrigin: '48px 168px', animation: 'rSpin .24s linear infinite' }}>
        <line x1="20" y1="168" x2="76" y2="168" stroke="#1A5FC8" strokeWidth="3" strokeLinecap="round" opacity=".85" />
        <line x1="48" y1="140" x2="48" y2="196" stroke="#1A5FC8" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </g>
      <g style={{ transformOrigin: '222px 168px', animation: 'rSpin .28s linear infinite reverse' }}>
        <line x1="194" y1="168" x2="250" y2="168" stroke="#1A5FC8" strokeWidth="3" strokeLinecap="round" opacity=".85" />
        <line x1="222" y1="140" x2="222" y2="196" stroke="#1A5FC8" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </g>
      {/* Body */}
      <rect x="102" y="102" width="66" height="37" rx="6" fill="#EEF2F8" stroke="#0F2645" strokeWidth="1.3" />
      <rect x="108" y="108" width="54" height="25" rx="4" fill="#F7F8FA" />
      {/* Camera */}
      <circle cx="135" cy="139" r="15" fill="#EEF2F8" stroke="#B8882A" strokeWidth="1.4" />
      <circle cx="135" cy="139" r="9" fill="#F7F8FA" stroke="#1A5FC8" strokeWidth=".9" />
      <circle cx="135" cy="139" r="4" fill="#B8882A" opacity=".9" />
      <circle cx="137" cy="137" r="1.4" fill="white" opacity=".7" />
      {/* LEDs */}
      <circle cx="115" cy="110" r="2.5" fill="#B8882A">
        <animate attributeName="opacity" values="1;.2;1" dur="1.9s" repeatCount="indefinite" />
      </circle>
      <circle cx="155" cy="110" r="2.5" fill="#1A5FC8">
        <animate attributeName="opacity" values=".2;1;.2" dur="1.9s" repeatCount="indefinite" />
      </circle>
      {/* Landing gear */}
      <path d="M109 139 L100 158 M161 139 L170 158" stroke="#0F2645" strokeWidth="1.1" opacity=".4" />
      <line x1="94" y1="158" x2="106" y2="158" stroke="#0F2645" strokeWidth="1.6" opacity=".4" strokeLinecap="round" />
      <line x1="164" y1="158" x2="176" y2="158" stroke="#0F2645" strokeWidth="1.6" opacity=".4" strokeLinecap="round" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroDivider} />

      <div className={styles.heroLeft}>
        <div className={styles.eyebrow}>
          <span className={styles.eyDot} />
          FAA Part 107 Certified · Nationwide Operations
        </div>
        <h1 className={styles.h1}>
          Precision<br />
          <strong>Aerial Intelligence</strong><br />
          <em>From Above.</em>
        </h1>
        <p className={styles.desc}>
          Enterprise-grade drone solutions delivering real-time mapping, inspection,
          surveillance, and AI-powered analytics for the industries that shape the world.
        </p>
        <div className={styles.actions}>
          <a href="#services" className="btn-primary">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M4.5 6.5h4M6.5 4.5l2 2-2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            Explore Services
          </a>
          <a href="#contact" className="btn-secondary">Schedule a Consultation →</a>
        </div>
      </div>

      <div className={styles.heroRight}>
        <div className={styles.scene}>
          {/* Rings */}
          <div className={`${styles.ring} ${styles.r1}`} />
          <div className={`${styles.ring} ${styles.r2}`} />
          <div className={`${styles.ring} ${styles.r3}`} />
          <div className={`${styles.ring} ${styles.r4}`} />
          <div className={`${styles.ring} ${styles.r5}`} />
          {/* Scan beam */}
          <div className={styles.scanPivot}>
            <div className={styles.scanBeam} />
          </div>
          {/* Drone */}
          <div className={styles.droneWrap}>
            <DroneSVG />
          </div>
          {/* Telemetry */}
          <div className={`${styles.telem} ${styles.t1}`}>
            <span className={styles.lbl}>ALT&nbsp;&nbsp;</span><span className={styles.val}>152 m</span><br />
            <span className={styles.lbl}>SPD&nbsp;&nbsp;</span><span className={styles.val}>12 m/s</span><br />
            <span className={styles.lbl}>HDG&nbsp;&nbsp;</span><span className={styles.val}>247°</span>
          </div>
          <div className={`${styles.telem} ${styles.t2}`}>
            <span className={styles.lbl}>BAT&nbsp;&nbsp;</span><span className={styles.val}>91%</span><br />
            <span className={styles.lbl}>SIG&nbsp;&nbsp;</span><span className={styles.val}>LOCK</span><br />
            <span className={styles.lbl}>GPS&nbsp;&nbsp;</span><span className={styles.val}>18 SAT</span>
          </div>
          <div className={`${styles.telem} ${styles.t3}`}>
            <span className={styles.lbl}>LAT&nbsp;&nbsp;</span><span className={styles.val}>33.748°N</span><br />
            <span className={styles.lbl}>LON&nbsp;&nbsp;</span><span className={styles.val}>84.387°W</span>
          </div>
          <div className={`${styles.telem} ${styles.t4}`}>
            <span className={styles.lbl}>CAM&nbsp;&nbsp;</span><span className={styles.val}>4K/60</span><br />
            <span className={styles.lbl}>REC&nbsp;&nbsp;</span><span className={styles.live}>● LIVE</span>
          </div>
          {/* Crosshair */}
          <svg className={styles.crosshair} width="70" height="70" viewBox="0 0 70 70" fill="none">
            <circle cx="35" cy="35" r="31" stroke="#0F2645" strokeWidth=".8" strokeDasharray="3 6" />
            <circle cx="35" cy="35" r="8" stroke="#B8882A" strokeWidth="1" />
            <circle cx="35" cy="35" r="2.5" fill="#B8882A" />
            <line x1="35" y1="4" x2="35" y2="26" stroke="#0F2645" strokeWidth=".8" />
            <line x1="35" y1="44" x2="35" y2="66" stroke="#0F2645" strokeWidth=".8" />
            <line x1="4" y1="35" x2="26" y2="35" stroke="#0F2645" strokeWidth=".8" />
            <line x1="44" y1="35" x2="66" y2="35" stroke="#0F2645" strokeWidth=".8" />
          </svg>
        </div>
      </div>
    </section>
  )
}
