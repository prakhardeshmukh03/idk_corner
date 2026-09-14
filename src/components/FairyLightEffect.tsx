'use client';

import { useEffect, useState } from 'react';

interface FairyLight {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const COLORS = [
  'rgba(245, 185, 66, 0.8)',   // warm gold
  'rgba(245, 185, 66, 0.6)',   // warm gold dimmer
  'rgba(255, 255, 255, 0.5)',  // white
  'rgba(212, 83, 126, 0.5)',   // pink
  'rgba(127, 119, 221, 0.4)',  // violet
];

export default function FairyLightEffect({
  count = 30,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const [lights, setLights] = useState<FairyLight[]>([]);

  useEffect(() => {
    const generated: FairyLight[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 3 + 1.5,
      delay: Math.random() * 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    setLights(generated);
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {lights.map((light) => (
        <div
          key={light.id}
          className="fairy-dot"
          style={{
            left: `${light.x}%`,
            top: `${light.y}%`,
            width: `${light.size}px`,
            height: `${light.size}px`,
            backgroundColor: light.color,
            boxShadow: `0 0 ${light.size * 3}px ${light.color}`,
            '--duration': `${light.duration}s`,
            '--delay': `${light.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
