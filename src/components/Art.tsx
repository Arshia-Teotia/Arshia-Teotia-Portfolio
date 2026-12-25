/* Original drawings used wherever there is no photo yet. */
export function ProjectArt({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {kind === 'records' && <g><rect width="400" height="240" fill="#2a3470" />
        {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x="50" y={48 + r * 32} width="300" height="1" fill="#8f9ac9" />
          <rect x="56" y={58 + r * 32} width="52" height="12" fill="#c9d0ea" /><rect x="128" y={58 + r * 32} width={[150, 96, 190, 124, 170][r]} height="12" fill={r === 2 ? '#ff8db5' : '#6d79b8'} /></g>)}</g>}
      {kind === 'rfid' && <g><rect width="400" height="240" fill="#b9325f" />
        {[34, 58, 82, 106].map((r) => <circle key={r} cx="130" cy="120" r={r} fill="none" stroke="#ffd9e6" opacity={1 - r / 140} strokeWidth="2" />)}
        <g transform="rotate(-10 255 125)"><rect x="200" y="88" width="120" height="78" rx="9" fill="#fff3f7" /><rect x="214" y="104" width="24" height="20" rx="3" fill="#d9a35f" /><rect x="214" y="140" width="74" height="7" fill="#10142e" /></g></g>}
      {kind === 'compass' && <g><rect width="400" height="240" fill="#10142e" />
        {Array.from({ length: 72 }, (_, i) => <line key={i} x1="200" y1="26" x2="200" y2={i % 6 ? 32 : 40} stroke="#8f9ac9" transform={`rotate(${i * 5} 200 120)`} />)}
        <circle cx="200" cy="120" r="94" fill="none" stroke="#c9d0ea" /><line x1="200" y1="30" x2="200" y2="210" stroke="#8f9ac9" strokeDasharray="3 6" />
        <g transform="rotate(38 200 120)"><path d="M200 44 210 120H190Z" fill="#ff8db5" /><path d="M200 196 190 120h20Z" fill="#c9d0ea" /></g><circle cx="200" cy="120" r="6" fill="#ffd9a8" />
        <text x="226" y="62" fill="#ffd9a8" fontSize="18" fontStyle="italic">θ</text></g>}
      {kind === 'bloom' && <g><rect width="400" height="240" fill="#1b2150" />
        {[0, 1, 2].map((l) => [0, 1, 2, 3, 4].map((p) => <ellipse key={`${l}${p}`} cx="200" cy={120 - [56, 40, 25][l]} rx={[30, 21, 13][l]} ry={[58, 42, 27][l]} fill="none" stroke={['#ff8db5', '#c9d0ea', '#ffd9a8'][l]} transform={`rotate(${p * 72 + l * 36} 200 120)`} />))}</g>}
      {kind === 'open' && <g><rect width="400" height="240" fill="#dfe1ec" />
        {Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="240" stroke="#c3c7da" />)}
        {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} stroke="#c3c7da" />)}
        <circle cx="200" cy="120" r="34" fill="none" stroke="#10142e" strokeDasharray="5 6" /><path d="M186 120h28M200 106v28" stroke="#10142e" strokeWidth="2" /></g>}
    </svg>
  );
}

export function GalleryArt({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {n === 0 && <g><rect width="300" height="400" fill="#f3d9e3" />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M36 ${60 + i * 20}q30 -9 60 0t60 0t60 0${i % 4 === 3 ? '' : 't50 0'}`} fill="none" stroke="#5c1f3d" strokeWidth="1.4" />)}</g>}
      {n === 1 && <g><rect width="300" height="400" fill="#2b1838" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M150 330Q${20 + i * 6} ${300 - i * 34} ${30 + i * 8} ${90 + i * 8}Q${110 + i * 4} ${110 + i * 20} 150 330Q${190 - i * 4} ${110 + i * 20} ${270 - i * 8} ${90 + i * 8}Q${280 - i * 6} ${300 - i * 34} 150 330`} fill="none" stroke="#ffb3cd" opacity={0.3 + i * 0.1} />)}</g>}
      {n === 2 && <g><rect width="300" height="400" fill="#10142e" /><circle cx="196" cy="118" r="52" fill="#ffd9a8" /><circle cx="214" cy="104" r="48" fill="#10142e" /><path d="M0 290 90 215l60 55 50-38 100 70v98H0Z" fill="#2a3470" /><path d="M0 345 110 285l90 55 100-35v95H0Z" fill="#4a2a5e" />{[[40, 60], [88, 130], [250, 200], [130, 44], [60, 190], [272, 52]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.8" fill="#fff" />)}</g>}
      {n === 3 && <g><rect width="300" height="400" fill="#e8e9f2" /><circle cx="150" cy="170" r="100" fill="#ff8db5" /><rect x="50" y="170" width="200" height="170" fill="#10142e" style={{ mixBlendMode: 'multiply' }} /><path d="M50 340 250 60" stroke="#10142e" strokeWidth="2" /></g>}
      {n === 4 && <g><rect width="300" height="400" fill="#c2396f" />{Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx="150" cy="200" rx={130 - i * 4} ry={50 + i * 5} fill="none" stroke="#ffe3ec" opacity="0.6" transform={`rotate(${i * 9} 150 200)`} />)}</g>}
    </svg>
  );
}
