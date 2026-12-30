// Hero illustration for each solution page, keyed by the slug in solutions.js. All 560x420 SVG; motion lives in art.css.
import {useEffect, useState} from 'react';
import './art.css';

const Box = ({x, y, w, h, r = 12, c = 'p'}) => <rect className={c} x={x} y={y} width={w} height={h} rx={r} />;
const T = ({x, y, c = '', a, children}) => <text className={c} x={x} y={y} textAnchor={a}>{children}</text>;
// grey placeholder lines standing in for copy
const Lines = ({x, y, w, n = 3, gap = 12}) => Array.from({length: n}, (_, i) => <Box key={i} x={x} y={y + i * gap} w={w * [1, .8, .62, .9][i % 4]} h={5} r={2.5} c="ln" />);
const Win = ({x, y, w, h, title, children}) => (
  <g>
    <Box x={x} y={y} w={w} h={h} />
    <path className="hr" d={`M${x} ${y + 26}h${w}`} />
    {['#ff5f57', '#febc2e', '#28c840'].map((f, i) => <circle key={f} cx={x + 14 + i * 12} cy={y + 13} r="4" fill={f} />)}
    {title && <T x={x + w / 2} y={y + 17} c="s d" a="middle">{title}</T>}
    {children}
  </g>
);
// Apple's iPhone 18 Pro frame over our own screen; children use a 178x376 screen space
// app screens are laid out in phone points (390 wide), so type and spacing match a real app
const P = ({x, y, s, w = 400, c = '#fff', a, ls, children}) => <text x={x} y={y} textAnchor={a} style={{fontSize: s, fontWeight: w, fill: c, letterSpacing: ls}}>{children}</text>;
const IPhone = ({x, y, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="8" y="7" width="171.3" height="372" rx="26" fill="#0b1124" />
    <g transform="translate(8 7) scale(.962 .989)">
      <g transform="scale(.456)">
        <P x={72} y={48} s={17} w={600} a="middle">9:41</P>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={288 + i * 5} y={45 - i * 2.4} width="3.3" height={4.8 + i * 2.4} rx="1" fill="#fff" />)}
        <path transform="translate(316 37.5)" fill="#fff" d="M8.5 2.3c2.5 0 4.9 1 6.7 2.7l1.5-1.5C14.5 1.3 11.6 0 8.5 0S2.500 1.3 .3 3.500L1.8 5C3.600 3.300 6 2.3 8.5 2.3zM8.500 6c1.500 0 2.900 .6 4 1.600L14 6.100C12.500 4.600 10.600 3.800 8.500 3.800S4.500 4.600 3 6.100l1.500 1.500C5.600 6.600 7 6 8.500 6zM8.500 9.800c.6 0 1.200 .2 1.700 .7L8.500 12.200 6.800 10.500c.5-.5 1.1-.7 1.700-.7z" />
        <rect x="341" y="37" width="25" height="12.500" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" /><rect x="343" y="39" width="21" height="8.500" rx="2.500" fill="#fff" /><path d="M368 41v4.500c1-.4 1.700-1.200 1.700-2.200s-.7-1.900-1.700-2.300z" fill="#fff" fillOpacity=".45" />
      </g>
      {children}
    </g>
    <image href="/badges/iphone.png" width="187.25" height="386" />
  </g>
);
// a dot travelling along a path, over and over
const Run = ({d, dur = 3, begin = 0, c = 'dot'}) => <circle className={'mv ' + c} r="5"><animateMotion dur={dur + 's'} begin={begin + 's'} repeatCount="indefinite" path={d} /></circle>;
const Wire = ({d}) => <path className="wire flow" d={d} />;
const gear = (r, teeth) => Array.from({length: teeth * 4}, (_, i) => {
  const a = (i / (teeth * 4)) * Math.PI * 2, rr = i % 4 < 2 ? r : r * .8;
  return (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ' ' + (rr * Math.sin(a)).toFixed(1);
}).join('') + 'Z';
const Gear = ({x, y, r, teeth, c}) => <g transform={`translate(${x} ${y})`}><g className={'spin ' + c}><path className="gear" d={gear(r, teeth)} /><circle className="hole" r={r * .32} /></g></g>;
const Server = ({x, y, n = 3}) => Array.from({length: n}, (_, i) => (
  <g key={i}><Box x={x} y={y + i * 38} w={120} h={30} r={7} />
    {[0, 1].map((k) => <circle key={k} className="led blink" style={{animationDelay: (i * .4 + k * .2) + 's'}} cx={x + 16 + k * 14} cy={y + i * 38 + 15} r="3.5" />)}
    <path className="hr" d={`M${x + 60} ${y + i * 38 + 15}h46`} /></g>
));
const Doc = ({x, y}) => (
  <g className="float" style={{animationDelay: (x % 7) / 3 + 's'}}>
    <path className="p" d={`M${x} ${y}h38l16 16v52a6 6 0 0 1-6 6h-48a6 6 0 0 1-6-6v-62a6 6 0 0 1 6-6z`} />
    <path className="hr" d={`M${x + 38} ${y}v16h16`} />
    <Lines x={x + 4} y={y + 26} w={38} />
  </g>
);

// clock segments in a 17x40 cell
const SEG = {a: 'M4 0H13', b: 'M17 4V17', c: 'M17 23V36', d: 'M4 40H13', e: 'M0 23V36', f: 'M0 4V17', g: 'M4 20H13'};
// segments lit for 0-9
const LIT = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
// shows the visitor's time when the page loaded; the prerendered HTML holds 17:00 until then
function Digits({y}) {
  const [time, setTime] = useState('1700');
  useEffect(() => { const d = new Date(); setTime([d.getHours(), d.getMinutes()].map((n) => String(n).padStart(2, '0')).join('')); }, []);
  return [...time].map((n, i) => <g key={i} transform={`translate(${37.5 + i * 30 + (i > 1 ? 14 : 0)} ${y - 20})`}>{Object.entries(SEG).map(([k, d]) => <path key={k} d={d} stroke="#7cc4ff" strokeOpacity={LIT[n].includes(k) ? 1 : .09} strokeWidth="4.5" strokeLinecap="round" />)}</g>);
}
const ART = {
  'mobile-apps': (L) => (<>
    {/* both phones keep their true shape and only lean: a skewed front view looks stretched */}
    <g transform="translate(570 36) rotate(-4) scale(1.4)">
        <IPhone x={0} y={0}>
      {/* only the top two thirds show above the fade, so the content sits high */}
      <defs>
        <linearGradient id="shot" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stopColor="#141c34" stopOpacity="0" /><stop offset="1" stopColor="#141c34" /></linearGradient>
        <linearGradient id="me" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7cc4ff" /><stop offset="1" stopColor="#2f6fed" /></linearGradient>
        <clipPath id="shot-ios"><rect x="20" y="160" width="350" height="300" rx="24" /></clipPath>
      </defs>
      <g transform="scale(.456)">
        <P x={20} y={100} s={13} w={600} c="#8b93a7" ls=".6px">{L('SATURDAY', 'SABATO')}</P>
        <P x={20} y={134} s={28} w={700} ls="-.4px">{L('Good evening, Julia', 'Ciao, Giulia')}</P>
        <circle cx="348" cy="116" r="22" fill="url(#me)" /><P x={348} y={122} s={17} w={600} a="middle">{L('J', 'G')}</P>
        <g clipPath="url(#shot-ios)">
          <rect x="20" y="160" width="350" height="300" fill="#141c34" />
          <image href="/images/venue-management-software-3-800.jpg" x="20" y="160" width="350" height="214" preserveAspectRatio="xMidYMid slice" />
          <rect x="20" y="160" width="350" height="215" fill="url(#shot)" />
        </g>
        <rect x="20.500" y="160.500" width="349" height="299" rx="23.500" fill="none" stroke="#fff" strokeOpacity=".09" />
        <rect x="34" y="174" width="104" height="28" rx="14" fill="#0b1124" fillOpacity=".72" /><circle cx="49" cy="188" r="4" fill="#34d27b" /><P x={60} y={192.500} s={13} w={600}>{L('Confirmed', 'Confermato')}</P>
        <P x={38} y={382} s={22} w={700} ls="-.2px">{L('Your table tonight', 'Il tuo tavolo stasera')}</P>
        <P x={38} y={407} s={15} c="#a8b3cc">{L('21:00 · Table 12 · 4 guests', '21:00 · Tavolo 12 · 4 persone')}</P>
        <rect x="38" y="420" width="314" height="1" fill="#fff" fillOpacity=".08" />
        <P x={38} y={445} s={15} w={600} c="#7cc4ff">{L('View booking', 'Vedi prenotazione')}</P><path d="M344 434l7 6-7 6" fill="none" stroke="#7cc4ff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
        <P x={20} y={500} s={20} w={700}>{L('At your table', 'Al tuo tavolo')}</P>
        {[[L('Order drinks', 'Ordina'), 'M-11 -11H11L0 2ZM0 2V12M-7 12H7'], [L('Menu', 'Menu'), 'M-10 -12H10V12H-10ZM-5 -6H5M-5 0H5M-5 6H1'], [L('Pay bill', 'Paga'), 'M-13 -9H13V9H-13ZM-13 -3H13M-8 4H-2']].map(([name, icon], i) => <g key={name} transform={`translate(${20 + i * 120} 516)`}>
          <rect width="110" height="92" rx="20" fill="#141c34" /><path transform="translate(55 37)" d={icon} fill="none" stroke="#9cc2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><P x={55} y={75} s={13} w={500} a="middle">{name}</P>
        </g>)}
        <rect x="20" y="624" width="350" height="96" rx="20" fill="#2f6fed" />
        <P x={40} y={657} s={17} w={700}>{L('Rewards', 'Premi')}</P><P x={350} y={657} s={15} w={600} a="end">5 / 8</P>
        <P x={40} y={679} s={13} c="#dbe6ff">{L('3 more visits to a free drink', 'Ancora 3 visite per un drink')}</P>
        <rect x="40" y="692" width="310" height="8" rx="4" fill="#fff" fillOpacity=".25" /><rect x="40" y="692" width="194" height="8" rx="4" fill="#fff" />
      </g>
      <Box x={58} y={358} w={62} h={4} r={2} c="w" />
    </IPhone></g>
    {/* a recent Android next to it, turned the other way: thin even bezel, punch-hole camera */}
    <g transform="translate(175 18) rotate(4) scale(1.4)">
            <rect width="182" height="386" rx="26" fill="#07080c" stroke="#5b606c" strokeWidth="1.2" />
      <rect x="5" y="5" width="172" height="376" rx="22" fill="#0b1124" />
      <circle cx="91" cy="16" r="4.2" fill="#000" stroke="#22262f" />
      <linearGradient id="dim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1124" stopOpacity=".45" /><stop offset=".35" stopColor="#0b1124" stopOpacity="0" /><stop offset="1" stopColor="#0b1124" /></linearGradient>
      <clipPath id="shot-and"><rect x="5" y="5" width="172" height="134" rx="22" /></clipPath>
      <g clipPath="url(#shot-and)"><image href="/images/custom-event-and-fitness-apps-800.jpg" x="5" y="5" width="172" height="125" preserveAspectRatio="xMidYMid slice" /><rect x="5" y="5" width="172" height="126" fill="url(#dim)" /></g>
      <circle cx="91" cy="16" r="4.2" fill="#000" />
      <g transform="translate(5 5) scale(.441)">
        {/* Android status bar: Wi-Fi, signal and battery are the Material icons */}
        <P x={28} y={32} s={15} w={500}>9:30</P>
        <path transform="translate(306 17) scale(.75)" fill="#fff" d="M12 4C7.3 4 3.1 5.600 0 8.400L12 21.500 24 8.400C20.900 5.600 16.700 4 12 4z" />
        <path transform="translate(327 17) scale(.75)" fill="#fff" d="M2 22h20V2z" />
        <path transform="translate(346 17) scale(.75)" fill="#fff" d="M15.670 4H14V2h-4v2H8.330C7.600 4 7 4.600 7 5.330v15.330C7 21.400 7.600 22 8.330 22h7.330c.74 0 1.340-.6 1.340-1.330V5.330C17 4.600 16.400 4 15.670 4z" />
        <circle cx="40" cy="76" r="20" fill="#0b1124" fillOpacity=".6" /><path d="M48 76H32M39 69l-7 7 7 7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <P x={24} y={232} s={30} w={700} ls="-.4px">{L('Summer night', 'Notte d’estate')}</P>
        <P x={24} y={255} s={14} c="#c6cee0">{L('Saturday · Main stage', 'Sabato · Palco principale')}</P>
        <rect x="20" y="272" width="350" height="372" rx="26" fill="#fff" />
        {[[40, L('DATE', 'DATA'), L('Sat', 'Sab'), 'start'], [195, L('DOORS', 'APERTURA'), '22:00', 'middle'], [350, L('ENTRY', 'INGRESSO'), 'B', 'end']].map(([x, k, v, a]) => <g key={k}><P x={x} y={300} s={11} w={600} c="#8b93a7" a={a} ls=".8px">{k}</P><P x={x} y={321} s={17} w={700} c="#0b1020" a={a}>{v}</P></g>)}
        <path transform="translate(100 340) scale(6.55)" fill="#0b1020" d="M0 0h7v1h-7zM8 0h1v1h-1zM11 0h1v1h-1zM15 0h2v1h-2zM18 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM16 1h2v1h-2zM19 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h3v1h-3zM12 2h1v1h-1zM15 2h2v1h-2zM18 2h3v1h-3zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM11 3h1v1h-1zM16 3h2v1h-2zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM12 4h1v1h-1zM14 4h4v1h-4zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h1v1h-1zM15 5h3v1h-3zM20 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM10 7h2v1h-2zM13 7h1v1h-1zM15 7h2v1h-2zM18 7h2v1h-2zM0 8h1v1h-1zM3 8h6v1h-6zM11 8h1v1h-1zM13 8h1v1h-1zM17 8h2v1h-2zM21 8h1v1h-1zM24 8h1v1h-1zM26 8h3v1h-3zM1 9h2v1h-2zM5 9h1v1h-1zM7 9h3v1h-3zM11 9h3v1h-3zM16 9h4v1h-4zM23 9h2v1h-2zM26 9h2v1h-2zM2 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM12 10h2v1h-2zM15 10h2v1h-2zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM0 11h1v1h-1zM5 11h1v1h-1zM8 11h3v1h-3zM13 11h1v1h-1zM16 11h5v1h-5zM24 11h2v1h-2zM28 11h1v1h-1zM1 12h2v1h-2zM4 12h1v1h-1zM6 12h4v1h-4zM11 12h1v1h-1zM13 12h1v1h-1zM15 12h2v1h-2zM20 12h1v1h-1zM22 12h2v1h-2zM28 12h1v1h-1zM0 13h2v1h-2zM3 13h1v1h-1zM5 13h1v1h-1zM8 13h2v1h-2zM11 13h4v1h-4zM16 13h1v1h-1zM18 13h1v1h-1zM21 13h8v1h-8zM3 14h5v1h-5zM9 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM16 14h5v1h-5zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM28 14h1v1h-1zM1 15h2v1h-2zM5 15h1v1h-1zM8 15h2v1h-2zM12 15h1v1h-1zM15 15h1v1h-1zM20 15h1v1h-1zM22 15h1v1h-1zM26 15h1v1h-1zM28 15h1v1h-1zM0 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM11 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM19 16h2v1h-2zM25 16h1v1h-1zM0 17h1v1h-1zM11 17h4v1h-4zM16 17h1v1h-1zM18 17h3v1h-3zM24 17h1v1h-1zM26 17h2v1h-2zM0 18h3v1h-3zM4 18h5v1h-5zM10 18h3v1h-3zM15 18h1v1h-1zM19 18h1v1h-1zM22 18h4v1h-4zM28 18h1v1h-1zM0 19h4v1h-4zM5 19h1v1h-1zM8 19h1v1h-1zM12 19h1v1h-1zM14 19h1v1h-1zM19 19h3v1h-3zM23 19h1v1h-1zM25 19h2v1h-2zM0 20h2v1h-2zM4 20h4v1h-4zM9 20h2v1h-2zM13 20h5v1h-5zM19 20h9v1h-9zM8 21h1v1h-1zM10 21h2v1h-2zM14 21h1v1h-1zM17 21h2v1h-2zM20 21h1v1h-1zM24 21h2v1h-2zM0 22h7v1h-7zM8 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM10 23h1v1h-1zM14 23h2v1h-2zM17 23h1v1h-1zM19 23h2v1h-2zM24 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h4v1h-4zM13 24h2v1h-2zM17 24h9v1h-9zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h2v1h-2zM17 25h5v1h-5zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM10 26h1v1h-1zM14 26h2v1h-2zM17 26h1v1h-1zM23 26h2v1h-2zM26 26h3v1h-3zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM12 27h1v1h-1zM16 27h4v1h-4zM22 27h5v1h-5zM28 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM10 28h6v1h-6zM17 28h1v1h-1zM19 28h4v1h-4zM24 28h1v1h-1z" />
        <circle cx="20" cy="562" r="11" fill="#0b1124" /><circle cx="370" cy="562" r="11" fill="#0b1124" />
        <path d="M42 562H348" stroke="#cfd6e4" strokeWidth="1.500" strokeDasharray="6 6" />
        {[[40, L('GUESTS', 'PERSONE'), '2', 'start'], [195, L('ROW', 'FILA'), 'F', 'middle'], [350, L('SEAT', 'POSTO'), '12', 'end']].map(([x, k, v, a]) => <g key={k}><P x={x} y={594} s={11} w={600} c="#8b93a7" a={a} ls=".8px">{k}</P><P x={x} y={623} s={24} w={700} c="#0b1020" a={a}>{v}</P></g>)}
        <rect x="20" y="660" width="350" height="54" rx="27" fill="#2f6fed" /><P x={195} y={693} s={16} w={600} a="middle">{L('Save ticket', 'Salva biglietto')}</P>
      </g>
      <rect x="64" y="368" width="54" height="3.5" rx="1.75" fill="#fff" />
    </g>
  </>),
  'web-platforms': (L) => {
    const curve = 'M122 236C142 232 150 210 172 212S204 226 224 214S256 180 278 184S310 204 332 188S366 156 396 160';
    return (<>
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b82f6" stopOpacity=".5" /><stop offset="1" stopColor="#3b82f6" stopOpacity="0" /></linearGradient>
        <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6fed" /><stop offset="1" stopColor="#38a3f5" /></linearGradient>
        <clipPath id="win"><rect width="560" height="380" rx="14" /></clipPath>
      </defs>
      <g clipPath="url(#win)">
        <rect width="560" height="380" fill="#0a0d16" />
        {/* window bar: the three circles and the address */}
        <rect width="560" height="32" fill="#1b1f2c" />
        {['#ff5f57', '#febc2e', '#28c840'].map((f, i) => <circle key={f} cx={18 + i * 18} cy="16" r="5.5" fill={f} />)}
        <rect x="180" y="7" width="200" height="18" rx="6" fill="#0f121c" /><T x={280} y={20} c="t d" a="middle">app.yourvenue.com</T>
        {/* slim icon rail */}
        <path d="M48 32v348" stroke="#fff" strokeOpacity=".07" />
        <rect x="13" y="45" width="22" height="22" rx="7" fill="url(#brand)" />
        {['M-6-6h5v5h-5zM1-6h5v5h-5zM-6 1h5v5h-5zM1 1h5v5h-5z', 'M-6-5h12v11h-12zM-6-1h12M-3-7v4M3-7v4', 'M-4-6h8v12l-4-3-4 3z', 'M0-2a3 3 0 1 0 0-.1M-6 7c0-7 12-7 12 0', 'M-6 6V0M0 6V-6M6 6V-3'].map((d, i) => <g key={i} transform={`translate(24 ${98 + i * 36})`}>{!i && <rect x="-13" y="-13" width="26" height="26" rx="8" fill="#fff" fillOpacity=".1" />}<path className="ic mini" d={d} /></g>)}
        <T x={62} y={58} c="m">{L('Good evening, Julia', 'Buonasera, Giulia')}</T><T x={62} y={74} c="t d">{L('Friday, tonight’s service', 'Venerdì, servizio di stasera')}</T>
        <rect x="438" y="46" width="108" height="28" rx="9" fill="url(#brand)" /><T x={492} y={64} c="t b" a="middle">+ {L('New booking', 'Prenota')}</T>
        {[[L('Revenue', 'Incasso'), L('$4,280', '€4,280'), '+9%', 'M0 14L10 10 20 12 30 5 40 7 50 0'], [L('Bookings', 'Prenotazioni'), '48', '+6', 'M0 12L10 13 20 7 30 9 40 3 50 2'], [L('Guests', 'Ospiti'), '310', '+22', 'M0 14L10 11 20 12 30 8 40 4 50 3']].map(([k, v, d, sp], i) => <g key={k}><rect className="glass2" x={62 + i * 164} y="86" width="156" height="62" rx="11" /><T x={74 + i * 164} y={105} c="t d">{k}</T><T x={74 + i * 164} y={134} c="l">{v}</T><path className="spark" transform={`translate(${156 + i * 164} 116)`} d={sp} /><T x={206 + i * 164} y={105} c="t up" a="end">{d}</T></g>)}
        <rect className="glass2" x="62" y="156" width="346" height="112" rx="11" /><T x={74} y={175} c="t d">{L('Sales this week', 'Vendite della settimana')}</T>
        {[198, 220, 242].map((y) => <path key={y} className="hr faint" d={`M122 ${y}h274`} />)}
        {[L('$3k', '€3k'), L('$2k', '€2k'), L('$1k', '€1k')].map((t, i) => <T key={t} x={74} y={202 + i * 22} c="t d">{t}</T>)}
        <path d={curve + 'V256H122z'} fill="url(#area)" /><path className="line draw once" pathLength="1" d={curve} />
        <circle cx="332" cy="188" r="4.5" fill="#fff" /><rect x="304" y="162" width="56" height="18" rx="6" fill="#fff" /><T x={332} y={175} c="t ink" a="middle">{L('$2,910', '€2,910')}</T>
        <rect className="glass2" x="416" y="156" width="130" height="112" rx="11" /><T x={428} y={175} c="t d">{L('Tables', 'Tavoli')}</T>
        <circle cx="481" cy="222" r="32" fill="none" stroke="#1f2640" strokeWidth="9" /><circle cx="481" cy="222" r="32" fill="none" stroke="url(#brand)" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray="78 100" transform="rotate(-90 481 222)" /><T x={481} y={227} c="m" a="middle">78%</T>
        <rect className="glass2" x="62" y="276" width="484" height="92" rx="11" />
        {[['JR', 'Julia R.', L('Table 12', 'Tavolo 12'), '21:00', L('Confirmed', 'Confermata'), 'good'], ['MB', 'Marco B.', L('Table 4', 'Tavolo 4'), '21:30', L('Waiting', 'In attesa'), 'warn'], ['SL', 'Sara L.', L('Table 7', 'Tavolo 7'), '22:00', L('Confirmed', 'Confermata'), 'good']].map(([ini, n, tb, h, st, c], i) => <g key={n}><circle cx="82" cy={293 + i * 29} r="10" fill="url(#brand)" /><T x={82} y={296 + i * 29} c="xs" a="middle">{ini}</T><T x={100} y={297 + i * 29} c="t">{n}</T><T x={230} y={297 + i * 29} c="t d">{tb}</T><T x={350} y={297 + i * 29} c="t d">{h}</T><rect x="462" y={284 + i * 29} width="72" height="18" rx="9" className={c + ' soft'} /><T x={498} y={296 + i * 29} c={'t ' + c + '-t'} a="middle">{st}</T></g>)}
      </g>
      <rect x=".75" y=".75" width="558.5" height="378.5" rx="13.5" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.5" />
    </>);
  },
  // three different sites, one per screen; the devices barely overlap so each one can be read
  websites: (L) => {
    const Pic = ({f, x, y, w, h, r = 10}) => <image href={`/images/${f}-800.jpg`} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" style={{clipPath: `inset(0 round ${r}px)`}} />;
    return (<>
      {/* desktop: a dining room */}
      <clipPath id="site"><rect width="520" height="370" rx="14" /></clipPath>
      <linearGradient id="shade" x1="0" x2="1"><stop offset="0" stopColor="#0a0d16" stopOpacity=".92" /><stop offset=".5" stopColor="#0a0d16" stopOpacity=".7" /><stop offset="1" stopColor="#0a0d16" stopOpacity=".05" /></linearGradient>
      <g transform="translate(250 4) scale(1.25)">
        <g clipPath="url(#site)">
          <rect width="520" height="370" fill="#0a0d16" /><rect width="520" height="32" fill="#1b1f2c" />
          {['#ff5f57', '#febc2e', '#28c840'].map((f, i) => <circle key={f} cx={18 + i * 18} cy="16" r="5.5" fill={f} />)}
          <rect x="160" y="7" width="200" height="18" rx="6" fill="#0f121c" /><T x={260} y={20} c="t d" a="middle">yourvenue.com</T>
          <T x={22} y={57} c="m">{L('Your place', 'Il tuo locale')}</T>
          {[L('Menu', 'Menu'), L('Events', 'Eventi'), L('Visit', 'Dove siamo')].map((t, i) => <T key={t} x={258 + i * 62} y={56} c="t d">{t}</T>)}
          <rect x="440" y="41" width="58" height="23" rx="11.5" fill="#2f6fed" /><T x={469} y={56} c="t" a="middle">{L('Book', 'Prenota')}</T>
          <Pic f="venue-management-software-3" x="22" y="72" w="476" h="178" r={12} />
          <rect x="22" y="72" width="476" height="178" rx="12" fill="url(#shade)" />
          <text className="sitetitle" x="44" y="150">{L('Websites', 'Siti web')}</text>
          <T x={46} y={178} c="s">{L('Dinner, drinks and private events', 'Cena, drink ed eventi privati')}</T>
          <rect x="44" y="196" width="104" height="32" rx="16" className="w" /><T x={96} y={217} c="s k0" a="middle">{L('Book now', 'Prenota')}</T>
          {[[L('Dinner', 'Cena'), 'restaurant-management-software'], [L('Events', 'Eventi'), 'all-in-one-venue-software'], [L('Private rooms', 'Sale private'), 'all-in-one-venue-software-3']].map(([t, f], i) => <g key={t}><Pic f={f} x={22 + i * 162} y={264} w={152} h={72} /><T x={22 + i * 162} y={356} c="s">{t}</T></g>)}
        </g>
        <rect x=".75" y=".75" width="518.5" height="368.5" rx="13.5" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.5" />
      </g>
      {/* iPad: an events page with tickets */}
      <g transform="translate(2 290) scale(.72)" filter="drop-shadow(14px 14px 20px rgb(0 0 0 / .7))">
        <clipPath id="pad"><rect x="14" y="14" width="396" height="276" rx="12" /></clipPath>
        <rect width="424" height="304" rx="28" fill="#05060a" stroke="#5b6273" strokeWidth="2" />
        <g clipPath="url(#pad)">
          <rect x="14" y="14" width="396" height="276" fill="#0d111d" />
          <Pic f="custom-event-and-fitness-apps" x="14" y="14" w="396" h="132" r={0} />
          <T x={32} y={130} c="xl">{L('Summer nights', 'Notti d’estate')}</T>
          {[[L('Fri 12 · Live set', 'Ven 12 · Live set'), L('$15', '€15')], [L('Sat 13 · Open air', 'Sab 13 · All’aperto'), L('$20', '€20')]].map(([t, price], i) => <g key={t}><rect x="30" y={160 + i * 60} width="364" height="50" rx="10" fill="#161c2c" /><T x={46} y={191 + i * 60} c="m">{t}</T><rect x="290" y={169 + i * 60} width="90" height="32" rx="16" className="w" /><T x={335} y={190 + i * 60} c="s k0" a="middle">{price}</T></g>)}
        </g>
        <circle cx="212" cy="7" r="2.5" fill="#2a3040" />
      </g>
      {/* phone: a product page in an online shop. The photo is cropped to the shirts on the rail */}
      <g transform="translate(875 118)" filter="drop-shadow(-14px 12px 18px rgb(0 0 0 / .7))"><IPhone x={0} y={0}>
        <clipPath id="shot"><path d="M0 196V26a26 26 0 0 1 26-26h126a26 26 0 0 1 26 26v170z" /></clipPath>
        <g clipPath="url(#shot)"><image href="/images/shopify-vs-bigcommerce-vs-magento-3-800.jpg" x="-51" y="-57" width="509" height="339" /></g>
        <T x={14} y={217} c="m">{L('Linen shirt', 'Camicia in lino')}</T><T x={14} y={235} c="t d">{L('$39', '€39')}</T>
        {['S', 'M', 'L', 'XL'].map((t, i) => <g key={t}><rect x={14 + i * 39} y="244" width="33" height="30" rx="9" fill={i === 1 ? '#2f6fed' : '#1a2136'} /><T x={30.5 + i * 39} y={263} c="t" a="middle">{t}</T></g>)}
        <T x={14} y={288} c="t d">{L('In stock, ships tomorrow', 'Disponibile, spedito domani')}</T>
        <rect x="14" y="302" width="150" height="34" rx="17" className="w" /><T x={89} y={324} c="s k0" a="middle">{L('Add to cart', 'Aggiungi al carrello')}</T>
        <Box x={58} y={358} w={62} h={4} r={2} c="w" />
      </IPhone></g>
    </>);
  },
  'operations-tools': (L) => (<>
    <Gear x={230} y={200} r={110} teeth={14} c="slow" />
    <Gear x={385} y={130} r={66} teeth={9} c="rev" />
    <Gear x={368} y={290} r={76} teeth={10} c="rev" />
    {[[L('Orders', 'Ordini'), 60, 70], [L('Shifts', 'Turni'), 420, 200], [L('Guest list', 'Lista ospiti'), 70, 320], [L('Stock', 'Scorte'), 250, 372]].map(([t, x, y], i) => <g key={t} className="float" style={{animationDelay: i * .6 + 's'}}><Box x={x} y={y - 22} w={108} h={34} r={17} c="badge" /><T x={x + 54} y={y} c="s" a="middle">{t}</T></g>)}
  </>),
  // static: apps send a request, the API checks and routes it, systems answer, a webhook comes back
  'integrations-and-apis': (L) => {
    const Node = ({x, y, t, s}) => <g><rect className="glass2" x={x} y={y} width="130" height="56" rx="12" /><T x={x + 16} y={y + 25} c="t">{t}</T><text className="ax" x={x + 16} y={y + 43}>{s}</text></g>;
    const Arrow = ({d, back}) => <path d={d} fill="none" stroke={back ? '#7cc4ff' : '#38a3f5'} strokeWidth="1.5" strokeDasharray={back ? '3 4' : undefined} markerEnd="url(#tip)" />;
    const Tag = ({x, y, children}) => <text className="ax code" x={x} y={y} textAnchor="middle">{children}</text>;
    return (<>
      <defs><marker id="tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#38a3f5" /></marker></defs>
      <Node x={1} y={70} t={L('Website', 'Sito')} s={L('books a table', 'prenota un tavolo')} />
      <Node x={1} y={182} t="App" s={L('sells a ticket', 'vende un biglietto')} />
      <Node x={1} y={294} t={L('Till', 'Cassa')} s={L('closes a bill', 'chiude un conto')} />
      <rect className="glass2" x="240" y="30" width="160" height="360" rx="14" /><T x={256} y={60} c="l">API</T><text className="ax code" x="256" y="80">api.yourvenue.com/v1</text>
      {[[L('Key checked', 'Chiave verificata'), '401'], [L('Rate limit', 'Limite richieste'), '429'], [L('Data validated', 'Dati validati'), '422'], [L('Routed', 'Instradata'), '→']].map(([t, c], i) => <g key={t}><rect x="254" y={104 + i * 68} width="132" height="44" rx="9" fill="#38a3f5" fillOpacity=".12" /><text className="ax step" x="266" y={130 + i * 68}>{t}</text><text className="ax code" x="374" y={130 + i * 68} textAnchor="end">{c}</text></g>)}
      <Node x={509} y={70} t={L('Bookings', 'Prenotazioni')} s="database" />
      <Node x={509} y={182} t={L('Payments', 'Pagamenti')} s={L('card provider', 'circuito carte')} />
      <Node x={509} y={294} t="Email" s={L('confirmation', 'conferma')} />
      <Arrow d="M131 90H238" /><Tag x={185} y={82}>POST /bookings</Tag>
      <Arrow d="M240 108H133" back /><Tag x={185} y={123}>201 Created</Tag>
      <Arrow d="M131 210H238" /><Tag x={185} y={202}>POST /tickets</Tag>
      <Arrow d="M131 322H238" /><Tag x={185} y={314}>POST /orders</Tag>
      <Arrow d="M400 98H507" /><Tag x={454} y={90}>insert</Tag>
      <Arrow d="M400 198H507" /><Tag x={454} y={190}>charge</Tag>
      <Arrow d="M509 222H402" back /><Tag x={454} y={237}>webhook paid</Tag>
      <Arrow d="M400 322H507" /><Tag x={454} y={314}>send</Tag>
      <rect x="160" y="412" width="320" height="56" rx="10" fill="#0b0f1a" stroke="#fff" strokeOpacity=".1" />
      <Arrow d="M320 390V410" />
      <text className="ax code" x="176" y="436">{'{ "id": "bk_1042", "status": "confirmed",'}</text><text className="ax code" x="176" y="454">{'  "table": 12, "guests": 4 }'}</text>
    </>);
  },
  // static: one straight line per automation, trigger then action then what follows
  automations: (L, part) => {
    const flows = [
      [[L('Time hits', "Scatta l'ora"), '17:00'], [L('Database check', 'Controllo database'), L('for reservations', 'delle prenotazioni')], [L('Reminder sent', 'Promemoria inviato'), L("to tonight's guests", 'agli ospiti di stasera')], [L('Replies logged', 'Risposte salvate'), L('list kept current', 'lista aggiornata')], [L('Database and staff', 'Database e staff'), L('updated', 'aggiornati')]],
      [[L('Message received', 'Messaggio ricevuto'), L('"Table for four?"', '"Tavolo per quattro?"')], [L('Availability check', 'Controllo posti'), L('in your database', 'nel tuo database')], [L('Reply sent', 'Risposta inviata'), L('with a booking link', 'con il link per prenotare')], [L('Booking saved', 'Prenotazione salvata'), L('in your diary', 'in agenda')]],
      [[L('New booking', 'Prenotazione'), L('from your website', 'dal tuo sito')], [L('Confirmation sent', 'Conferma inviata'), L('by email', 'via email')], [L('Team notified', 'Team avvisato'), L('before the shift', 'prima del turno')], [L('Database updated', 'Database aggiornato'), L('booking recorded', 'prenotazione registrata')]],
      [[L('Stock runs low', 'Scorte in calo'), L('below your level', 'sotto la tua soglia')], [L('Double check', 'Doppio controllo'), L('in your database', 'nel tuo database')], [L('Alert sent', 'Avviso inviato'), L('to the manager', 'al responsabile')], [L('Order drafted', 'Ordine preparato'), L('ready to approve', 'da approvare')]],
    ];
    // the box icon of the stock row
    const icons = ['', 'M-12-7l12-6 12 6v14l-12 6-12-6zM-12-7l12 6 12-6M0-1v14'];
    return (<g className="still">
      {/* each trigger has its own shape; what follows is plain text */}
      {flows.map(([when, ...steps], r) => { const y = 56 + r * 102; if ((part === 'top') !== (r === 0)) return null; return <g key={when[0]}>
        {r === 0 ? <g>
          {/* seven-segment digital clock */}
          <rect x="8" y={y - 33} width="180" height="66" rx="14" fill="#04060c" stroke="#2a3350" strokeWidth="1.5" />
          <Digits y={y} />
          {[-8, 8].map((dy) => <circle key={dy} cx="98" cy={y + dy} r="2.8" fill="#7cc4ff" />)}
        </g> : r === 1 ? <g>
          {/* an incoming iMessage */}
          <path style={{fill: 'var(--accent)'}} d={`M32 ${y - 20}h140a22 22 0 0 1 0 44h-140c-5 0-9-1-13-3c-3 3-7 5-12 5c4-3 6-7 6-11c-2-3-3-7-3-11v-2a22 22 0 0 1 22-22z`} />
          <T x={102} y={y + 7} c="m" a="middle">{L('A table for four at 8?', 'Tavolo per quattro?')}</T>
        </g> : r === 2 ? <g>
          {/* a ticket: torn-off notches and a perforated stub */}
          <path fill="#fff" d={`M18 ${y - 33}H134a8 8 0 0 0 16 0H178a10 10 0 0 1 10 10v46a10 10 0 0 1-10 10H150a8 8 0 0 0-16 0H18a10 10 0 0 1-10-10v-46a10 10 0 0 1 10-10z`} />
          <path d={`M142 ${y - 20}v40`} stroke="#c3cbdc" strokeWidth="1.5" strokeDasharray="4 4" />
          <T x={22} y={y - 3} c="m ink">{when[0]}</T><T x={22} y={y + 18} c="s ink2">{when[1]}</T>
          {[0, 3, 5, 9, 12, 15, 19, 22].map((dx, i) => <rect key={dx} x={154 + dx} y={y - 14} width={i % 3 ? 1.5 : 2.5} height="28" fill="#0b1020" />)}
        </g> : <g>
          <circle className="a" cx="40" cy={y} r="32" /><path className="ic" transform={`translate(40 ${y})`} d={icons[1]} />
          <T x={84} y={y - 3} c="m">{when[0]}</T><T x={84} y={y + 18} c="s d">{when[1]}</T>
        </g>}
        {steps.map(([t, d], j) => { const mid = 328 + j * 216, from = j ? mid - 128 : 212, to = from + 32; return <g key={t}>
          <Wire d={`M${from} ${y}H${to - 4}`} /><path className="ic" d={`M${to - 11} ${y - 6}l8 6-8 6`} />
          <T x={mid} y={y - 3} c="m" a="middle">{t}</T><T x={mid} y={y + 18} c="s d" a="middle">{d}</T>
        </g>; })}
      </g>; })}
    </g>);
  },
  'secure-infrastructure': () => (<>
    <circle className="shield" cx="280" cy="210" r="128" />
    {[108, 138, 168, 198].map((y) => <g key={y} transform="translate(130 24)"><rect className="p" x="96" y={y} width="108" height="24" rx="6" /><circle className="led" cx="112" cy={y + 12} r="3.5" /><circle className="led" cx="124" cy={y + 12} r="3.5" /><path className="hr" d={`M150 ${y + 12}h40`} /></g>)}
    <rect className="membrane" x="219" y="124" width="122" height="172" rx="16" />
    <g transform="translate(130 24)"><circle className="a" cx="150" cy="248" r="18" /><path className="ic" d="M142 247h16v11h-16zM145 247v-4a5 5 0 0 1 10 0v4" /></g>
    {/* intruders held outside the ring */}
    {[-168, -125, -40, -5, 38, 140].map((deg) => (
      <g key={deg} transform={`translate(280 210) rotate(${deg}) translate(166 0) rotate(${-deg})`}><circle className="bad" r="11" /><path className="ic" d="M-3-3l6 6M3-3l-6 6" /></g>
    ))}
  </>),
  // static: one support request from the message to the fix, in a single window
  'support-and-maintenance': (L) => {
    const Bubble = ({y, w, mine, text}) => { const x = mine ? 524 - w : 36; return <g>
      <rect x={x} y={y} width={w} height="42" rx="21" style={{fill: mine ? 'var(--accent)' : '#2b3147'}} />
      <path style={{fill: mine ? 'var(--accent)' : '#2b3147'}} d={mine ? `M${x + w - 18} ${y + 36}c4 6 10 8 18 8c-5-4-7-9-6-16z` : `M${x + 18} ${y + 36}c-4 6-10 8-18 8c5-4 7-9 6-16z`} />
      <T x={x + w / 2} y={y + 26} c="m" a="middle">{text}</T>
    </g>; };
    return (<g className="still">
      <rect width="560" height="420" rx="14" fill="#0a0d16" />
      <path d="M0 32V14A14 14 0 0 1 14 0H546a14 14 0 0 1 14 14V32z" fill="#1b1f2c" />
      {['#ff5f57', '#febc2e', '#28c840'].map((f, i) => <circle key={f} cx={18 + i * 18} cy="16" r="5.5" fill={f} />)}
      <rect x="180" y="7" width="200" height="18" rx="6" fill="#0f121c" /><T x={280} y={20} c="t d" a="middle">{L('support.yourbusiness.com', 'assistenza.tuaazienda.it')}</T>
      <rect x=".75" y=".75" width="558.5" height="418.5" rx="13.5" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.5" />
        <Bubble y={52} w={250} text={L('The app is slow today', 'Oggi l’app è lenta')} />
        <Bubble y={108} w={232} mine text={L('On it. Checking now.', 'Ci siamo. Controlliamo.')} />
        <rect x="234" y="166" width="290" height="108" rx="16" fill="#04060c" stroke="#2a3350" strokeWidth="1.5" />
        <T x={252} y={192} c="s d">{L('The fix', 'La correzione')}</T>
        <T x={252} y={224} c="mono r">-  return list[item]</T>
        <T x={252} y={250} c="mono g">+  return list.find(item)</T>
        <Bubble y={290} w={276} mine text={L('Fixed and released. Try again.', 'Risolto e pubblicato. Riprova.')} />
        <Bubble y={350} w={232} text={L('All good now, thanks!', 'Ora va bene, grazie!')} />
    </g>);
  },
  // mirrored around x=280: three racks, three identical discs, three files
  // static: each service with its check, and response time underneath
  'hosting-and-monitoring': (L) => (<>
    <rect className="glass2" x="60" y="30" width="440" height="360" rx="14" />
    <T x={80} y={62} c="t d">{L('Status', 'Stato')}</T>
    {[L('Website', 'Sito'), 'API', 'Database', 'Backup'].map((t, i) => <g key={t}><circle cx="86" cy={96 + i * 36} r="5" fill="#28c840" /><T x={104} y={100 + i * 36} c="t">{t}</T><text className="ax" x="480" y={100 + i * 36} textAnchor="end">{L('responding', 'risponde')}</text><path className="gl" d={`M80 ${114 + i * 36}h400`} /></g>)}
    <T x={80} y={266} c="t d">{L('Response time', 'Tempo di risposta')}</T>
    <Area v={[30, 34, 28, 40, 36, 32, 70, 38, 30, 34, 28, 32]} x={80} y={280} w={400} h={90} />
  </>),
  // static: where the data is today, the four steps of the move, where it ends up
  migrations: (L, part) => {
    const from = [[L('Spreadsheets', 'Fogli di calcolo'), L('bookings, stock', 'prenotazioni, scorte')], [L('Old software', 'Vecchio software'), L('customers, sales', 'clienti, vendite')], [L('Paper and notes', 'Carta e appunti'), L('guest lists', 'liste ospiti')]];
    const steps = [[L('Map', 'Mappa'), L('what moves where', 'cosa va dove')], [L('Clean', 'Pulizia'), L('duplicates and gaps', 'doppioni e buchi')], [L('Trial run', 'Prova'), L('on a copy first', 'prima su una copia')], [L('Switch', 'Passaggio'), L('with a way back', 'si può tornare indietro')]];
    // wide: inputs left, the move as a row along the bottom, new system right; the page title fills the top middle
    if (part === 'wide') return (<g className="still">
      {from.map(([t, d], i) => { const y = 90 + i * 100; return <g key={t}><Wire d={`M180 ${y + 32}C202 ${y + 32} 200 310 221 310`} /><Box x={1} y={y} w={179} h={64} r={12} /><T x={17} y={y + 28} c="m">{t}</T><T x={17} y={y + 48} c="s d">{d}</T></g>; })}
      <Box x={221} y={246} w={661} h={128} r={18} c="p2" /><T x={241} y={278} c="m">{L('The move', 'Lo spostamento')}</T>
      {steps.map(([t, d], i) => { const x = 233 + i * 161; return <g key={t}><Box x={x} y={296} w={154} h={62} r={10} /><circle className="a" cx={x + 22} cy="327" r="11" /><T x={x + 22} y={331} c="s" a="middle">{i + 1}</T><T x={x + 41} y={323} c="s">{t}</T><T x={x + 41} y={343} c="ax">{d}</T></g>; })}
      <Wire d="M882 310H934" /><path className="ic" d="M924 302l12 8-12 8" />
      <path className="p" d="M946 262v96a72 18 0 0 0 144 0v-96" /><path className="hr" d="M946 294a72 18 0 0 0 144 0M946 326a72 18 0 0 0 144 0" /><ellipse className="a" cx="1018" cy="262" rx="72" ry="18" />
      <T x={1018} y={404} c="m" a="middle">{L('New system', 'Nuovo sistema')}</T><T x={1018} y={426} c="s d" a="middle">{L('one record each', 'una scheda a testa')}</T><T x={1018} y={444} c="s d" a="middle">{L('counts checked', 'conteggi controllati')}</T>
    </g>);
    return (<g className="still">
      {from.map(([t, d], i) => { const y = 66 + i * 112; return <g key={t}><Wire d={`M168 ${y + 32}C200 ${y + 32} 200 210 232 210`} /><Box x={8} y={y} w={160} h={64} r={12} /><T x={24} y={y + 28} c="m">{t}</T><T x={24} y={y + 48} c="s d">{d}</T></g>; })}
      <Box x={232} y={40} w={188} h={340} r={18} c="p2" /><T x={252} y={72} c="m">{L('The move', 'Lo spostamento')}</T>
      {steps.map(([t, d], i) => { const y = 92 + i * 70; return <g key={t}><Box x={246} y={y} w={160} h={58} r={10} /><circle className="a" cx="268" cy={y + 29} r="11" /><T x={268} y={y + 33} c="s" a="middle">{i + 1}</T><T x={288} y={y + 25} c="s">{t}</T><T x={288} y={y + 43} c="ax">{d}</T></g>; })}
      <Wire d="M420 210H476" /><path className="ic" d="M466 202l12 8-12 8" />
      <path className="p" d="M482 160v96a72 18 0 0 0 144 0v-96" /><path className="hr" d="M482 192a72 18 0 0 0 144 0M482 224a72 18 0 0 0 144 0" /><ellipse className="a" cx="554" cy="160" rx="72" ry="18" />
      <T x={554} y={306} c="m" a="middle">{L('New system', 'Nuovo sistema')}</T><T x={554} y={328} c="s d" a="middle">{L('one record each', 'una scheda a testa')}</T><T x={554} y={346} c="s d" a="middle">{L('counts checked', 'conteggi controllati')}</T>
    </g>);
  },
  databases: () => (<g className="still">
    {/* four more servers reaching left, above and below the title; the drawing overflows its box, so wide screens only */}
    <g className="far">{[84, 330].map((y) => <g key={y}><Wire d={`M-310 ${y}H-200M-80 ${y}H30`} />{[-430, -200].map((x) => <Server key={x} x={x} y={y - 34} n={2} />)}</g>)}</g>
    {['M150 84H180V124H210', 'M150 207H210', 'M150 330H180V296H210', 'M350 124H380V84H410', 'M350 207H410', 'M350 296H380V330H410'].map((d) => <Wire key={d} d={d} />)}
    {[84, 207, 330].map((y) => <Server key={y} x={30} y={y - 34} n={2} />)}
    {[105, 191, 277].map((y) => <g key={y}><path className="p" d={`M210 ${y}v38a70 20 0 0 0 140 0v-38`} /><ellipse className="a" cx="280" cy={y} rx="70" ry="20" /></g>)}
    {[84, 207, 330].map((y) => <Doc key={y} x={418} y={y - 37} />)}
  </g>),
  // the page title is laid over the hub, so the diagram is the whole hero
  'data-sharing': (L) => {
    const ends = [[L('Venue A', 'Locale A'), 120, 70], [L('Venue B', 'Locale B'), 120, 430], [L('Team', 'Team'), 60, 250], [L('Partners', 'Partner'), 980, 70], [L('Suppliers', 'Fornitori'), 1040, 250], [L('Reports', 'Report'), 980, 430]];
    return (<>
      {ends.map(([t, x, y]) => {
        const px = x < 550 ? 340 : 760, py = y < 200 ? 200 : y > 300 ? 320 : 260, mx = (x + px) / 2;
        return <g key={t}><path className="ring" d={`M${x} ${y}C${mx} ${y} ${mx} ${py} ${px} ${py}`} fill="none" /><circle cx={px} cy={py} r="4" fill="#4a86f7" /></g>;
      })}
      {ends.map(([t, x, y]) => <g key={t}><circle className="ring" cx={x} cy={y} r="34" /><circle className="p" cx={x} cy={y} r="30" /><path className="ic" transform={`translate(${x} ${y - 4})`} d="M0 2v14M-6 16h12M-9 2a9 9 0 0 1 3-7M9 2a9 9 0 0 0-3-7M0 0a1 1 0 1 0 .1 0" /><T x={x} y={y + 52} c="m" a="middle">{t}</T></g>)}
      {/* the centre is one shared record: who can see it is chosen below the title */}
      <linearGradient id="hub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#17223f" /><stop offset="1" stopColor="#0b1020" /></linearGradient>
      <rect x="340" y="84" width="420" height="352" rx="22" fill="url(#hub)" stroke="#fff" strokeOpacity=".14" style={{filter: 'drop-shadow(0 18px 40px rgb(47 111 237 / .35))'}} />
      <rect x="526" y="108" width="48" height="48" rx="13" fill="#2f6fed" />
      <path d="M541 132l18-10M541 132l18 10" stroke="#fff" strokeWidth="2.5" fill="none" />
      {[[541, 132], [559, 122], [559, 142]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="5" fill="#fff" />)}
      <path d="M364 366h372" stroke="#fff" strokeOpacity=".1" />
      {[L('View only', 'Solo lettura'), L('Can edit', 'Modifica'), L('Revocable', 'Revocabile')].map((t, i) => <g key={t}><rect x={364 + i * 126} y="384" width="120" height="30" rx="15" fill="#fff" fillOpacity=".07" /><T x={424 + i * 126} y={404} c="t" a="middle">{t}</T></g>)}
    </>);
  },
};

// official badges; the Play files carry their own padding, trimmed here
// design systems: the controls restyle the page's own title
const DS = {color: '#ffffff', size: 83, weight: 400, spacing: -2, slant: 0, tilt: 0, shadow: 0, font: 0, letters: 0, fill: 0, underline: false, marker: false};
const FONTS = [['Urbanist', 'var(--font-display)'], ['Instrument', '"Instrument Sans", sans-serif'], ['Serif', 'Georgia, serif'], ['Mono', 'ui-monospace, Menlo, monospace']];
const SWATCHES = ['#ffffff', '#7cc4ff', '#2f6fed', '#34d27b', '#ffb454', '#ff6b81', '#b794ff'];
export function DesignLab({it, title, lead}) {
  const [v, setV] = useState(DS);
  const L = (en, itx) => (it ? itx : en);
  const set = (k, x) => setV((o) => ({...o, [k]: x}));
  const range = (k, label, min, max, unit = '') => <label className="ds-range"><span>{label}<output>{v[k]}{unit}</output></span><input type="range" min={min} max={max} value={v[k]} onChange={(e) => set(k, +e.target.value)} /></label>;
  const pick = (k, label, names) => <div className="ds-pick" role="group" aria-label={label}><span>{label}</span><div>{names.map((n, i) => <button type="button" key={n} aria-pressed={v[k] === i} onClick={() => set(k, i)}>{n}</button>)}</div></div>;
  const flip = (k, label) => <button type="button" role="switch" aria-checked={v[k]} className="ds-switch" onClick={() => set(k, !v[k])}>{label}<i /></button>;
  const paint = v.fill === 1 ? {color: 'transparent', WebkitTextStroke: '1.5px ' + v.color}
    : v.fill === 2 ? {color: 'transparent', backgroundImage: `linear-gradient(100deg, ${v.color}, #2f6fed 55%, #b794ff)`, backgroundClip: 'text', WebkitBackgroundClip: 'text'}
    : {color: v.color};
  // dark words on a light colour, white on a dark one
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(v.color.slice(i, i + 2), 16));
  const ink = (r * 299 + g * 587 + b * 114) / 1000 > 140 ? '#0e1428' : '#fff';
  return (
    <div className="dslab">
      <div className="ds-parts" aria-hidden="true" style={{'--c': v.color, '--ink': ink, fontFamily: FONTS[v.font][1]}}>
        <span className="ds-btn">{L('Button', 'Pulsante')}</span>
        <span className="ds-toggle" />
        <span className="ds-field">{L('Your name', 'Il tuo nome')}</span>
        <span className="ds-tag">{L('New', 'Novità')}</span>
        <span className="ds-dots">{[100, 60, 25].map((n) => <i key={n} style={{opacity: n / 100}} />)}</span>
      </div>
      <div className="ds-stage">
        <h1 className="ds-title" style={{'--fs': v.size, fontFamily: FONTS[v.font][1], fontWeight: v.weight, letterSpacing: v.spacing / 100 + 'em', textTransform: ['none', 'uppercase', 'lowercase'][v.letters],
          transform: `rotate(${v.tilt}deg) skewX(${-v.slant}deg)`, filter: v.shadow ? `drop-shadow(0 ${v.shadow / 2}px ${v.shadow}px rgb(47 111 237 / .85))` : 'none'}}>
          <span className={v.marker ? 'on' : ''}><span style={{...paint, textDecorationLine: v.underline ? 'underline' : 'none', textDecorationColor: v.color}}>{title}</span></span>
        </h1>
      </div>
      <p className="ds-lead">{lead}</p>
      <div className="ds-panel">
        <section>
          <div className="ds-pick" role="group" aria-label={L('Colour', 'Colore')}><span>{L('Colour', 'Colore')}</span><div className="ds-swatches">
            {SWATCHES.map((c) => <button type="button" key={c} aria-label={c} aria-pressed={v.color === c} style={{background: c}} onClick={() => set('color', c)} />)}
            <label className="ds-wheel"><input type="color" aria-label={L('Any colour', 'Altro colore')} value={v.color} onChange={(e) => set('color', e.target.value)} /></label>
          </div></div>
          {pick('font', L('Typeface', 'Carattere'), FONTS.map((f) => f[0]))}
        </section>
        <section>
          {range('tilt', L('Rotate', 'Rotazione'), -8, 8, '°')}
          {range('size', L('Size', 'Dimensione'), 40, 150, 'px')}
          {range('weight', L('Weight', 'Peso'), 300, 700)}
          {range('shadow', L('Shadow', 'Ombra'), 0, 40, 'px')}
        </section>
        <section>
          {range('spacing', L('Spacing', 'Spaziatura'), -6, 20)}
          {pick('letters', L('Case', 'Maiuscole'), ['Aa', 'AA', 'aa'])}
          {pick('fill', L('Fill', 'Riempimento'), [L('Solid', 'Pieno'), L('Outline', 'Contorno'), L('Gradient', 'Sfumato')])}
        </section>
        <section>
          {range('slant', L('Slant', 'Inclinazione'), -20, 20, '°')}
          <div className="ds-flips">
            {flip('underline', L('Underline', 'Sottolineato'))}
            {flip('marker', L('Highlight', 'Evidenziato'))}
          </div>
          <button type="button" className="ds-reset" onClick={() => setV(DS)}>{L('Reset', 'Ripristina')}</button>
        </section>
      </div>
    </div>
  );
}

