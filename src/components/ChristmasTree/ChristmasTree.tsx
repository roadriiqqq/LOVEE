import { useId } from 'react';

const greens = ['#0B2B26', '#0F4231', '#145638', '#1C6B40', '#2A8650'];
const ornaments = ['#E53950', '#F2C14E', '#287BDB', '#E56BA8', '#7ED0E8', '#F1F5FA', '#F5825E'];

interface OrnamentProps {
  x: number;
  y: number;
  r: number;
  color: string;
  delay: number;
}

const ORNAMENTS: OrnamentProps[] = [
  { x: 236, y: 166, r: 8, color: ornaments[1], delay: 0 },
  { x: 205, y: 194, r: 7, color: ornaments[2], delay: 0.5 },
  { x: 274, y: 210, r: 9, color: ornaments[0], delay: 1 },
  { x: 172, y: 234, r: 8, color: ornaments[4], delay: 0.2 },
  { x: 232, y: 246, r: 10, color: ornaments[3], delay: 0.8 },
  { x: 308, y: 268, r: 9, color: ornaments[1], delay: 1.4 },
  { x: 128, y: 286, r: 9, color: ornaments[0], delay: 0.3 },
  { x: 198, y: 300, r: 8, color: ornaments[5], delay: 0.9 },
  { x: 268, y: 316, r: 10, color: ornaments[2], delay: 1.7 },
  { x: 350, y: 326, r: 8, color: ornaments[6], delay: 0.6 },
  { x: 102, y: 354, r: 9, color: ornaments[4], delay: 1.3 },
  { x: 162, y: 368, r: 10, color: ornaments[1], delay: 0.1 },
  { x: 230, y: 376, r: 9, color: ornaments[0], delay: 1.1 },
  { x: 310, y: 388, r: 10, color: ornaments[3], delay: 1.8 },
  { x: 382, y: 392, r: 8, color: ornaments[2], delay: 0.4 },
  { x: 72, y: 426, r: 9, color: ornaments[1], delay: 1.5 },
  { x: 132, y: 444, r: 10, color: ornaments[0], delay: 0.7 },
  { x: 204, y: 432, r: 8, color: ornaments[5], delay: 1.9 },
  { x: 274, y: 450, r: 10, color: ornaments[4], delay: 0.2 },
  { x: 350, y: 438, r: 9, color: ornaments[1], delay: 1.2 },
  { x: 410, y: 430, r: 8, color: ornaments[6], delay: 0.5 },
  { x: 104, y: 494, r: 9, color: ornaments[2], delay: 1.6 },
  { x: 176, y: 500, r: 10, color: ornaments[3], delay: 0.4 },
  { x: 242, y: 486, r: 9, color: ornaments[0], delay: 1 },
  { x: 318, y: 500, r: 10, color: ornaments[5], delay: 1.7 },
  { x: 390, y: 480, r: 9, color: ornaments[1], delay: 0.8 },
];

const PIXELS = Array.from({ length: 115 }, (_, index) => {
  const row = index % 23;
  const column = Math.floor(index / 23);
  const y = 128 + row * 16 + (column % 2) * 3;
  const width = Math.min(205, 24 + row * 9.2);
  const x = 240 - width + ((column * 47 + row * 17) % Math.max(1, width * 2));
  return { x, y, size: 2 + (index % 3), opacity: 0.34 + (index % 4) * 0.12 };
});

const GIFTS = [
  { x: 38, y: 535, w: 67, h: 53, color: '#5B3E8F', ribbon: '#F2C14E' },
  { x: 105, y: 551, w: 58, h: 43, color: '#17653F', ribbon: '#E53950' },
  { x: 310, y: 545, w: 67, h: 52, color: '#8B1428', ribbon: '#F1F5FA' },
  { x: 375, y: 557, w: 57, h: 41, color: '#1455A0', ribbon: '#F2C14E' },
];

function starPoints(cx: number, cy: number, outer: number, inner: number): string {
  return Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = index * Math.PI / 5 - Math.PI / 2;
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
  }).join(' ');
}

function FoliageLayer({ top, bottom, width, color }: { top: number; bottom: number; width: number; color: string }) {
  const points = [`240,${top}`];
  for (let index = 0; index <= 12; index++) {
    const x = 240 - width + (width * 2 * index) / 12;
    const y = bottom - (index % 2 === 0 ? 9 : 27) - (index % 4 === 0 ? 6 : 0);
    points.push(`${x},${y}`);
  }
  return <polygon points={points.join(' ')} fill={color} stroke="#09271F" strokeWidth="2" strokeLinejoin="round" />;
}

function Ornament({ item, glossId }: { item: OrnamentProps; glossId: string }) {
  return (
    <g className="animate-tree-light" style={{ animationDelay: `${item.delay}s` }}>
      <path d={`M${item.x} ${item.y - item.r - 7} q0 -6 5 -6`} fill="none" stroke="#D9A32C" strokeWidth="1.5" />
      <rect x={item.x - 3} y={item.y - item.r - 4} width="6" height="5" rx="1" fill="#D9A32C" />
      <circle cx={item.x} cy={item.y} r={item.r + 7} fill={item.color} opacity="0.12" />
      <circle cx={item.x} cy={item.y} r={item.r} fill={item.color} stroke="#05070D" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx={item.x} cy={item.y} r={item.r} fill={`url(#${glossId})`} />
      <circle cx={item.x - item.r * 0.32} cy={item.y - item.r * 0.35} r={item.r * 0.2} fill="#F1F5FA" opacity="0.78" />
    </g>
  );
}

