// An exploded processor drawn in an isometric coordinate system.
const plane = "matrix(1 .5 -1 .5 0 0)";
const layers = [
  { y: 315, size: 109, color: "#9071ff", edge: "#462aa2" },
  { y: 245, size: 103, color: "#509aff", edge: "#2353a3" },
  { y: 174, size: 94, color: "#47eeff", edge: "#087699" },
];

export default function StackArt() {
  return <svg className="stack-art" viewBox="0 0 600 510" fill="none" aria-hidden="true">
    <defs>
      <pattern id="micro" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 12V0H12" stroke="#aceaff" strokeOpacity=".23" strokeWidth=".7"/>
      </pattern>
      <linearGradient id="glass" x2=".85" y2="1">
        <stop stopColor="#273858"/><stop offset=".52" stopColor="#090f22"/><stop offset="1" stopColor="#203859"/>
      </linearGradient>
      <linearGradient id="core" x2=".9" y2="1">
        <stop stopColor="#c8ffff"/><stop offset=".5" stopColor="#44ecff"/><stop offset="1" stopColor="#288bda"/>
      </linearGradient>
      <filter id="bloom" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="halo" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="25"/>
      </filter>
    </defs>
    <g transform="translate(300 0)">
      <ellipse cy="360" rx="168" ry="61" fill="#6638ff" filter="url(#halo)" opacity=".35"/>
      {[1,-1].map(side => <g key={side} transform={`scale(${side} 1)`}>
        {[0,1,2,3,4,5].map(i => <g key={i} transform={`translate(0 ${i*12})`}>
          <path d="M116 293l95 48 36 -18 43 22" stroke="#9486ff" opacity={.65-i*.09}/>
          <circle cx={211} cy={341} r="2.3" fill="#a594ff"/>
        </g>)}
        <path d="M0 42L257 171V310L0 440" stroke="currentColor" strokeDasharray="3 7" opacity=".44"/>
        <path d="M188 174L257 208M0 174L257 303" stroke="#57e8ff" opacity=".35"/>
        {[0,1,2].map(i => <path key={i} d={`M${184-i*18} ${165+i*9}v151`} stroke="#7bdcff" strokeDasharray="3 6" opacity=".7"/>)}
      </g>)}
      {layers.map(({ y, size, color, edge }, index) => <g transform={`translate(0 ${y})`} key={y}>
        <g transform={plane}>
          <rect x={-size} y={-size} width={2*size} height={2*size} rx="12" fill={edge} filter="url(#halo)" opacity=".75"/>
          {[18,14,11,8,4,0].map(depth => <rect key={depth} x={-size+depth} y={-size+depth} width={size*2} height={size*2} rx="11"
            fill={depth ? "#080f22" : "url(#glass)"} stroke={depth===11 || !depth ? color : edge} strokeWidth={depth===11 ? 3 : 1.4}/> )}
          <rect x={-size+5} y={-size+5} width={size*2-10} height={size*2-10} rx="8" fill="url(#micro)" stroke={color} strokeOpacity=".6"/>
          {[0,90,180,270].map(angle => <g key={angle} transform={`rotate(${angle})`}>
            {Array.from({length: 15}, (_, k) => <path key={k} d={`M${(k-7)*6} -38v-15l${(k-7)*3} -18V${-size+10}`} stroke={color} opacity={k%3===0 ? .93 : .38} strokeWidth="1.3"/>)}
            <circle cx={size-15} cy={size-15} r="3" stroke={color} fill={edge}/>
          </g>)}
          <rect x="-53" y="-53" width="106" height="106" rx="7" stroke={color} strokeWidth="3" fill={color} opacity=".74" filter="url(#bloom)"/>
          <rect x="-50" y="-50" width="100" height="100" rx="6" fill="#081a34" stroke={color} strokeWidth="2"/>
          {index===2 && <>
            <rect x="-44" y="-44" width="88" height="88" rx="4" fill="url(#core)"/>
            <path d="M-25 -16L-8 0l-17 16M-1 16h27" stroke="#071b32" strokeWidth="7"/>
          </>}
        </g>
        {[-1,1].map(s => <g key={s} transform={`scale(${s} 1)`}>
          <path d={`M5 ${size+10}l${2*size-14} ${-size+7}`} stroke={color} strokeWidth="5" filter="url(#bloom)"/>
          {Array.from({length: 10},(_,k)=><path key={k} d={`M${30+k*9} ${size-k*4.5-11}v4`} stroke={color} strokeWidth="3"/>)}
        </g>)}
      </g>)}
      <g stroke="currentColor" opacity=".75">
        <path d="M85 133L180 85H262M-170 237L-224 210H-275M82 373l111 56h72"/>
        <circle cx="85" cy="133" r="3" fill="#58efff"/><circle cx="-170" cy="237" r="3" fill="#68aaff"/><circle cx="82" cy="373" r="3" fill="#b996ff"/>
      </g>
      <g fontSize="12" letterSpacing="2" fill="currentColor">
        <text x="260" y="75" textAnchor="end">API</text><text x="-275" y="200">LOGIC</text><text x="265" y="419" textAnchor="end">DATA</text>
      </g>
    </g>
  </svg>;
}
