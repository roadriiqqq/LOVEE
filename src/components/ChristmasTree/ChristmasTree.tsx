import { useId } from 'react';

const EVERGREEN = '#1D5C3A';
const EVERGREEN_LIGHT = '#2E7D4F';
const NEEDLE_LIGHT = '#3E9B63';
const GARLAND_RED = '#C51F36';
const GARLAND_BRIGHT = '#E53950';
const GOLD = '#F2C14E';
const GOLD_DEEP = '#D9A32C';

interface OrnamentSpec {
  x: number;
  y: number;
  r: number;
  fill: string;
  glow?: boolean;
}

const ORNAMENTS: OrnamentSpec[] = [
  { x: 178, y: 208, r: 9, fill: '#E53950', glow: true },
  { x: 226, y: 232, r: 8, fill: '#F2C14E' },
  { x: 150, y: 262, r: 9, fill: '#287BDB' },
  { x: 250, y: 282, r: 8.5, fill: '#F5825E', glow: true },
  { x: 196, y: 296, r: 7.5, fill: '#F1F5FA' },
  { x: 122, y: 322, r: 9, fill: '#C51F36' },
  { x: 282, y: 336, r: 9, fill: '#F2C14E', glow: true },
  { x: 178, y: 348, r: 8, fill: '#7ED0E8' },
  { x: 232, y: 368, r: 9, fill: '#E56BA8' },
  { x: 96, y: 392, r: 9.5, fill: '#F2C14E' },
  { x: 148, y: 404, r: 8, fill: '#E53950', glow: true },
  { x: 258, y: 412, r: 9.5, fill: '#287BDB' },
  { x: 204, y: 424, r: 7.5, fill: '#F1F5FA', glow: true },
  { x: 66, y: 446, r: 9, fill: '#E56BA8' },
  { x: 118, y: 460, r: 9.5, fill: '#287BDB', glow: true },
  { x: 168, y: 470, r: 8, fill: '#C51F36' },
  { x: 226, y: 462, r: 8.5, fill: '#F2C14E' },
  { x: 288, y: 452, r: 9, fill: '#E53950' },
  { x: 322, y: 430, r: 8, fill: '#7ED0E8', glow: true },
];

interface GiftSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  box: string;
  ribbon: string;
}

const GIFTS: GiftSpec[] = [
  { x: 40, y: 508, w: 62, h: 50, box: '#5B3E8F', ribbon: '#F2C14E' },
  { x: 108, y: 520, w: 52, h: 42, box: '#1D5C3A', ribbon: '#E53950' },
  { x: 250, y: 516, w: 58, h: 46, box: '#8B1428', ribbon: '#F1F5FA' },
  { x: 312, y: 526, w: 48, h: 38, box: '#1455A0', ribbon: '#F2C14E' },
];

function starPoints(cx: number, cy: number, outer: number, inner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
}

function FoliageMass({ top, bottom, halfWidth, fill }: { top: number; bottom: number; halfWidth: number; fill: string }) {
  const points: string[] = [`200,${top}`, `${200 - halfWidth * 0.55},${bottom - 28}`];
  for (let i = 0; i <= 8; i++) {
    const x = 200 - halfWidth + (halfWidth * 2 * i) / 8;
    const y = bottom - (i % 2 === 0 ? 8 : 22);
    points.push(`${x},${y}`);
  }
  points.push(`${200 + halfWidth * 0.55},${bottom - 28}`);
  return <polygon points={points.join(' ')} fill={fill} stroke="#123D31" strokeWidth="2" strokeLinejoin="round" />;
}

function PixelNeedles() {
  return (
    <g>
      {Array.from({ length: 108 }, (_, i) => {
        const row = i % 12;
        const column = Math.floor(i / 12);
        const y = 215 + row * 25 + (column % 2) * 4;
        const width = 18 + row * 13;
        const x = 200 - width + ((column * 37 + row * 19) % (width * 2));
        const color = i % 7 === 0 ? '#3E9B63' : i % 3 === 0 ? '#2E7D4F' : '#1D5C3A';
        return <rect key={i} x={x} y={y} width={3 + (i % 3)} height={5 + (i % 2) * 2} rx="1" fill={color} opacity={0.65 + (i % 4) * 0.07} transform={`rotate(${(i % 5) * 8 - 16} ${x} ${y})`} />;
      })}
    </g>
  );
}

