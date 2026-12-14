// One drawing per project. These are illustrations of what each product does,
// not screenshots. Colours come from the page's accent (--pa) in globals.css.

const Frame = ({ label, children }) => (
  <svg className="art" viewBox="0 0 400 300" role="img" aria-label={label}>
    {children}
  </svg>
)

// MMS Web: a dashboard in a browser window.
const MmsWeb = () => (
  <Frame label="Illustration of a web dashboard with a menu, summary tiles, a table and a chart">
    <rect className="sf" x="20" y="30" width="360" height="240" rx="14" />
    <path className="ln" d="M20 62H380M110 62V270" />
    <circle className="dm" cx="40" cy="46" r="4" />
    <circle className="dm" cx="54" cy="46" r="4" />
    <circle className="af" cx="68" cy="46" r="4" />
    <rect className="sf" x="90" y="38" width="180" height="16" rx="8" />
    <rect className="af" x="34" y="82" width="60" height="8" rx="4" />
    {[104, 126, 148, 170].map((y) => <rect className="dm" key={y} x="34" y={y} width={y % 44 === 16 ? 44 : 56} height="8" rx="4" />)}
    {[126, 206, 286].map((x, i) => (
      <g key={x}>
        <rect className={i === 0 ? 'as' : 'sf'} x={x} y="78" width="70" height="44" rx="8" />
        <rect className="dm" x={x + 10} y="88" width="30" height="5" rx="2.500" />
        <rect className={i === 0 ? 'af' : 'dm'} x={x + 10} y="101" width="44" height="9" rx="4.500" />
      </g>
    ))}
    <rect className="sf" x="126" y="138" width="150" height="112" rx="8" />
    {[156, 176, 196, 216, 236].map((y, i) => (
      <g key={y}>
        <circle className={i === 1 ? 'af' : 'dm'} cx="140" cy={y} r="3" />
        <rect className="dm" x="150" y={y - 3} width={[70, 96, 58, 84, 64][i]} height="6" rx="3" />
        <rect className="dm" x="252" y={y - 3} width="14" height="6" rx="3" />
      </g>
    ))}
    <circle className="ring" cx="322" cy="194" r="30" />
    <circle className="ring is-on" cx="322" cy="194" r="30" strokeDasharray="122 189" transform="rotate(-90 322 194)" />
  </Frame>
)

// Telecalling backend: how a call event moves through the service.
const Telecalling = () => (
  <Frame label="Diagram: the dialer sends call events to a Go service, which writes to PostgreSQL, runs background work on Temporal and serves dashboards">
    <path className="ac flow" d="M110 85H155M255 85H300M205 120V190M240 120V152H345V195" />
    <rect className="sf" x="20" y="60" width="90" height="50" rx="10" />
    <text x="65" y="89" textAnchor="middle">Dialer</text>
    <rect className="as" x="155" y="50" width="100" height="70" rx="12" />
    <text className="hi" x="205" y="82" textAnchor="middle">Go</text>
    <text x="205" y="99" textAnchor="middle">service</text>
    <rect className="sf" x="300" y="60" width="90" height="50" rx="10" />
    <text x="345" y="89" textAnchor="middle">PostgreSQL</text>
    <rect className="sf" x="155" y="190" width="100" height="56" rx="10" />
    <text x="205" y="222" textAnchor="middle">Temporal</text>
    <rect className="sf" x="300" y="195" width="90" height="46" rx="10" />
    <text x="345" y="222" textAnchor="middle">Dashboards</text>
    <text className="sm" x="132" y="76" textAnchor="middle">events</text>
    <text className="sm" x="278" y="76" textAnchor="middle">1 txn</text>
    <text className="sm" x="196" y="160" textAnchor="end">retries, roll-ups</text>
    <circle className="af pulse" cx="155" cy="85" r="4" />
  </Frame>
)

