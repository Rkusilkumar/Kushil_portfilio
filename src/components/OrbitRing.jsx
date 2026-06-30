import { useState, useEffect } from 'react';
import TechChip from './TechChip.jsx';
import './OrbitRing.css';

function useResponsiveRadius(baseRadius) {
  const [radius, setRadius] = useState(baseRadius);

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w <= 480) {
        setRadius(baseRadius * 0.48);
      } else if (w <= 768) {
        setRadius(baseRadius * 0.65);
      } else if (w <= 1100) {
        setRadius(baseRadius * 0.85);
      } else {
        setRadius(baseRadius);
      }
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [baseRadius]);

  return radius;
}

export default function OrbitRing({ ring, onChipEnter, onChipLeave }) {
  const { id, radius: baseRadius, duration, direction, items } = ring;
  const radius = useResponsiveRadius(baseRadius);
  const animationName = direction === 'cw' ? 'orbit-spin' : 'orbit-spin-reverse';

  return (
    <>
      <div
        className={`orbit-track orbit-track-${id}`}
        style={{
          width: radius * 2,
          height: radius * 2
        }}
        aria-hidden="true"
      />

      <div
        className="orbit-spinner"
        style={{
          animation: `${animationName} ${duration}s linear infinite`
        }}
      >
        {items.map((item, i) => {
          const angle = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <TechChip
              key={item.name}
              item={item}
              x={x}
              y={y}
              counterDuration={duration}
              counterDirection={direction}
              delay={i * 0.4}
              onEnter={onChipEnter}
              onLeave={onChipLeave}
            />
          );
        })}
      </div>
    </>
  );
}
