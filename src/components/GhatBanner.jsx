// Original line-and-shape artwork for the Ujjain page: an evening riverfront with steps, spires and lamps.
const Spire = ({ x, h, w }) => (
  <g transform={`translate(${x} 250)`}>
    <path d={`M${-w / 2} 0V${-h * 0.35}Q${-w * 0.42} ${-h * 0.8} 0 ${-h}Q${w * 0.42} ${-h * 0.8} ${w / 2} ${-h * 0.35}V0Z`} fill="#13296F" />
    <path d={`M${-w * 0.2} 0V${-h * 0.35}Q${-w * 0.16} ${-h * 0.76} 0 ${-h}M${w * 0.2} 0V${-h * 0.35}Q${w * 0.16} ${-h * 0.76} 0 ${-h}`} fill="none" stroke="#E0B43C" strokeOpacity=".35" />
    <path d={`M0 ${-h}v-26M0 ${-h - 26}l18 6-18 7`} stroke="#E0B43C" strokeWidth="2" fill="#E0B43C" />
    <path d={`M-8 0v-20a8 8 0 0 1 16 0V0Z`} fill="#F6CF6A" />
  </g>
)
const LAMPS = [70, 190, 330, 455, 610, 760, 905, 1040, 1170, 1310, 1400]

export default function GhatBanner({ title, sub }) {
  return (
    <section className="ghat" aria-label={title}>
      <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1F5C" /><stop offset=".6" stopColor="#3B4FA0" /><stop offset="1" stopColor="#E9A95B" /></linearGradient>
          <linearGradient id="gh-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3F8F" /><stop offset="1" stopColor="#081536" /></linearGradient>
        </defs>
        <rect width="1440" height="260" fill="url(#gh-sky)" />
        <circle cx="1010" cy="196" r="58" fill="#F6CF6A" fillOpacity=".85" />
        <Spire x={780} h={120} w={66} /><Spire x={880} h={165} w={88} /><Spire x={1120} h={140} w={76} /><Spire x={1215} h={95} w={56} /><Spire x={1345} h={125} w={70} />
        {[0, 1, 2, 3].map((i) => <rect key={i} y={250 + i * 12} width="1440" height="12" fill={['#22398A', '#1C3180', '#172A72', '#122363'][i]} />)}
        <rect y="298" width="1440" height="102" fill="url(#gh-water)" />
        {LAMPS.map((x, i) => (
          <g key={x} transform={`translate(${x} ${318 + (i % 3) * 22})`}>
            <path d="M-9 0h18q-2 7-9 7t-9-7Z" fill="#B8742C" /><path d="M0-12q5 7 0 12-5-5 0-12Z" fill="#F6CF6A" />
            <path d="M0 12v18" stroke="#F6CF6A" strokeOpacity=".3" strokeWidth="3" strokeDasharray="3 4" />
          </g>
        ))}
      </svg>
      <div className="wrap ghat-copy"><p>{title}</p><span>{sub}</span></div>
    </section>
  )
}
