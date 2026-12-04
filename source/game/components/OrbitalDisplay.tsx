/** Decorative navigation schematic; deliberately carries no live campaign data. */
export default function OrbitalDisplay() {
  return <div className="orbital-display" aria-hidden="true">
    <span className="orbital-caption">OSIRIS / ORBITAL NETWORK</span>
    <svg viewBox="0 0 320 280" fill="none">
      <defs>
        <radialGradient id="orbital-glow"><stop stopColor="#3de4e5" stopOpacity=".17"/><stop offset="1" stopColor="#3de4e5" stopOpacity="0"/></radialGradient>
        <pattern id="orbital-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#73d9e0" strokeOpacity=".08"/></pattern>
      </defs>
      <path fill="url(#orbital-grid)" d="M0 0h320v280H0z"/>
      <circle cx="160" cy="140" r="130" fill="url(#orbital-glow)"/>
      <g stroke="#58cbd7"><circle cx="160" cy="140" r="103" opacity=".25"/><circle cx="160" cy="140" r="84" strokeDasharray="2 8" opacity=".6"/><circle cx="160" cy="140" r="53" opacity=".4"/>
        <path d="M160 19v20m0 202v20M39 140H19m282 0h-20M88 68l13 13m118 118 13 13M88 212l13-13M219 81l13-13" opacity=".5"/>
        <path d="M59 119a103 103 0 0 1 175-51" strokeWidth="3"/><path d="M242 203a103 103 0 0 1-93 39" strokeWidth="3" opacity=".6"/>
        <path d="M160 115l21 25-21 25-21-25z" fill="#41cfd4" fillOpacity=".12"/><path d="M151 140h18m-9-9v18"/>
        <path d="M206 113l33-31h46M117 171l-34 31H28" opacity=".6"/>
      </g>
      <circle cx="206" cy="113" r="5" fill="#9afaff"/><circle cx="117" cy="171" r="4" fill="#d3bcff"/>
      <g fill="#97bdc9" fontFamily="Consolas, monospace" fontSize="9" letterSpacing="1.5"><text x="244" y="74">NERIS</text><text x="29" y="218">VEYRA</text><text x="142" y="185">OSIRIS</text></g>
    </svg>
    <span className="orbital-caption orbital-caption-bottom">D100 SYSTEM <i/> FIELD GUIDE</span>
  </div>;
}
