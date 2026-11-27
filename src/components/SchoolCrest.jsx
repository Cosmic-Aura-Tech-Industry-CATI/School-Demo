export function SchoolCrest({ className = 'w-14 h-14', light = false }) {
  const shieldFill = light ? '#102d60' : '#0c234b'
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mary Jesus Senior Secondary School Crest"
    >
      <defs>
        <linearGradient id="goldGrad" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fae08a" />
          <stop offset="50%" stopColor="#eab33c" />
          <stop offset="100%" stopColor="#bf8116" />
        </linearGradient>
      </defs>

      {/* Left Laurel Wreath */}
      <g stroke="url(#goldGrad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 99 C18 85, 14 54, 27 28" fill="none" />
        <path d="M23 79 C17 77, 14 71, 18 67 C22 70, 24 75, 23 79Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M19 64 C13 61, 11 55, 16 51 C20 55, 21 60, 19 64Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M20 48 C15 44, 15 37, 20 35 C23 40, 23 45, 20 48Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M26 34 C22 29, 24 23, 29 22 C31 27, 30 32, 26 34Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M31 92 C24 91, 20 86, 23 82 C28 84, 31 88, 31 92Z" fill="url(#goldGrad)" stroke="none" />
      </g>

      {/* Right Laurel Wreath */}
      <g stroke="url(#goldGrad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M84 99 C102 85, 106 54, 93 28" fill="none" />
        <path d="M97 79 C103 77, 106 71, 102 67 C98 70, 96 75, 97 79Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M101 64 C107 61, 109 55, 104 51 C100 55, 99 60, 101 64Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M100 48 C105 44, 105 37, 100 35 C97 40, 97 45, 100 48Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M94 34 C98 29, 96 23, 91 22 C89 27, 90 32, 94 34Z" fill="url(#goldGrad)" stroke="none" />
        <path d="M89 92 C96 91, 100 86, 97 82 C92 84, 89 88, 89 92Z" fill="url(#goldGrad)" stroke="none" />
      </g>

      {/* Center Shield */}
      <path
        d="M32 24 C45 20, 75 20, 88 24 V60 C88 80, 73 95, 60 102 C47 95, 32 80, 32 60 V24Z"
        fill={shieldFill}
        stroke="url(#goldGrad)"
        strokeWidth="3.5"
      />
      <path
        d="M37 28 C48 25, 72 25, 83 28 V59 C83 76, 70 89, 60 95 C50 89, 37 76, 37 59 V28Z"
        stroke="rgba(249,216,119,0.35)"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Gold Latin Cross */}
      <path
        d="M57.5 32 H62.5 V42 H71 V47 H62.5 V62 H57.5 V47 H49 V42 H57.5 V32 Z"
        fill="url(#goldGrad)"
      />

      {/* Open White Book */}
      <path
        d="M42 66 C48 63, 55 64, 60 68 C65 64, 72 63, 78 66 V80 C72 77, 65 78, 60 82 C55 78, 48 77, 42 80 V66Z"
        fill="#ffffff"
        stroke="url(#goldGrad)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="60" y1="68" x2="60" y2="82" stroke="#0c234b" strokeWidth="1.4" />
      <path d="M46 70 Q52 68 57 71 M46 74 Q52 72 57 75" stroke="#9eb1cf" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M74 70 Q68 68 63 71 M74 74 Q68 72 63 75" stroke="#9eb1cf" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}
