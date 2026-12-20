import { useMemo } from 'react';

const WINTER_PETALS = ['#A9D5FF', '#F1F5FA', '#287BDB', '#E53950', '#7ED0E8'];

function PetalShape({ color, size }: { color: string; size: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      <circle cx="10" cy="10" r="4" fill={color} opacity={0.9} />
    </svg>
  );
}

export function PetalField({ count = 14 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: -Math.random() * 18,
        duration: 16 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 120,
        size: 5 + Math.random() * 4,
        color: WINTER_PETALS[i % WINTER_PETALS.length],
      })),
    [count],
  );

  return (
    <div className="petal-field pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-0 animate-petal-drift"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ['--drift' as string]: `${p.drift}px`,
          }}
        >
          <PetalShape color={p.color} size={p.size} />
        </div>
      ))}
    </div>
  );
}

interface PetalBurstProps {
  onDone: () => void;
}

export function PetalBurst({ onDone }: PetalBurstProps) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
        const distance = 46 + Math.random() * 30;
        return {
          id: i,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance,
        };
      }),
    [],
  );

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/3" aria-hidden="true" onAnimationEnd={onDone}>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute -left-1.5 -top-1.5 block animate-burst"
          style={{
            ['--tx' as string]: `${p.tx}px`,
            ['--ty' as string]: `${p.ty}px`,
          }}
        >
          <PetalShape color={WINTER_PETALS[0]} size={12} />
        </span>
      ))}
    </div>
  );
}
