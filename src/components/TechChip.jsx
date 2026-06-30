import { useRef } from 'react';
import { motion } from 'framer-motion';
import './TechChip.css';

export default function TechChip({
  item,
  x,
  y,
  counterDuration,
  counterDirection,
  delay = 0,
  onEnter,
  onLeave
}) {
  const ref = useRef(null);
  const { name, Icon, color, bg } = item;
  const counterAnim = counterDirection === 'cw' ? 'chip-counter' : 'chip-counter-reverse';

  const handleEnter = (e) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      onEnter?.(item, rect.left + rect.width / 2, rect.top);
    }
  };

  return (
    <motion.div
      ref={ref}
      className="tech-chip"
      style={{
        left: x,
        top: y,
        animation: `${counterAnim} ${counterDuration}s linear infinite`,
        animationDelay: `0s`
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        duration: 0.6,
        delay: 0.8 + delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={onLeave}
    >
      <div
        className="tech-chip-inner"
        style={{
          background: bg,
          borderColor: `${color}40`
        }}
      >
        <Icon
          className="tech-chip-icon"
          style={{ color }}
        />
        <span className="tech-chip-glow" style={{ background: color }} />
      </div>
    </motion.div>
  );
}
