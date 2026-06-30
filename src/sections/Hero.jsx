import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HiArrowDown, HiSparkles } from 'react-icons/hi2';
import { FaArrowRight } from 'react-icons/fa';
import OrbitRing from '../components/OrbitRing.jsx';
import { PROFILE, ORBIT_RINGS, STATS } from '../data/profile.js';
import useMagnetic from '../hooks/useMagnetic.js';
import './Hero.css';

const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

function MagneticCTA({ href, className, children }) {
  const magRef = useMagnetic({ strength: 0.25, radius: 60 });
  return (
    <a href={href} className={className} ref={magRef}>
      {children}
    </a>
  );
}

export default function Hero() {
  const titleWords = PROFILE.title.split(' ');
  const subtitleWords = PROFILE.subtitle ? PROFILE.subtitle.split(' ') : [];

  const [tooltip, setTooltip] = useState(null);
  const stageRef = useRef(null);
  const centerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const stage = stageRef.current;
    const center = centerRef.current;
    if (!stage || !center) return;

    let raf;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const py = (e.clientY - rect.top - rect.height / 2) / rect.height;
      tx = px * -12;
      ty = py * -12;
    };
    const onLeave = () => { tx = 0; ty = 0; };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      center.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(tick);
    };

    stage.addEventListener('mousemove', onMove);
    stage.addEventListener('mouseleave', onLeave);
    tick();

    return () => {
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  // Cascade: greeting → title words → subtitle words → tagline → CTAs
  const greetingDelay = 0.3;
  const titleStart = 0.6;
  const wordStagger = 0.16;
  const subtitleStart = titleStart + titleWords.length * wordStagger + 0.1;
  const taglineDelay = subtitleStart + (subtitleWords.length || 0) * wordStagger + 0.15;
  const ctaDelay = taglineDelay + 0.15;

  return (
    <section id="home" className="hero">
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="hero-stage" ref={stageRef}>
        {ORBIT_RINGS.map((ring) => (
          <OrbitRing
            key={ring.id}
            ring={ring}
            onChipEnter={(item, x, y) => setTooltip({ name: item.name, x, y })}
            onChipLeave={() => setTooltip(null)}
          />
        ))}

        <motion.div
          ref={centerRef}
          className="hero-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <h1 className="hero-name">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: greetingDelay }}
              className="hero-greeting"
            >
              <HiSparkles className="hero-greeting-icon" /> Hey, I'm {PROFILE.shortName}
            </motion.span>

            <span className="hero-title-row hero-title-words">
              {titleWords.map((word, i) => (
                <motion.span
                  key={`title-${i}`}
                  className="hero-word"
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{
                    duration: 0.7,
                    delay: titleStart + i * wordStagger,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </span>

            {subtitleWords.length > 0 && (
              <span className="hero-title-row hero-title-words gradient-text">
                {subtitleWords.map((word, i) => (
                  <motion.span
                    key={`subtitle-${i}`}
                    className="hero-word"
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{
                      duration: 0.7,
                      delay: subtitleStart + i * wordStagger,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            )}
          </h1>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: taglineDelay }}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: ctaDelay }}
          >
            <MagneticCTA href="#projects" className="cta cta-primary">
              <span>View my work</span>
              <FaArrowRight className="cta-arrow" />
            </MagneticCTA>
            <MagneticCTA href="#contact" className="cta cta-secondary">
              Get in touch
            </MagneticCTA>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: ctaDelay + 0.2 }}
      >
        {STATS.map((stat, i) => (
          <div key={stat.label} className="hero-stat">
            <div className="hero-stat-value">{stat.value}</div>
            <div className="hero-stat-label">{stat.label}</div>
            {i < STATS.length - 1 && <span className="hero-stat-divider" />}
          </div>
        ))}
      </motion.div>

      {tooltip && (
        <div
          className="hero-tooltip"
          style={{ left: tooltip.x + 16, top: tooltip.y - 8 }}
        >
          {tooltip.name}
        </div>
      )}

      <motion.a
        href="#about"
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: ctaDelay + 0.5, duration: 0.6 }, y: { delay: ctaDelay + 0.5, duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        aria-label="Scroll to about section"
      >
        <HiArrowDown />
      </motion.a>
    </section>
  );
}
