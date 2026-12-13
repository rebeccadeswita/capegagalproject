export function Hero() {
  return (
    <svg className="heroArt" viewBox="0 0 600 440" role="img" aria-label="A path winding up a hill toward a rising sun">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2557" />
          <stop offset="1" stopColor="#ff8a5c" />
        </linearGradient>
        <linearGradient id="sn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ff5a2e" />
        </linearGradient>
      </defs>
      <rect width="600" height="440" fill="url(#sky)" />
      <circle cx="400" cy="250" r="92" fill="url(#sn)" />
      <g stroke="#ffd9a8" strokeWidth="5" strokeLinecap="round" opacity=".7">
        <path d="M400 128v-30M318 170l-20-20M482 170l20-20M290 250h-30M510 250h30" />
      </g>
      <path d="M0 300C90 250 170 270 250 250S420 210 600 260V440H0z" fill="#b8466a" opacity=".55" />
      <path d="M0 340C120 300 220 330 320 300S500 270 600 300V440H0z" fill="#6e2a55" />
      <path d="M0 390C140 360 260 390 380 365S540 345 600 360V440H0z" fill="#2b1d3f" />
      <path d="M120 440C170 400 230 395 260 372S300 330 345 318S390 300 400 292" fill="none" stroke="#ffd27a" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" />
      <g transform="translate(330 270)">
        <circle cx="0" cy="0" r="9" fill="#1a1412" />
        <path d="M0 9l-3 24M-3 33l-9 18M-3 33l10 16M-2 16l-12 8M-1 15l14-12" stroke="#1a1412" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
      <g transform="translate(396 286)">
        <path d="M0 0v-40" stroke="#fff6f0" strokeWidth="3" />
        <path d="M0-40l26 8-26 8z" fill="#ff5a2e" />
      </g>
    </svg>
  );
}
