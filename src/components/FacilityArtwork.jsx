export function FacilityArtwork({ kind }) {
  if (kind === 'computer-lab') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="clabWall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#edf3fc" />
            <stop offset="100%" stopColor="#dbe6f6" />
          </linearGradient>
          <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0c234b" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#clabWall)" />
        {/* Sunlit window */}
        <rect x="235" y="14" width="70" height="72" rx="4" fill="#ffffff" stroke="#c8d8ef" strokeWidth="2" />
        <rect x="242" y="21" width="26" height="58" fill="#dbeafe" />
        <rect x="272" y="21" width="26" height="58" fill="#e0f2fe" />
        {/* Desk surface */}
        <polygon points="0,126 320,104 320,180 0,180" fill="#f8fafc" />
        <line x1="0" y1="126" x2="320" y2="104" stroke="#cbd5e1" strokeWidth="2" />
        {/* Monitors in perspective */}
        {[
          { x: 26, y: 60, w: 68, h: 44 },
          { x: 112, y: 56, w: 62, h: 40 },
          { x: 190, y: 52, w: 56, h: 36 },
        ].map((m, i) => (
          <g key={i}>
            <rect x={m.x} y={m.y} width={m.w} height={m.h} rx="4" fill="#0f274e" />
            <rect x={m.x + 3} y={m.y + 3} width={m.w - 6} height={m.h - 8} rx="2" fill="url(#screenGlow)" />
            <rect x={m.x + 8} y={m.y + 9} width={m.w * 0.45} height="3" rx="1.5" fill="#93c5fd" opacity="0.8" />
            <rect x={m.x + 8} y={m.y + 15} width={m.w * 0.65} height="3" rx="1.5" fill="#f2c253" opacity="0.7" />
            <rect x={m.x + m.w / 2 - 4} y={m.y + m.h} width="8" height="14" fill="#94a3b8" />
            <rect x={m.x + m.w / 2 - 14} y={m.y + m.h + 12} width="28" height="4" rx="2" fill="#64748b" />
          </g>
        ))}
        {/* Keyboards */}
        <polygon points="34,126 88,123 94,132 28,136" fill="#334155" />
        <polygon points="118,120 168,117 173,125 113,129" fill="#334155" />
      </svg>
    )
  }

  if (kind === 'transport') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="busSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ec8f8" />
            <stop offset="100%" stopColor="#e5f0fc" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#busSky)" />
        {/* Lush campus trees */}
        <circle cx="48" cy="68" r="36" fill="#3b7a57" />
        <circle cx="96" cy="74" r="30" fill="#2f6647" />
        <circle cx="278" cy="64" r="42" fill="#3b7a57" />
        {/* Campus building background */}
        <rect x="120" y="54" width="130" height="58" fill="#efe6d5" stroke="#d9cbb4" strokeWidth="1.5" />
        <rect x="132" y="66" width="18" height="18" fill="#1b3a6d" opacity="0.75" />
        <rect x="160" y="66" width="18" height="18" fill="#1b3a6d" opacity="0.75" />
        <rect x="188" y="66" width="18" height="18" fill="#1b3a6d" opacity="0.75" />
        {/* Driveway */}
        <rect x="0" y="112" width="320" height="68" fill="#64748b" />
        <line x1="0" y1="158" x2="320" y2="158" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="14 10" opacity="0.5" />
        {/* Parked Secondary Bus */}
        <rect x="174" y="82" width="110" height="50" rx="8" fill="#e5a01d" />
        <rect x="182" y="90" width="92" height="18" rx="3" fill="#0c234b" opacity="0.85" />
        <circle cx="198" cy="133" r="10" fill="#1e293b" />
        <circle cx="262" cy="133" r="10" fill="#1e293b" />
        {/* Foreground Main Yellow School Bus */}
        <rect x="24" y="64" width="166" height="74" rx="10" fill="#f5b82e" stroke="#d49312" strokeWidth="1.5" />
        <rect x="24" y="108" width="166" height="7" fill="#0c234b" />
        {/* Windows */}
        <rect x="34" y="76" width="36" height="24" rx="4" fill="#0f2a57" />
        <rect x="76" y="76" width="28" height="24" rx="3" fill="#163b78" />
        <rect x="109" y="76" width="28" height="24" rx="3" fill="#163b78" />
        <rect x="142" y="76" width="32" height="24" rx="3" fill="#163b78" />
        {/* Sign & headlights */}
        <rect x="44" y="67" width="44" height="6" rx="2" fill="#0c234b" />
        <circle cx="33" cy="123" r="4" fill="#fef08a" />
        <circle cx="62" cy="139" r="14" fill="#0f172a" />
        <circle cx="62" cy="139" r="6" fill="#cbd5e1" />
        <circle cx="152" cy="139" r="14" fill="#0f172a" />
        <circle cx="152" cy="139" r="6" fill="#cbd5e1" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="medRoom" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fbff" />
          <stop offset="100%" stopColor="#e2edf9" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#medRoom)" />
      {/* Sunlit window */}
      <rect x="24" y="18" width="76" height="86" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="31" y="25" width="62" height="72" fill="#dbeafe" />
      {/* First-aid cabinet & red cross */}
      <rect x="210" y="26" width="76" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="160" cy="48" r="18" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
      <path d="M156 38 h8 v6 h6 v8 h-6 v6 h-8 v-6 h-6 v-8 h6 z" fill="#dc2626" />
      {/* Floor */}
      <rect x="0" y="132" width="320" height="48" fill="#eef4fb" />
      {/* Infirmary bed */}
      <rect x="92" y="100" width="178" height="32" rx="6" fill="#3b82f6" />
      <rect x="92" y="92" width="44" height="14" rx="5" fill="#ffffff" />
      <rect x="86" y="84" width="8" height="62" rx="3" fill="#0c234b" />
      <rect x="266" y="96" width="8" height="50" rx="3" fill="#0c234b" />
      <rect x="92" y="124" width="178" height="10" fill="#cbd5e1" />
    </svg>
  )
}