export const StoreBadges = ({it}) => (
  <div className="badges r">
    <img className={'b-play ' + (it ? 'it' : 'en')} src={`/badges/play-${it ? 'it' : 'en'}.png`} alt={it ? 'Disponibile su Google Play' : 'Get it on Google Play'} />
    <img className="b-apple" src={`/badges/appstore-${it ? 'it' : 'en'}.svg`} alt={it ? 'Scarica su App Store' : 'Download on the App Store'} />
  </div>
);

// custom software: the page's own heading and lead live inside the first terminal; nothing here types or blinks
const Term = ({className, children}) => (
  <div className={'term bigterm ' + className}>
    <div className="term-bar" aria-hidden="true"><i /><i /><i /></div>
    {children}
  </div>
);
const Cmd = ({children}) => <span className="cmd"><em className="t-ok">$</em> {children}</span>;
const Ok = ({children}) => <span><em className="t-ok">✓</em> {children}</span>;

export const CodeHero = ({title, lead, logo}) => (
  <div className="codehero">
    <Term className="t1">
      <pre aria-hidden="true"><Cmd>cat about.md</Cmd></pre>
      <h1>{title}</h1>
      <p>{lead}</p>
      <pre aria-hidden="true">
        <Cmd>cat your-rules.ts</Cmd>
        <span><em className="t-opt">export const</em> venue = {'{'}</span>
        <span>{'  rooms: 2,'}</span>
        <span>{'  priceLists: 3,'}</span>
        <span>{'  sunday: '}<em className="t-str">"special"</em>,</span>
        <span>{'  doorClosesAt: '}<em className="t-str">"03:00"</em>,</span>
        <span>{'}'}</span>
        <Cmd>elx check</Cmd>
        <Ok>3 price lists loaded</Ok>
        <Ok>Sunday rule loaded</Ok>
      </pre>
    </Term>
    <Term className="t2">
      <pre aria-hidden="true">
        <span className="art">{logo}</span>
        <Cmd>elx build</Cmd>
        <Ok>bookings ready</Ok>
        <Ok>payments ready</Ok>
        <Ok>guest list ready</Ok>
        <Ok>reports ready</Ok>
        <Cmd>elx deploy</Cmd>
        <span><em className="t-ok">✓</em> <em className="t-key">deployed:</em> built around your rules</span>
        <span><em className="t-ok">$</em> <b /></span>
      </pre>
    </Term>
  </div>
);

