import React, { useMemo } from 'react';

interface FloatingPetalsProps {
  count?: number;
  className?: string;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  count = 14,
  className = '',
}) => {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 9301;
      const rand = (offset: number) => ((Math.sin(seed + offset * 49297) + 1) * 0.5);
      return {
        id: idx,
        left: `${(rand(1) * 96 + 2).toFixed(2)}%`,
        size: Math.round(rand(2) * 10 + 10),
        duration: `${(rand(3) * 11 + 12).toFixed(1)}s`,
        delay: `${(-rand(4) * 16).toFixed(1)}s`,
        driftX: `${Math.round((rand(5) - 0.5) * 140)}px`,
        color: idx % 3 === 0 ? '#a32148' : idx % 3 === 1 ? '#d9577e' : '#f1a7bd',
        opacity: 0.34 + rand(6) * 0.32,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal-fall absolute -top-6"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.28)}px`,
            opacity: petal.opacity,
            background: `radial-gradient(ellipse at 35% 30%, ${petal.color}, rgba(74, 10, 30, 0.85))`,
            borderRadius: '65% 35% 70% 30% / 60% 45% 55% 40%',
            boxShadow: '0 2px 10px rgba(217, 87, 126, 0.25)',
            ['--duration' as string]: petal.duration,
            ['--delay' as string]: petal.delay,
            ['--drift-x' as string]: petal.driftX,
          }}
        />
      ))}
    </div>
  );
};
