/* ============================================================================
   5. SCENE 4: DARK-MODE PROCEDURAL SVG CARD ART
============================================================================ */
export function CardVisualArt({ id }: { id: string }) {
  switch (id) {
    case 'custom-software':
      return (
        <svg viewBox="0 0 300 420" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="cs-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0A0D14" />
              <stop offset="100%" stopColor="#131B2E" />
            </linearGradient>
          </defs>
          <rect width="300" height="420" fill="url(#cs-bg)" />
          {[60, 120, 180, 240, 300, 360].map((y) => (
            <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,0.05)" />
          ))}
          {[60, 120, 180, 240].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="420" stroke="rgba(255,255,255,0.05)" />
          ))}
          <rect x="34" y="68" width="132" height="10" rx="5" fill="#E2E8F0" opacity="0.85" />
          <rect x="54" y="96" width="186" height="8" rx="4" fill="#38BDF8" opacity="0.7" />
          <rect x="54" y="118" width="144" height="8" rx="4" fill="#64748B" opacity="0.6" />
          <rect x="74" y="140" width="160" height="8" rx="4" fill="#2563EB" opacity="0.9" />
          <rect x="34" y="190" width="232" height="118" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(56,189,248,0.3)" />
          <rect x="54" y="218" width="84" height="62" rx="8" fill="#1E293B" />
          <rect x="156" y="218" width="88" height="24" rx="6" fill="#2563EB" opacity="0.75" />
          <rect x="156" y="254" width="88" height="26" rx="6" fill="rgba(255,255,255,0.08)" />
        </svg>
      );
    case 'web-mobile':
      return (
        <svg viewBox="0 0 300 420" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="300" height="420" fill="#070A12" />
          <rect x="30" y="76" width="240" height="150" rx="14" fill="#111827" stroke="rgba(255,255,255,0.16)" />
          <circle cx="48" cy="94" r="3" fill="#64748B" />
          <circle cx="60" cy="94" r="3" fill="#64748B" />
          <rect x="46" y="114" width="110" height="14" rx="4" fill="#F8FAFC" opacity="0.85" />
          <rect x="46" y="138" width="208" height="72" rx="8" fill="rgba(37,99,235,0.18)" stroke="rgba(56,189,248,0.35)" />
          <rect x="172" y="160" width="96" height="186" rx="20" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="186" y="190" width="68" height="68" rx="10" fill="rgba(99,102,241,0.35)" />
          <rect x="186" y="274" width="68" height="10" rx="5" fill="#E2E8F0" opacity="0.8" />
          <rect x="186" y="294" width="46" height="8" rx="4" fill="#64748B" />
        </svg>
      );
    case 'applied-ai':
      return (
        <svg viewBox="0 0 300 420" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <radialGradient id="ai-g" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#6366F1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#030612" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="300" height="420" fill="#040712" />
          <circle cx="150" cy="195" r="145" fill="url(#ai-g)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M 0 ${160 + i * 16} Q 75 ${105 + i * 18}, 150 ${185 + i * 10} T 300 ${150 + i * 18}`}
              fill="none"
              stroke={i % 2 === 0 ? '#38BDF8' : '#A5B4FC'}
              strokeOpacity={0.28 + i * 0.1}
              strokeWidth="1.4"
            />
          ))}
          {[[88, 165], [150, 130], [214, 178], [150, 232]].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5" fill="#F8FAFC" />
          ))}
        </svg>
      );
    case 'saas-products':
      return (
        <svg viewBox="0 0 300 420" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="300" height="420" fill="#080C16" />
          <rect x="28" y="64" width="114" height="68" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
          <rect x="158" y="64" width="114" height="68" rx="12" fill="rgba(37,99,235,0.22)" stroke="rgba(56,189,248,0.45)" />
          <polyline points="28,260 72,226 116,244 164,178 216,196 272,142" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="28" y1="286" x2="272" y2="286" stroke="rgba(255,255,255,0.12)" />
          <rect x="28" y="308" width="244" height="12" rx="6" fill="rgba(255,255,255,0.08)" />
          <rect x="28" y="330" width="176" height="12" rx="6" fill="rgba(37,99,235,0.55)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 300 420" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="300" height="420" fill="#060911" />
          <path d="M 60 88 C 60 155, 240 135, 240 205 C 240 275, 60 255, 60 325" fill="none" stroke="#2563EB" strokeWidth="2.4" strokeDasharray="6 5" />
          {[[60, 88], [240, 205], [60, 325]].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="20" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="5.5" fill="#F8FAFC" />
            </g>
          ))}
        </svg>
      );
  }
}