// analytics and reporting: a wall of static charts in one blue family
const BLUES = ['#2f6fed', '#38a3f5', '#7cc4ff', '#1d4ed8', '#9cc2ff'];
const pts = (v, x, y, w, h) => v.map((n, i) => (x + (i * w) / (v.length - 1)).toFixed(1) + ' ' + (y + h - (n / 100) * h).toFixed(1)).join(' L');
// smooth line: flat control points at each value, so the curve never overshoots the data
const curve = (v, x, y, w, h) => v.map((n, i) => {
  const px = x + (i * w) / (v.length - 1), py = y + h - (n / 100) * h, mx = px - w / (v.length - 1) / 2;
  return i ? `C${mx} ${y + h - (v[i - 1] / 100) * h} ${mx} ${py} ${px} ${py}` : `M${px} ${py}`;
}).join('');
// every card keeps 16 units of padding: title baseline at y+26, content inside x+16 … x+w-16 and above y+h-16
const Card = ({x, y, w, h, t, children}) => <g><rect className="glass2" x={x} y={y} width={w} height={h} rx="12" /><T x={x + 16} y={y + 26} c="t d">{t}</T>{children}</g>;
const Columns = ({v, x, y, w, h}) => v.map((n, i) => <rect key={i} x={x + (i * w) / v.length} y={y + h - (n / 100) * h} width={(w / v.length) * .62} height={(n / 100) * h} rx="3" fill={BLUES[i % 2]} />);
const Area = ({v, x, y, w, h, c = '#38a3f5'}) => <g><path d={`${curve(v, x, y, w, h)} V${y + h} H${x}Z`} fill={c} fillOpacity=".18" /><path d={curve(v, x, y, w, h)} fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round" /></g>;
const Donut = ({cx, cy, r, parts}) => {
  let at = 0;
  return parts.map((n, i) => { const o = -at; at += n; return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={BLUES[i]} strokeWidth="14" pathLength="100" strokeDasharray={`${n - 1} ${101 - n}`} strokeDashoffset={o} transform={`rotate(-90 ${cx} ${cy})`} />; });
};
// Shopify-style axes: flat gridlines, values on the left, labels underneath; band = labels sit under columns
const Axes = ({x, y, w, h, yl, xl, band}) => <g>
  {yl.map((t, i) => { const gy = y + h - (i * h) / (yl.length - 1); return <g key={t}><path className="gl" d={`M${x} ${gy}h${w}`} /><text className="ax" x={x - 8} y={gy + 3.5} textAnchor="end">{t}</text></g>; })}
  {xl.map((t, i) => <text key={i} className="ax" x={band ? x + ((i + .5) * w) / xl.length : x + (i * w) / (xl.length - 1)} y={y + h + 15} textAnchor={band ? 'middle' : i ? (i === xl.length - 1 ? 'end' : 'middle') : 'start'}>{t}</text>)}
