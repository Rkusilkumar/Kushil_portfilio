import { motion } from 'framer-motion';
import { SKILLS } from '../data/profile.js';
import useTilt from '../hooks/useTilt.js';
import useSpotlight from '../hooks/useSpotlight.js';
import './Skills.css';

function SkillCard({ category, index }) {
  const tiltRef = useTilt({ max: 6, scale: 1.02 });
  const spotRef = useSpotlight();
  const CatIcon = category.icon;

  const setRefs = (node) => {
    tiltRef.current = node;
    spotRef.current = node;
  };

  return (
    <motion.div
      ref={setRefs}
      className="skill-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--card-color': category.color }}
    >
      <div className="skill-card-head">
        <div className="skill-card-icon">
          <CatIcon />
        </div>
        <h3 className="skill-card-title">{category.category}</h3>
      </div>

      <div className="skill-pills">
        {category.items.map((item, j) => (
          <motion.span
            key={item}
            className="skill-pill"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.1 + j * 0.04 }}
          >
            {item}
          </motion.span>
        ))}
      </div>

      <span className="skill-card-glow" aria-hidden="true" />
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Tech stack</span>
          <h2 className="section-title">
            The <span className="gradient-text">tools I use</span> daily
          </h2>
          <p className="section-lead">
            A curated stack I've grown with — from foundational web tech to AI tooling that
            multiplies how much I can build in a day.
          </p>
        </motion.div>

        <div className="skills-grid">
          {SKILLS.map((category, i) => (
            <SkillCard key={category.category} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
