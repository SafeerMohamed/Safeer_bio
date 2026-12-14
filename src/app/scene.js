// The About illustration: a desktop computer with two robots and a small drone.
// It is plain SVG. The look and the animation live in globals.css (classes starting with "sc-"
// and the robot classes), and the project name on the screen follows the story's data-step.
export default function Scene({ works }) {
  return (
    <svg
      className="scene-svg"
      viewBox="0 0 600 400"
      role="img"
      aria-label="Two robots and a drone around a desktop computer"
    >
      <defs>
        <linearGradient id="sc-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#10302f" />
          <stop offset="1" stopColor="#0a1120" />
        </linearGradient>
        <linearGradient id="sc-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#223149" />
          <stop offset="1" stopColor="#141c2a" />
        </linearGradient>
        <radialGradient id="sc-glow">
          <stop offset="0" stopColor="#2dd4bf" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#c6f55f" stopOpacity="0.1" />
          <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sc-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2dd4bf" stopOpacity="0.9" />
          <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Background glow and slowly turning rings */}
      <ellipse className="sc-glow" cx="300" cy="190" rx="270" ry="180" fill="url(#sc-glow)" />
      <circle className="sc-orbit" cx="300" cy="196" r="190" fill="none" stroke="rgba(215,230,255,0.16)" strokeWidth="1.2" strokeDasharray="2 11" strokeLinecap="round" />
      <circle className="sc-orbit sc-orbit-back" cx="300" cy="196" r="150" fill="none" stroke="rgba(198,245,95,0.22)" strokeWidth="1.2" strokeDasharray="1 14" strokeLinecap="round" />

      {/* Floor */}
      <ellipse cx="300" cy="355" rx="272" ry="16" fill="rgba(0,0,0,0.45)" />

      {/* Desk */}
      <rect x="172" y="284" width="10" height="70" rx="3" fill="#141c2a" stroke="#2c3d56" strokeWidth="1.5" />
      <rect x="418" y="284" width="10" height="70" rx="3" fill="#141c2a" stroke="#2c3d56" strokeWidth="1.5" />
      <rect x="150" y="270" width="300" height="14" rx="7" fill="url(#sc-body)" stroke="#34465f" strokeWidth="2" />

      {/* Coffee cup and plant */}
      <rect x="168" y="252" width="16" height="18" rx="3" fill="#1d2a3e" stroke="#34465f" strokeWidth="1.5" />
      <path d="M184 257 q7 0 7 6 q0 6 -7 6" fill="none" stroke="#34465f" strokeWidth="2" />
      <path className="sc-steam" d="M173 246 q-3 -5 0 -9 M179 246 q-3 -5 0 -9" fill="none" stroke="rgba(215,230,255,0.35)" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="418" y="254" width="18" height="16" rx="3" fill="#1d2a3e" stroke="#34465f" strokeWidth="1.5" />
      <ellipse cx="427" cy="246" rx="4.5" ry="11" fill="#2dd4bf" fillOpacity="0.85" />
      <ellipse cx="420" cy="249" rx="4" ry="9" fill="#c6f55f" fillOpacity="0.8" transform="rotate(-28 420 249)" />
      <ellipse cx="434" cy="249" rx="4" ry="9" fill="#60a5fa" fillOpacity="0.7" transform="rotate(28 434 249)" />

      {/* Monitor */}
      <rect x="288" y="226" width="24" height="38" fill="#141c2a" stroke="#2c3d56" strokeWidth="1.5" />
      <rect x="254" y="262" width="92" height="8" rx="4" fill="#1b2738" stroke="#34465f" strokeWidth="1.5" />
      <rect x="196" y="78" width="208" height="148" rx="14" fill="#0b1018" stroke="#3a4b66" strokeWidth="3" />
      <rect x="204" y="86" width="192" height="132" rx="8" fill="url(#sc-screen)" />
      <circle cx="214" cy="97" r="2.5" fill="rgba(255,255,255,0.28)" />
      <circle cx="223" cy="97" r="2.5" fill="rgba(255,255,255,0.28)" />
      <circle cx="232" cy="97" r="2.5" fill="rgba(255,255,255,0.28)" />
      <rect x="204" y="104" width="192" height="1" fill="rgba(255,255,255,0.08)" />
      {works.map((work, k) => (
        <g className={`sc-t sc-t-${k}`} key={work.title}>
          <text className="sc-label" x="214" y="123">{work.label}</text>
          <text className="sc-title" x="214" y="147">{work.title}</text>
          <text className="sc-type" x="214" y="162">{work.type}</text>
        </g>
      ))}
      <rect className="sc-code" x="214" y="176" width="112" height="5" rx="2.5" fill="#c6f55f" fillOpacity="0.85" />
      <rect className="sc-code sc-code-2" x="214" y="188" width="82" height="5" rx="2.5" fill="#2dd4bf" fillOpacity="0.85" />
      <rect className="sc-code sc-code-3" x="214" y="200" width="136" height="5" rx="2.5" fill="#60a5fa" fillOpacity="0.85" />
      <rect className="sc-flash" x="204" y="86" width="192" height="132" rx="8" fill="#c6f55f" />

      {/* Drone above the screen */}
      <g className="sc-drone">
        <polygon className="sc-beam" points="300,56 266,80 334,80" fill="rgba(96,165,250,0.14)" />
        <line x1="288" y1="30" x2="292" y2="34" stroke="#3a4b66" strokeWidth="2" strokeLinecap="round" />
        <line x1="312" y1="30" x2="308" y2="34" stroke="#3a4b66" strokeWidth="2" strokeLinecap="round" />
        <rect className="sc-prop" x="276" y="24" width="22" height="3.5" rx="1.75" fill="#60a5fa" fillOpacity="0.75" />
        <rect className="sc-prop sc-prop-2" x="302" y="24" width="22" height="3.5" rx="1.75" fill="#60a5fa" fillOpacity="0.75" />
        <ellipse cx="300" cy="42" rx="25" ry="13" fill="url(#sc-body)" stroke="#3a4b66" strokeWidth="2" />
        <circle className="sc-eye" cx="300" cy="42" r="5.5" fill="#60a5fa" />
      </g>

      {/* Robot A: square head, waves at the screen */}
      <g className="sc-bot sc-bot-a">
        <ellipse cx="100" cy="354" rx="34" ry="5" fill="rgba(0,0,0,0.4)" />
        <rect x="80" y="272" width="15" height="70" rx="6" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" />
        <rect x="105" y="272" width="15" height="70" rx="6" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" />
        <rect x="74" y="338" width="27" height="13" rx="6.5" fill="#2a3a52" />
        <rect x="99" y="338" width="27" height="13" rx="6.5" fill="#2a3a52" />
        <rect x="55" y="206" width="14" height="52" rx="7" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" />
        <circle cx="62" cy="262" r="8" fill="#2a3a52" />
        <rect x="72" y="200" width="56" height="72" rx="17" fill="url(#sc-body)" stroke="#3a4b66" strokeWidth="2" />
        <circle cx="100" cy="224" r="8.5" fill="none" stroke="#c6f55f" strokeWidth="2" />
        <circle className="sc-beacon" cx="100" cy="224" r="3.5" fill="#c6f55f" />
        <rect x="86" y="244" width="28" height="5" rx="2.5" fill="#2a3a52" />
        <rect x="90" y="254" width="20" height="5" rx="2.5" fill="#2a3a52" />
        <rect x="94" y="192" width="12" height="9" fill="#2a3a52" />
        <rect x="63" y="161" width="7" height="16" rx="3" fill="#2a3a52" />
        <rect x="130" y="161" width="7" height="16" rx="3" fill="#2a3a52" />
        <rect x="70" y="146" width="60" height="46" rx="15" fill="url(#sc-body)" stroke="#3a4b66" strokeWidth="2" />
        <rect x="78" y="156" width="44" height="24" rx="12" fill="#05080d" />
        <circle className="sc-eye" cx="91" cy="168" r="4.5" fill="#c6f55f" />
        <circle className="sc-eye" cx="109" cy="168" r="4.5" fill="#c6f55f" />
        <line x1="100" y1="128" x2="100" y2="146" stroke="#3a4b66" strokeWidth="3" strokeLinecap="round" />
        <circle className="sc-beacon" cx="100" cy="122" r="6" fill="#c6f55f" />
        <g className="sc-wave">
          <rect x="126" y="205" width="44" height="14" rx="7" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" transform="rotate(-40 130 212)" />
          <circle cx="162" cy="185" r="8" fill="#2a3a52" />
        </g>
      </g>

      {/* Robot B: round head and a hover base, holds a tablet */}
      <g className="sc-bot sc-bot-b">
        <ellipse className="sc-pad" cx="500" cy="354" rx="30" ry="5" fill="rgba(45,212,191,0.28)" />
        <path className="sc-flame" d="M492 291 h16 l-8 34 z" fill="url(#sc-flame)" />
        <path d="M485 267 h30 l-6 24 h-18 z" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" strokeLinejoin="round" />
        <rect x="531" y="206" width="13" height="48" rx="6.5" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" />
        <circle cx="537" cy="258" r="7.5" fill="#2a3a52" />
        <rect x="474" y="197" width="52" height="72" rx="24" fill="url(#sc-body)" stroke="#3a4b66" strokeWidth="2" />
        <rect x="488" y="214" width="24" height="17" rx="4" fill="#05080d" />
        <polyline points="493,223 498,228 508,218" fill="none" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="494" y="190" width="12" height="8" fill="#2a3a52" />
        <circle cx="500" cy="165" r="27" fill="url(#sc-body)" stroke="#3a4b66" strokeWidth="2" />
        <rect x="480" y="155" width="40" height="22" rx="11" fill="#05080d" />
        <circle className="sc-eye" cx="500" cy="166" r="6.5" fill="#2dd4bf" />
        <line x1="500" y1="124" x2="500" y2="138" stroke="#3a4b66" strokeWidth="3" strokeLinecap="round" />
        <circle className="sc-beacon" cx="500" cy="118" r="5.5" fill="#2dd4bf" />
        <g className="sc-wave sc-wave-b">
          <rect x="430" y="207" width="44" height="13" rx="6.5" fill="#1b2738" stroke="#3a4b66" strokeWidth="2" transform="rotate(30 474 214)" />
          <g transform="rotate(-8 428 180)">
            <rect x="410" y="166" width="38" height="28" rx="4" fill="#0b1220" stroke="#2dd4bf" strokeWidth="1.6" />
            <rect x="416" y="173" width="18" height="3" rx="1.5" fill="#2dd4bf" fillOpacity="0.8" />
            <rect x="416" y="179" width="26" height="3" rx="1.5" fill="#c6f55f" fillOpacity="0.7" />
            <rect x="416" y="185" width="12" height="3" rx="1.5" fill="#60a5fa" fillOpacity="0.8" />
          </g>
          <circle cx="438" cy="192" r="7" fill="#2a3a52" />
        </g>
      </g>
    </svg>
  )
}