function BranchLayer({ y, halfWidth, drop, dense }: { y: number; halfWidth: number; drop: number; dense: number }) {
  const tips = [];
  for (let i = 0; i <= dense; i++) {
    const t = i / dense;
    const x = 200 - halfWidth + t * halfWidth * 2;
    const sway = i % 2 === 0 ? drop : drop * 0.7;
    tips.push({ x, y: y + sway });
  }
  const leftEdge = 200 - halfWidth;
  const rightEdge = 200 + halfWidth;
  const d = `M ${leftEdge} ${y - drop * 1.6} C ${leftEdge + halfWidth * 0.3} ${y - drop}, ${leftEdge + halfWidth * 0.6} ${y - drop * 0.4}, 200 ${y - drop * 0.15} C ${rightEdge - halfWidth * 0.6} ${y - drop * 0.4}, ${rightEdge - halfWidth * 0.3} ${y - drop}, ${rightEdge} ${y - drop * 1.6}`;
  return (
    <g>
      <path d={d} fill="none" stroke={EVERGREEN} strokeWidth={26} strokeLinecap="round" opacity={0.9} />
      {tips.map((tip, i) => (
        <g key={i}>
          <path
            d={`M ${200 + (tip.x - 200) * 0.55} ${y - drop} Q ${tip.x} ${tip.y - 8} ${tip.x} ${tip.y}`}
            fill="none"
            stroke={i % 2 === 0 ? EVERGREEN_LIGHT : EVERGREEN}
            strokeWidth={i % 3 === 0 ? 7 : 5}
            strokeLinecap="round"
          />
          <circle cx={tip.x} cy={tip.y} r={2.2} fill={NEEDLE_LIGHT} opacity={0.7} />
        </g>
      ))}
    </g>
  );
}

function GarlandSpiral() {
  const paths: string[] = [];
  for (let layer = 0; layer < 4; layer++) {
    const topY = 220 + layer * 88;
    const drop = 88;
    const topHalf = 34 + layer * 34;
    const bottomHalf = topHalf + 44;
    paths.push(
      `M ${200 - topHalf} ${topY} C ${200 - bottomHalf * 0.4} ${topY + drop * 0.35}, ${200 + bottomHalf * 0.4} ${topY + drop * 0.65}, ${200 + bottomHalf} ${topY + drop}`,
    );
  }
  return (
    <g fill="none" strokeLinecap="round">
      {paths.map((d, i) => (
        <path key={i} d={d} stroke={GARLAND_RED} strokeWidth={7} opacity={0.9} />
      ))}
      {paths.map((d, i) => (
        <path key={`h-${i}`} d={d} stroke={GARLAND_BRIGHT} strokeWidth={2} opacity={0.6} />
      ))}
      {paths.map((d, i) => (
        <circle key={`p-${i}`} r={4} fill={GOLD}>
          <animateMotion dur="5s" repeatCount="indefinite" begin={`${i * 1.25}s`} path={d} />
        </circle>
      ))}
    </g>
  );
}

