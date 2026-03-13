export default function LogoMark({ id = 'lg-nav' }) {
  return (
    <svg className="logo-svg" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4A94A" />
          <stop offset="100%" stopColor="#8A6418" />
        </linearGradient>
        <filter id={`gs-${id}`}>
          <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#B8882A" floodOpacity=".5" />
        </filter>
      </defs>
      <polygon points="22,2 39,12 39,32 22,42 5,32 5,12" fill="none" stroke={`url(#${id})`} strokeWidth="1.2" opacity=".8" />
      <polygon points="22,8 36,22 22,36 8,22" fill="none" stroke={`url(#${id})`} strokeWidth=".7" opacity=".3" />
      <path d="M8.5 22 Q22 9 35.5 22 Q22 35 8.5 22Z" fill="rgba(184,136,42,.08)" stroke={`url(#${id})`} strokeWidth="1.2" filter={`url(#gs-${id})`} />
      <circle cx="22" cy="22" r="5.5" fill="none" stroke={`url(#${id})`} strokeWidth="1.3" />
      <circle cx="22" cy="22" r="2.2" fill={`url(#${id})`} />
      <line x1="22" y1="16.8" x2="22" y2="19.8" stroke={`url(#${id})`} strokeWidth=".8" opacity=".6" />
      <line x1="22" y1="24.2" x2="22" y2="27.2" stroke={`url(#${id})`} strokeWidth=".8" opacity=".6" />
      <line x1="16.8" y1="22" x2="19.8" y2="22" stroke={`url(#${id})`} strokeWidth=".8" opacity=".6" />
      <line x1="24.2" y1="22" x2="27.2" y2="22" stroke={`url(#${id})`} strokeWidth=".8" opacity=".6" />
      <circle cx="22" cy="2" r="1.2" fill={`url(#${id})`} opacity=".7" />
      <circle cx="39" cy="12" r="1.2" fill={`url(#${id})`} opacity=".7" />
      <circle cx="39" cy="32" r="1.2" fill={`url(#${id})`} opacity=".7" />
      <circle cx="22" cy="42" r="1.2" fill={`url(#${id})`} opacity=".7" />
      <circle cx="5" cy="32" r="1.2" fill={`url(#${id})`} opacity=".7" />
      <circle cx="5" cy="12" r="1.2" fill={`url(#${id})`} opacity=".7" />
    </svg>
  )
}