function Gift({ x, y, w, h, color, ribbon }: (typeof GIFTS)[number]) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={color} stroke="#05070D" strokeOpacity="0.6" strokeWidth="2" />
      <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={ribbon} />
      <rect x={x} y={y + h / 2 - 4} width={w} height="8" fill={ribbon} />
      <path d={`M${x + w / 2} ${y} C${x + w / 2 - 18} ${y - 18} ${x + w / 2 - 22} ${y - 2} ${x + w / 2} ${y + 5} C${x + w / 2 + 22} ${y - 2} ${x + w / 2 + 18} ${y - 18} ${x + w / 2} ${y}`} fill={ribbon} />
    </g>
  );
}

export function ChristmasTree({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  const glossId = `${id}-gloss`;
  const haloId = `${id}-halo`;
  const snowId = `${id}-snow`;
  const gridId = `${id}-grid`;

  return (
    <svg viewBox="0 0 480 640" className={className} role="img" aria-label="شجرة عيد الميلاد">
      <defs>
        <radialGradient id={haloId} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#287BDB" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#287BDB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glossId} cx="30%" cy="25%" r="72%">
          <stop offset="0%" stopColor="#F1F5FA" stopOpacity="0.92" />
          <stop offset="26%" stopColor="#F1F5FA" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F1F5FA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={snowId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1F5FA" />
          <stop offset="100%" stopColor="#A9D5FF" />
        </linearGradient>
        <clipPath id={gridId}>
          <path d="M240 110 L52 524 Q240 551 428 524 Z" />
        </clipPath>
      </defs>

      <ellipse cx="240" cy="320" rx="235" ry="305" fill={`url(#${haloId})`} />
      <g opacity="0.58" fill="#A9D5FF">
        {Array.from({ length: 34 }, (_, index) => (
          <circle key={index} cx={20 + ((index * 83) % 440)} cy={20 + ((index * 47) % 530)} r={index % 5 === 0 ? 2 : 1} className="animate-twinkle" style={{ animationDelay: `${(index % 7) * 0.6}s` }} />
        ))}
      </g>

      <rect x="225" y="495" width="30" height="63" rx="5" fill="#4A2F1D" />
      <FoliageLayer top={112} bottom={250} width={75} color={greens[1]} />
      <FoliageLayer top={177} bottom={342} width={132} color={greens[2]} />
      <FoliageLayer top={250} bottom={438} width={188} color={greens[1]} />
      <FoliageLayer top={327} bottom={526} width={219} color={greens[0]} />

      <g opacity="0.88">
        {PIXELS.map((pixel, index) => (
          <rect key={index} x={pixel.x} y={pixel.y} width={pixel.size} height={pixel.size * 1.7} rx="0.7" fill={index % 9 === 0 ? '#7ED0E8' : index % 4 === 0 ? '#3E9B63' : '#2E7D4F'} opacity={pixel.opacity} />
        ))}
      </g>
      <g clipPath={`url(#${gridId})`} opacity="0.18" stroke="#A9D5FF" strokeWidth="0.7">
        {Array.from({ length: 15 }, (_, index) => <line key={`v-${index}`} x1={80 + index * 23} y1="116" x2={80 + index * 23} y2="532" />)}
        {Array.from({ length: 19 }, (_, index) => <line key={`h-${index}`} x1="45" y1={132 + index * 21} x2="435" y2={132 + index * 21} />)}
      </g>

      <g fill="none" strokeLinecap="round">
        <path d="M185 150 C330 185 139 242 347 286 C137 329 380 391 80 438 C214 462 307 492 395 514" stroke="#8B1428" strokeWidth="13" opacity="0.82" />
        <path d="M185 150 C330 185 139 242 347 286 C137 329 380 391 80 438 C214 462 307 492 395 514" stroke="#E53950" strokeWidth="3" opacity="0.9" strokeDasharray="2 22" />
        <circle r="6" fill="#F2C14E">
          <animateMotion dur="7s" repeatCount="indefinite" path="M185 150 C330 185 139 242 347 286 C137 329 380 391 80 438 C214 462 307 492 395 514" />
        </circle>
      </g>

      {ORNAMENTS.map((item, index) => <Ornament key={index} item={item} glossId={glossId} />)}
      {GIFTS.map((gift) => <Gift key={gift.x} {...gift} />)}

      <g className="animate-star-shimmer" style={{ transformOrigin: '240px 90px', transformBox: 'view-box' }}>
        <circle cx="240" cy="86" r="72" fill="#F2C14E" opacity="0.12" />
        <polygon points={starPoints(240, 86, 38, 16)} fill="#F2C14E" stroke="#D9A32C" strokeWidth="3" strokeLinejoin="round" />
        <polygon points={starPoints(240, 83, 20, 8)} fill="#FBE7A8" opacity="0.9" />
      </g>
      <g fill="#F2C14E" className="animate-twinkle">
        <path d="M150 87 h18 M159 78 v18" stroke="#F2C14E" strokeWidth="2" />
        <path d="M322 102 h18 M331 93 v18" stroke="#F2C14E" strokeWidth="2" />
        <path d="M190 42 h14 M197 35 v14" stroke="#F2C14E" strokeWidth="2" />
      </g>

      <ellipse cx="240" cy="568" rx="218" ry="38" fill={`url(#${snowId})`} opacity="0.92" />
      <ellipse cx="240" cy="558" rx="178" ry="23" fill="#F1F5FA" opacity="0.82" />
      <g fill="#F1F5FA" className="animate-twinkle">
        <circle cx="90" cy="562" r="2" />
        <circle cx="160" cy="579" r="1.5" />
        <circle cx="292" cy="571" r="2" />
        <circle cx="390" cy="560" r="1.5" />
      </g>
    </svg>
  );
}