export function ChristmasTree({ className }: { className?: string }) {
  const treeId = useId().replace(/:/g, '');
  const gradientId = (name: string) => `${treeId}-${name}`;

  return (
    <svg viewBox="0 0 400 600" className={className} role="img" aria-label="شجرة عيد الميلاد">
      <defs>
        <radialGradient id={gradientId('tree-halo')} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#1455A0" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#1455A0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gradientId('ornament-gloss')} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F1F5FA" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#F1F5FA" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F1F5FA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gradientId('snow-base')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1F5FA" />
          <stop offset="100%" stopColor="#B9CCE4" />
        </linearGradient>
        <radialGradient id={gradientId('star-halo')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.55" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={200} cy={300} rx={195} ry={290} fill={`url(#${gradientId('tree-halo')})`} />

      {/* trunk */}
      <rect x={186} y={512} width={28} height={30} rx={4} fill="#4A2F1D" />

      {/* snow base */}
      <ellipse cx={200} cy={540} rx={170} ry={30} fill={`url(#${gradientId('snow-base')})`} />
      <ellipse cx={200} cy={536} rx={140} ry={22} fill="#F1F5FA" />
      {[
        { x: 96, y: 534, d: 0 },
        { x: 168, y: 544, d: 0.8 },
        { x: 244, y: 536, d: 1.6 },
        { x: 306, y: 542, d: 2.4 },
      ].map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={1.6} fill="#F1F5FA" className="animate-twinkle" style={{ animationDelay: `${s.d}s` }} />
      ))}

      {/* layered evergreen silhouette */}
      <FoliageMass top={176} bottom={286} halfWidth={70} fill="#174C35" />
      <FoliageMass top={224} bottom={390} halfWidth={120} fill="#155139" />
      <FoliageMass top={288} bottom={494} halfWidth={172} fill="#123F32" />

      {/* layered branch edges */}
      <BranchLayer y={210} halfWidth={62} drop={26} dense={7} />
      <BranchLayer y={300} halfWidth={110} drop={34} dense={9} />
      <BranchLayer y={396} halfWidth={156} drop={44} dense={11} />
      <BranchLayer y={478} halfWidth={168} drop={40} dense={11} />
      <PixelNeedles />

      {/* needle glyphs for texture */}
      <g fill={NEEDLE_LIGHT} opacity={0.55}>
        {Array.from({ length: 40 }, (_, i) => {
          const zone = i % 4;
          const baseY = [210, 300, 396, 478][zone];
          const spread = [62, 110, 156, 168][zone];
          const x = 200 + (((i * 97) % 200) - 100) * (spread / 100);
          const y = baseY + ((i * 53) % 30);
          return <path key={i} d={`M ${x} ${y} l 3 -7 l 2 7 Z`} />;
        })}
      </g>

      {/* garland */}
      <GarlandSpiral />

      {/* ornaments */}
      {ORNAMENTS.map((o, i) => (
        <g key={i}>
          {o.glow && <circle cx={o.x} cy={o.y} r={o.r + 7} fill={o.fill} opacity={0.18} className="animate-twinkle" style={{ animationDelay: `${(i % 5) * 0.6}s` }} />}
          <circle cx={o.x} cy={o.y} r={o.r} fill={o.fill} stroke="rgba(5,7,13,0.5)" strokeWidth={1} />
          <circle cx={o.x} cy={o.y} r={o.r} fill={`url(#${gradientId('ornament-gloss')})`} />
          <rect x={o.x - 1.5} y={o.y - o.r - 5} width={3} height={5} rx={1} fill={GOLD_DEEP} />
        </g>
      ))}

      {/* gifts */}
      {GIFTS.map((g, i) => (
        <g key={i}>
          <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={4} fill={g.box} stroke="rgba(5,7,13,0.5)" strokeWidth={1.5} />
          <rect x={g.x + g.w / 2 - 4} y={g.y} width={8} height={g.h} fill={g.ribbon} />
          <rect x={g.x} y={g.y + g.h / 2 - 4} width={g.w} height={8} fill={g.ribbon} />
          <circle cx={g.x + g.w / 2} cy={g.y - 3} r={6} fill={g.ribbon} />
          <circle cx={g.x + g.w / 2 - 5} cy={g.y - 5} r={4} fill={g.ribbon} opacity={0.85} />
          <circle cx={g.x + g.w / 2 + 5} cy={g.y - 5} r={4} fill={g.ribbon} opacity={0.85} />
        </g>
      ))}

      {/* star topper */}
      <g className="animate-star-shimmer" style={{ transformOrigin: '200px 150px', transformBox: 'view-box' }}>
        <circle cx={200} cy={148} r={54} fill={`url(#${gradientId('star-halo')})`} />
        <polygon points={starPoints(200, 148, 30, 12)} fill={GOLD} stroke={GOLD_DEEP} strokeWidth={2} strokeLinejoin="round" />
        <polygon points={starPoints(200, 146, 16, 6.5)} fill="#FBE7A8" opacity={0.85} />
      </g>
      {[
        { x: 150, y: 118, d: 0 },
        { x: 254, y: 122, d: 0.9 },
        { x: 176, y: 96, d: 1.7 },
        { x: 232, y: 100, d: 2.3 },
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2} fill={GOLD} className="animate-twinkle" style={{ animationDelay: `${p.d}s` }} />
      ))}
    </svg>
  );
}