// Mconnect: the Android app, with QR check-in, GPS and voice typing.
const Mconnect = () => (
  <Frame label="Illustration of an Android phone showing a QR check-in, a map pin and a voice typing bar">
    <rect className="sf" x="130" y="15" width="140" height="270" rx="22" />
    <circle className="dm" cx="200" cy="32" r="4" />
    <rect className="sf" x="152" y="52" width="56" height="56" rx="6" />
    {[[158, 58], [190, 58], [158, 90]].map(([x, y]) => <rect className="af" key={`${x}-${y}`} x={x} y={y} width="12" height="12" rx="2" />)}
    {[[176, 60], [178, 76], [192, 78], [176, 92], [194, 94], [164, 76]].map(([x, y]) => <rect className="dm" key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1" />)}
    <circle className="as" cx="236" cy="80" r="14" />
    <path className="ac" d="M229.500 80.500l4.500 4.500 8.500-9.500" />
    <rect className="sf" x="146" y="122" width="108" height="70" rx="10" />
    <path className="ln" d="M146 170C176 158 196 182 254 164M178 122C184 146 170 166 176 192" />
    <circle className="halo pulse" cx="206" cy="152" r="20" />
    <path className="af" d="M206 136c-6 0-10.500 4.500-10.500 10 0 7.500 10.500 16 10.500 16s10.500-8.500 10.500-16c0-5.500-4.500-10-10.500-10zm0 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
    <rect className="sf" x="146" y="204" width="108" height="30" rx="15" />
    <rect className="af" x="160" y="211" width="8" height="12" rx="4" />
    <path className="ac" d="M157 219a7 7 0 0 0 14 0M164 226v3" />
    {[182, 190, 198, 206, 214, 222, 230, 238].map((x, i) => {
      const h = [6, 12, 18, 9, 15, 7, 12, 5][i]
      return <rect className="dm" key={x} x={x} y={219 - h / 2} width="3" height={h} rx="1.500" />
    })}
    <rect className="af" x="160" y="248" width="80" height="18" rx="9" />
    <path className="ln" d="M118 80H148M118 219H144M258 152H282" />
    <text x="112" y="84" textAnchor="end">QR check-in</text>
    <text x="112" y="223" textAnchor="end">Voice typing</text>
    <text x="288" y="156">GPS arrival</text>
  </Frame>
)

// FoundationChat: the iOS chat app.
const FoundationChat = () => (
  <Frame label="Illustration of an iPhone chat screen with messages, a reaction, a voice message and delivery ticks">
    <rect className="sf" x="130" y="15" width="140" height="270" rx="26" />
    <rect className="dm" x="180" y="26" width="40" height="10" rx="5" />
    <rect className="sf" x="144" y="56" width="78" height="26" rx="13" />
    <rect className="dm" x="156" y="66" width="52" height="6" rx="3" />
    <rect className="af" x="178" y="94" width="78" height="26" rx="13" />
    <rect className="ink" x="190" y="104" width="44" height="6" rx="3" />
    <circle className="as" cx="180" cy="120" r="9" />
    <path className="af" d="M180 124.500l-3.800-3.700a2.300 2.300 0 0 1 3.300-3.200l.500.500.500-.500a2.300 2.300 0 0 1 3.300 3.200z" />
    <rect className="sf" x="144" y="140" width="100" height="30" rx="15" />
    <path className="af" d="M156 148.500v13l10-6.500z" />
    {[174, 181, 188, 195, 202, 209, 216, 223, 230].map((x, i) => {
      const h = [8, 14, 6, 16, 10, 18, 7, 12, 5][i]
      return <rect className="dm" key={x} x={x} y={155 - h / 2} width="3" height={h} rx="1.500" />
    })}
    <rect className="af" x="190" y="184" width="66" height="24" rx="12" />
    <rect className="ink" x="202" y="193" width="34" height="6" rx="3" />
    <path className="ac" d="M236 216l3 3 6-6.500M243 216l3 3 6-6.500" />
    <rect className="sf" x="144" y="246" width="88" height="24" rx="12" />
    <circle className="af" cx="246" cy="258" r="11" />
    <path className="ink-line" d="M246 263v-10M241.500 257.500l4.500-4.500 4.500 4.500" />
    <path className="ln" d="M118 155H142M118 120H168M258 216H282" />
    <text x="112" y="159" textAnchor="end">Voice message</text>
    <text x="112" y="124" textAnchor="end">Reactions</text>
    <text x="288" y="220">Delivered</text>
  </Frame>
)

// AutoEnhance: the same room before and after.
const Room = ({ lit }) => (
  <g className={lit ? 'room is-lit' : 'room'}>
    <rect className="wall" x="30" y="40" width="340" height="220" />
    <rect className="pane" x="140" y="72" width="120" height="92" rx="4" />
    <circle className="sun" cx="232" cy="100" r="12" />
    <path className="hill" d="M140 164V140c22-14 40-10 58 0s40 10 62-4v28z" />
    <path className="bar" d="M200 72V164M140 118H260M140 72h120v92H140z" />
    <path className="bar" d="M30 214H370" />
    <rect className="seat" x="52" y="170" width="96" height="30" rx="10" />
    <rect className="seat" x="46" y="188" width="108" height="26" rx="9" />
    <path className="bar" d="M312 214V128" />
    <path className="seat" d="M296 128h32l-7-26h-18z" />
  </g>
)

const AutoEnhance = () => (
  <Frame label="Illustration of the same room photo before and after enhancement, split by a slider">
    <defs>
      <clipPath id="art-frame"><rect x="30" y="40" width="340" height="220" rx="14" /></clipPath>
      <clipPath id="art-after"><rect x="200" y="40" width="170" height="220" /></clipPath>
    </defs>
    <g clipPath="url(#art-frame)">
      <Room />
      <g clipPath="url(#art-after)"><Room lit /></g>
    </g>
    <rect className="ln" x="30" y="40" width="340" height="220" rx="14" />
    <path className="ac" d="M200 28V272" />
    <circle className="knob" cx="200" cy="150" r="15" />
    <path className="ac" d="M195 144l-5 6 5 6M205 144l5 6-5 6" />
    <rect className="tag" x="42" y="50" width="56" height="20" rx="10" />
    <text x="70" y="64" textAnchor="middle">Before</text>
    <rect className="tag is-on" x="308" y="50" width="50" height="20" rx="10" />
    <text className="hi" x="333" y="64" textAnchor="middle">After</text>
  </Frame>
)

// Gate Guard: a gate, an ID check and the attendance clock.
const GateGuard = () => (
  <Frame label="Illustration of a security gate with a raised barrier, an approved ID card and an attendance clock">
    <path className="ln" d="M20 240H380" />
    <rect className="sf" x="40" y="120" width="80" height="120" rx="6" />
    <path className="ln" d="M32 120H128" />
    <rect className="as" x="54" y="136" width="52" height="36" rx="4" />
    <rect className="dm" x="60" y="190" width="40" height="6" rx="3" />
    <rect className="dm" x="60" y="204" width="28" height="6" rx="3" />
    <circle className="sf" cx="80" cy="72" r="24" />
    <path className="ac" d="M80 58v14l10 7" />
    <text x="80" y="36" textAnchor="middle">Attendance log</text>
    <rect className="sf" x="140" y="176" width="14" height="64" rx="3" />
    <g transform="rotate(-20 147 186)">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect className={i % 2 === 0 ? 'af' : 'dm'} key={i} x={150 + i * 30} y="182" width="30" height="8" />
      ))}
    </g>
    <circle className="af pulse" cx="147" cy="186" r="5" />
    <rect className="sf" x="252" y="58" width="116" height="74" rx="10" />
    <circle className="dm" cx="280" cy="86" r="13" />
    <rect className="dm" x="302" y="76" width="50" height="6" rx="3" />
    <rect className="dm" x="302" y="90" width="34" height="6" rx="3" />
    <rect className="dm" x="266" y="112" width="60" height="6" rx="3" />
    <circle className="af" cx="352" cy="118" r="12" />
    <path className="ink-line" d="M346 118.500l4 4 8-8.500" />
    <path className="ac flow" d="M300 132V186" />
    <text x="262" y="222">Entry · Exit</text>
  </Frame>
)

