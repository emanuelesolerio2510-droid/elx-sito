// Original app icons for the home desktop, one per solution, in `solutions` order.
// Shape: the continuous-corner square desktop systems use, on a 100x100 grid.
const SHAPE = 'M34.2 0H65.8C75.65 0 80.57 0 85.87 1.68C91.66 3.78 96.22 8.34 98.32 14.13C100 19.43 100 24.35 100 34.2V65.8C100 75.65 100 80.57 98.32 85.87C96.22 91.66 91.66 96.22 85.87 98.32C80.57 100 75.65 100 65.8 100H34.2C24.35 100 19.43 100 14.13 98.32C8.34 96.22 3.78 91.66 1.68 85.87C0 80.57 0 75.65 0 65.8V34.2C0 24.35 0 19.43 1.68 14.13C3.78 8.34 8.34 3.78 14.13 1.68C19.43 0 24.35 0 34.2 0Z';
const line = {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'};

// [background top, background bottom, artwork(url)]; url(id) points at this icon's own gradients
const ICONS = [
  // mobile apps
  ['#5ac8fa', '#0a5fe0', () => <>
    <rect x="29" y="12" width="42" height="76" rx="9" fill="#10131c" />
    <rect x="32" y="15" width="36" height="70" rx="6.500" fill="#f4f7ff" />
    <rect x="43" y="18" width="14" height="4.500" rx="2.250" fill="#10131c" />
    {['#ff5f57', '#febc2e', '#28c840', '#0a84ff', '#bf5af2', '#ff9f0a', '#64d2ff', '#ff375f', '#30d158'].map((c, i) => <rect key={c} x={36 + (i % 3) * 10.500} y={28 + Math.floor(i / 3) * 11} width="7.500" height="7.500" rx="2" fill={c} />)}
    <rect x="36" y="69" width="28" height="11" rx="4" fill="#d6dcea" />
    <rect x="39" y="71" width="7" height="7" rx="2" fill="#0a84ff" /><rect x="54" y="71" width="7" height="7" rx="2" fill="#30d158" />
  </>],
  // web platforms
  ['#ffffff', '#dfe5f1', () => <>
    <rect x="12" y="18" width="76" height="64" rx="8" fill="#fff" stroke="#b9c3d8" strokeWidth="1.500" />
    <path d="M12 26a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v6H12z" fill="#2b6fe8" />
    <circle cx="20" cy="25" r="2.500" fill="#ff5f57" /><circle cx="28" cy="25" r="2.500" fill="#febc2e" /><circle cx="36" cy="25" r="2.500" fill="#28c840" />
    <rect x="18" y="38" width="15" height="38" rx="3" fill="#e8eefb" />
    <rect x="38" y="38" width="44" height="9" rx="3" fill="#c9d8fb" />
    {[[40, 65, '#5ea6ff'], [51, 58, '#2b6fe8'], [62, 62, '#5ea6ff'], [73, 52, '#2b6fe8']].map(([x, y, c]) => <rect key={x} x={x} y={y} width="7" height={76 - y} rx="2" fill={c} />)}
  </>],
  // custom software
  ['#3a3f4d', '#12141b', () => <>
    <rect x="10" y="16" width="80" height="68" rx="9" fill="#0b0d13" stroke="#fff" strokeOpacity=".16" />
    <circle cx="19" cy="25" r="2.500" fill="#ff5f57" /><circle cx="27" cy="25" r="2.500" fill="#febc2e" /><circle cx="35" cy="25" r="2.500" fill="#28c840" />
    <path d="M37 46l-8 8 8 8" stroke="#5ac8fa" strokeWidth="4" {...line} />
    <path d="M63 46l8 8-8 8" stroke="#5ac8fa" strokeWidth="4" {...line} />
    <path d="M54 43l-8 22" stroke="#ff9f0a" strokeWidth="4" {...line} />
  </>],
  // websites
  ['#f7f9ff', '#cfd9ee', (url) => <>
    <defs><radialGradient id={url('g').id} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#8fe3ff" /><stop offset=".55" stopColor="#1e8cf0" /><stop offset="1" stopColor="#0a3fa8" /></radialGradient></defs>
    <g transform="translate(50 39) scale(.68) translate(-50 -50)">
    <circle cx="50" cy="50" r="36" fill={url('g').ref} />
    <path d="M14 50h72M50 14c-24 22-24 50 0 72M50 14c24 22 24 50 0 72M19 32q31 12 62 0M19 68q31-12 62 0" stroke="#fff" strokeOpacity=".8" strokeWidth="2.200" {...line} />
    <ellipse cx="39" cy="29" rx="17" ry="9" fill="#fff" opacity=".3" transform="rotate(-30 39 29)" />
    </g>
    <text x="50" y="84" textAnchor="middle" fill="#0a3fa8" fontFamily="-apple-system,Helvetica,Arial,sans-serif" fontSize="19" fontWeight="800" letterSpacing=".5">www</text>
  </>],
  // operations tools
  ['#ffffff', '#e6e9f0', () => <>
    <path d="M0 24h100" stroke="#ff453a" strokeWidth="0" />
    {[['#34c759', 26], ['#ff9f0a', 50], ['#0a84ff', 74]].map(([c, y], i) => <g key={c}>
      <circle cx="25" cy={y} r="9.500" fill={c} />
      {i < 2 && <path d={`M20.500 ${y}l3.500 3.500 6-7`} stroke="#fff" strokeWidth="3" {...line} />}
      <rect x="41" y={y - 7} width={[44, 36, 40][i]} height="5.500" rx="2.750" fill="#3a3f4d" />
      <rect x="41" y={y + 2.500} width={[30, 42, 24][i]} height="4.500" rx="2.250" fill="#c3c9d6" />
    </g>)}
  </>],
  // integrations and APIs: a plug inside code braces
  ['#b98cff', '#5b2bd6', () => <>
    <path d="M29 20c-9 0-9 6-9 14 0 9-1 13-8 16 7 3 8 7 8 16 0 8 0 14 9 14M71 20c9 0 9 6 9 14 0 9 1 13 8 16-7 3-8 7-8 16 0 8 0 14-9 14" stroke="#fff" strokeOpacity=".6" strokeWidth="6" {...line} />
    <path d="M43 26v14M57 26v14" stroke="#ffd60a" strokeWidth="7" {...line} />
    <path d="M50 62v17" stroke="#fff" strokeWidth="7" {...line} />
    <path d="M33 39h34v8a17 17 0 0 1-34 0z" fill="#fff" />
  </>],
  // analytics and reporting
  ['#ffffff', '#e3e8f3', () => <>
    <g transform="translate(50 50) scale(.84) translate(-50 -50)">
    <path d="M14 30h72M14 46h72M14 62h72" stroke="#d5dbe8" strokeWidth="1.500" />
    {[[18, 54, '#5ac8fa'], [35, 42, '#0a84ff'], [52, 50, '#8b7cf6'], [69, 28, '#ff375f']].map(([x, y, c]) => <rect key={x} x={x} y={y} width="13" height={82 - y} rx="3.500" fill={c} />)}
    <path d="M20 42l21-14 17 8 24-21" stroke="#1d2130" strokeWidth="3.500" {...line} />
    <circle cx="82" cy="15" r="4.500" fill="#fff" stroke="#1d2130" strokeWidth="3" />
    <path d="M14 82h72" stroke="#8d96ab" strokeWidth="2.500" />
    </g>
  </>],
  // customer experience
  ['#ff6475', '#dd0d33', () => <>
    <path d="M50 82S17 63 17 39c0-11 8-19 17.500-19C42 20 47 24 50 30c3-6 8-10 15.500-10C75 20 83 28 83 39c0 24-33 43-33 43z" fill="#fff" />
    <path d="M50 39l4.200 8.600 9.400 1.400-6.800 6.600 1.600 9.400-8.400-4.400-8.400 4.400 1.600-9.400-6.800-6.600 9.400-1.400z" fill="#ffb800" />
  </>],
  // automations
  ['#454b5c', '#161922', () => <>
    <path d="M50 28V17" stroke="#c9d0de" strokeWidth="4" {...line} /><circle cx="50" cy="15" r="5.500" fill="#ffd60a" />
    <rect x="12" y="46" width="9" height="19" rx="4.500" fill="#8e96aa" /><rect x="79" y="46" width="9" height="19" rx="4.500" fill="#8e96aa" />
    <rect x="20" y="28" width="60" height="52" rx="17" fill="#e9edf6" />
    <rect x="27" y="39" width="46" height="24" rx="12" fill="#141824" />
    <circle cx="40" cy="51" r="6" fill="#5ac8fa" /><circle cx="60" cy="51" r="6" fill="#5ac8fa" />
    <path d="M42 71h16" stroke="#8e96aa" strokeWidth="4.500" {...line} />
  </>],
  // secure infrastructure: the site's padlock, made solid
  ['#00dcff', '#0076f5', (url) => <>
    <defs>
      <linearGradient id={url('b').id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#cfdcf7" /></linearGradient>
      <linearGradient id={url('h').id} gradientUnits="userSpaceOnUse" x1="31" y1="0" x2="69" y2="0"><stop offset="0" stopColor="#dbe6fb" /><stop offset=".45" stopColor="#fff" /><stop offset="1" stopColor="#a9bfee" /></linearGradient>
    </defs>
    <g transform="translate(50 50) scale(.74) translate(-50 -52)">
    <path d="M35 50V35a15 15 0 0 1 30 0v15" stroke={url('h').ref} strokeWidth="9" {...line} />
    <rect x="23" y="44" width="54" height="40" rx="11" fill={url('b').ref} />
    <path d="M50 56.500a6.500 6.500 0 0 1 3 12.300V73a3 3 0 0 1-6 0v-4.200a6.500 6.500 0 0 1 3-12.300z" fill="#0094f8" />
    </g>
  </>, true],
  // design systems
  ['#ffffff', '#e8e5f4', () => <>
    {['#ff453a', '#ff9f0a', '#ffd60a', '#30d158', '#64d2ff', '#0a84ff', '#5e5ce6', '#bf5af2'].map((c, i) => <rect key={c} x="41" y="12" width="18" height="40" rx="9" fill={c} opacity=".88" transform={`rotate(${i * 45} 50 50)`} />)}
    <circle cx="50" cy="50" r="7" fill="#fff" />
  </>],
  // support and maintenance: a message on top, the wrench below
  ['#ffffff', '#d9dee8', (url) => <>
    <defs><linearGradient id={url('w').id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6c7893" /><stop offset="1" stopColor="#2b3245" /></linearGradient><linearGradient id={url('m').id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#00c6ff" /><stop offset="1" stopColor="#0066ff" /></linearGradient></defs>
    <path d="M32 14h36a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12H44L31 60V50a12 12 0 0 1-11-12V26a12 12 0 0 1 12-12z" fill={url('m').ref} />
    <circle cx="37" cy="32" r="4" fill="#fff" /><circle cx="50" cy="32" r="4" fill="#fff" /><circle cx="63" cy="32" r="4" fill="#fff" />
    <path transform="translate(50 73) rotate(90) scale(.82) translate(-50 -45)" d="M43.500 37V76a6.500 6.500 0 0 0 13 0V37A16 16 0 0 0 57 9v12l-7 5-7-5V9a16 16 0 0 0 .5 28z" fill={url('w').ref} stroke="#fff" strokeOpacity=".55" strokeWidth="1.500" strokeLinejoin="round" />
  </>],
  // databases: a flat rack of three servers
  ['#6f8cff', '#2430a6', () => <>
    {[18, 40, 62].map((y) => <g key={y}>
      <rect x="18" y={y} width="64" height="19" rx="6" fill="#fff" />
      <circle cx="28" cy={y + 9.500} r="3" fill="#30d158" /><circle cx="37" cy={y + 9.500} r="3" fill="#2430a6" />
      <path d={`M52 ${y + 9.500}h20`} stroke="#2430a6" strokeWidth="3.500" strokeLinecap="round" />
    </g>)}
  </>],
  // data sharing: a signal going out both ways from one point
  ['#42f36b', '#10bb3c', () => <>
    <path d="M37 37a18.400 18.400 0 0 0 0 26M63 37a18.400 18.400 0 0 1 0 26" stroke="#fff" strokeWidth="6.500" {...line} />
    <path d="M26 26a34 34 0 0 0 0 48M74 26a34 34 0 0 1 0 48" stroke="#fff" strokeOpacity=".6" strokeWidth="6.500" {...line} />
    <circle cx="50" cy="50" r="9.500" fill="#fff" />
  </>],
  // hosting and monitoring
  ['#10261c', '#040b08', () => <>
    <path d="M0 20h100M0 40h100M0 60h100M0 80h100M20 0v100M40 0v100M60 0v100M80 0v100" stroke="#30d158" strokeOpacity=".17" />
    <path d="M8 52h21l8-20 13 42 11-32 7 10h24" stroke="#4cf07a" strokeOpacity=".28" strokeWidth="13" {...line} />
    <path d="M8 52h21l8-20 13 42 11-32 7 10h24" stroke="#4cf07a" strokeWidth="5.500" {...line} />
  </>],
  // migrations
  ['#ffc14d', '#e2650a', () => <>
    <path d="M10 27a5 5 0 0 1 5-5h12l5 6h15a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5z" fill="#fff" opacity=".65" />
    <path d="M48 52a5 5 0 0 1 5-5h12l5 6h15a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H53a5 5 0 0 1-5-5z" fill="#fff" />
    <path d="M58 24c15 0 21 7 21 17M72 35l7 8 7-8" stroke="#fff" strokeWidth="5" {...line} />
    <path d="M58 68h18M70 61l7 7-7 7" stroke="#e2650a" strokeWidth="4.500" {...line} />
  </>],
  // placeholder: search
  ['#ffffff', '#d9dee8', () => <>
    <circle cx="44" cy="44" r="22" stroke="#2b3245" strokeWidth="9" {...line} />
    <path d="M61 61l19 19" stroke="#0a7cff" strokeWidth="11" {...line} />
  </>],
];

export default function AppIcon({i, tag = ''}) {
  const [top, bottom, art, flat] = ICONS[i];
  const url = (k) => ({id: `ai-${k}-${i}${tag}`, ref: `url(#ai-${k}-${i}${tag})`});
  const bg = url('bg'), clip = url('clip'), lift = url('lift'), sheen = url('sheen'), edge = url('edge');
  return (
    <svg className="os-icon" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={bg.id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient>
        <clipPath id={clip.id}><path d={SHAPE} /></clipPath>
        <filter id={lift.id} x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2.4" stdDeviation="2.2" floodColor="#000" floodOpacity=".34" /></filter>
        <linearGradient id={sheen.id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".12" /></linearGradient>
        <linearGradient id={edge.id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".35" stopColor="#fff" stopOpacity=".18" /><stop offset="1" stopColor="#000" stopOpacity=".28" /></linearGradient>
      </defs>
      <g clipPath={clip.ref}>
        <path d={SHAPE} fill={bg.ref} />
        <g filter={lift.ref}>{art(url)}</g>
        {/* flat: keeps the background exactly its own colour */}
        {!flat && <path d={SHAPE} fill={sheen.ref} />}
        {/* bevel: a lit top edge and a shaded bottom one */}
        <path d={SHAPE} fill="none" stroke={edge.ref} strokeWidth="2.6" />
      </g>
    </svg>
  );
}