</g>;
export const ChartWall = ({it, label}) => {
  const L = (en, ita) => (it ? ita : en);
  return (
    <svg className="art chartwall" viewBox="0 0 1100 660" role="img" aria-label={label}>
      {[[L('Revenue', 'Incasso'), L('$48,210', '€48,210'), '+12%'], [L('Bookings', 'Prenotazioni'), '1,284', '+8%'], [L('Guests', 'Ospiti'), '3,912', '+15%'], [L('Average spend', 'Spesa media'), L('$37', '€37'), '+3%']].map(([t, v, d], i) => (
        <Card key={t} x={i * 278} y={0} w={266} h={96} t={t}><T x={i * 278 + 16} y={62} c="xl">{v}</T><T x={i * 278 + 16} y={80} c="t up">{d}</T><Area v={[20, 35, 28, 52, 46, 70, 64, 88].map((n, k) => (n + i * 7 * (k % 3)) % 100)} x={i * 278 + 140} y={40} w={110} h={40} /></Card>
      ))}
      <Card x={0} y={108} w={544} h={210} t={L('Sales over time', 'Vendite nel tempo')}>
        <T x={16} y={160} c="l">{L('$48,210', '€48,210')}</T><T x={106} y={159} c="t up">↗ 12%</T>
        <Axes x={44} y={174} w={484} h={113} yl={[L('$0', '€0'), L('$1K', '€1K'), L('$2K', '€2K'), L('$3K', '€3K')]} xl={['1', '5', '10', '15', '20', '25', '30'].map((d) => `${d} ${L('Nov', 'nov')}`)} />
        <path d={curve([22, 30, 34, 36, 45, 48, 52, 55, 60, 62, 68, 70], 44, 174, 484, 113)} fill="none" stroke="#9cc2ff" strokeOpacity=".65" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
        <path d={curve([30, 42, 38, 55, 49, 66, 60, 78, 72, 90, 84, 96], 44, 174, 484, 113)} fill="none" stroke="#38a3f5" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {[[L('This month', 'Questo mese'), '#38a3f5', 334], [L('Last month', 'Mese scorso'), '#9cc2ff', 446]].map(([t, c, x]) => <g key={t}><rect x={x} y={155} width="12" height="3" rx="1.5" fill={c} /><text className="ax" x={x + 18} y={160}>{t}</text></g>)}
      </Card>
      <Card x={556} y={108} w={266} h={210} t={L('Sales by channel', 'Vendite per canale')}><Donut cx={689} cy={222} r={62} parts={[42, 27, 18, 13]} /><T x={689} y={229} c="l" a="middle">42%</T></Card>
      <Card x={834} y={108} w={266} h={210} t={L('Visits per day', 'Presenze per giorno')}>
        <Axes x={876} y={146} w={208} h={141} yl={['0', '250', '500', '750', '1K']} xl={L('Mon Tue Wed Thu Fri Sat Sun', 'Lun Mar Mer Gio Ven Sab Dom').split(' ')} band />
        {[38, 46, 41, 62, 88, 97, 70].map((n, i) => <path key={i} fill="#38a3f5" d={`M${876 + (i * 208) / 7 + 5} 287v${3 - n * 1.4}q0-3 3-3h13q3 0 3 3v${n * 1.4 - 3}z`} />)}
      </Card>
      <Card x={0} y={330} w={266} h={160} t={L('Busiest hours', 'Ore di punta')}>
        {Array.from({length: 40}, (_, i) => <rect key={i} x={16 + (i % 8) * 29.75} y={364 + Math.floor(i / 8) * 22.8} width="25.75" height="18.8" rx="3" fill="#38a3f5" fillOpacity={(.12 + ((i % 8) * (Math.floor(i / 8) + 2) % 11) / 13).toFixed(2)} />)}
      </Card>
      <Card x={278} y={330} w={266} h={160} t={L('Top sellers', 'Più venduti')}>
        {[['Spritz', 92], ['Gin tonic', 74], [L('Tables', 'Tavoli'), 61], [L('Tickets', 'Biglietti'), 45], [L('Food', 'Cucina'), 30]].map(([n, v], i) => <g key={n}><T x={294} y={374 + i * 24} c="t">{n}</T><rect x={364} y={365 + i * 24} width={v * 1.783} height="10" rx="5" fill={BLUES[i % 3]} /></g>)}
      </Card>
      {/* the title takes the space of two cards in the bottom row */}
      <text className="walltitle" x="572" y="572">{label.slice(0, label.lastIndexOf(' '))}<tspan x="572" dy="76">{label.slice(label.lastIndexOf(' ') + 1)}</tspan></text>
      <Card x={834} y={330} w={266} h={160} t={L('Spend against group size', 'Spesa per gruppo')}>
        <Axes x={880} y={368} w={204} h={91} yl={[L('$0', '€0'), L('$100', '€100'), L('$200', '€200'), L('$300', '€300')]} xl={['2', '4', '6', '8', '10']} />
        {Array.from({length: 28}, (_, i) => <circle key={i} cx={886 + i * 7} cy={450 - i * 2.1 - ((i * 37) % 22)} r="3" fill="#38a3f5" fillOpacity=".85" />)}
      </Card>
      <Card x={556} y={330} w={266} h={160} t={L('Capacity tonight', 'Capienza stasera')}>
        <path d="M617 466a72 72 0 0 1 144 0" fill="none" stroke="#1f2640" strokeWidth="16" strokeLinecap="round" /><path d="M617 466a72 72 0 0 1 144 0" fill="none" stroke="#38a3f5" strokeWidth="16" strokeLinecap="round" pathLength="100" strokeDasharray="78 100" /><T x={689} y={464} c="xl" a="middle">78%</T>
      </Card>
      <Card x={0} y={502} w={266} h={158} t={L('Orders by source', 'Ordini per origine')}>
        <Axes x={40} y={540} w={210} h={89} yl={['0', '50', '100']} xl={(it ? 'G F M A M G L A S O N D' : 'J F M A M J J A S O N D').split(' ')} band />
        {Array.from({length: 12}, (_, i) => [34 + (i * 13) % 26, 18 + (i * 7) % 20, 10 + (i * 5) % 14].reduce((acc, n, k) => { acc.at += n; acc.els.push(<rect key={i + '-' + k} x={44 + (i * 210) / 12} y={629 - acc.at * .89} width="9.5" height={n * .89 - .8} fill={BLUES[k]} />); return acc; }, {at: 0, els: []}).els)}
      </Card>
      <Card x={278} y={502} w={266} h={158} t={L('From visit to booking', 'Dalla visita alla prenotazione')}>
        {[230, 172, 118, 74].map((w, i) => <rect key={w} x={411 - w / 2} y={536 + i * 28} width={w} height="24" rx="5" fill={BLUES[[3, 0, 1, 2][i]]} />)}
      </Card>
    </svg>
  );
};

export default function SolutionArt({slug, it, label, part}) {
  return <svg className={'art art-' + slug} viewBox={slug === 'mobile-apps' ? '0 0 1000 480' : slug === 'web-platforms' ? '0 0 560 380' : slug === 'websites' ? '0 0 1064 514' : slug === 'data-sharing' ? '0 0 1100 520' : slug === 'migrations' ? (part === 'wide' ? '0 0 1092 450' : '0 0 640 420') : slug === 'automations' ? (part === 'top' ? '0 20 1072 72' : '0 122 856 276') : slug === 'integrations-and-apis' ? '0 0 640 480' : slug === 'support-and-maintenance' ? '0 0 560 420' : '0 0 560 420'} role="img" aria-label={label}>{ART[slug]((en, ita) => (it ? ita : en), part)}</svg>;
}