// Asset Management: shelves of assets, with one selected.
const AssetManagement = () => (
  <Frame label="Illustration of warehouse shelves with one asset selected, showing its location, condition and who it is assigned to">
    {[0, 1, 2].map((row) => (
      <g key={row}>
        <path className="ln" d="M20 0H270" transform={`translate(0 ${104 + row * 62})`} />
        {[0, 1, 2, 3].map((col) => {
          const picked = row === 1 && col === 2
          const x = 30 + col * 60
          const y = 62 + row * 62
          return (
            <g key={col}>
              <rect className={picked ? 'as' : 'sf'} x={x} y={y} width="50" height="40" rx="5" />
              <path className={picked ? 'ac' : 'ln'} d={`M${x} ${y + 12}H${x + 50}M${x + 20} ${y}v12M${x + 30} ${y}v12`} />
            </g>
          )
        })}
      </g>
    ))}
    <path className="ac flow" d="M175 124V114H280V100H290" />
    <circle className="af pulse" cx="175" cy="124" r="4" />
    <rect className="sf" x="290" y="62" width="96" height="150" rx="10" />
    <circle className="af" cx="304" cy="80" r="4" />
    <rect className="dm" x="314" y="77" width="50" height="6" rx="3" />
    {['Location', 'Condition', 'Assigned'].map((word, i) => (
      <g key={word}>
        <text className="sm" x="302" y={112 + i * 36}>{word}</text>
        <rect className={i === 0 ? 'af' : 'dm'} x="302" y={118 + i * 36} width={[62, 44, 54][i]} height="7" rx="3.500" />
      </g>
    ))}
  </Frame>
)

const art = {
  'mms-web': MmsWeb,
  'telecalling-backend': Telecalling,
  mconnect: Mconnect,
  foundationchat: FoundationChat,
  autoenhance: AutoEnhance,
  'gate-guard': GateGuard,
  'asset-management': AssetManagement,
}

export default function ProjectArt({ slug }) {
  const Art = art[slug]
  return Art ? <Art /> : null
}
