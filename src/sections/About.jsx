import { motion } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineCode, HiOutlineLightBulb } from 'react-icons/hi';
import useTilt from '../hooks/useTilt.js';
import useSpotlight from '../hooks/useSpotlight.js';
import './About.css';

const HIGHLIGHTS = [
  {
    Icon: HiOutlineCode,
    title: 'Frontend craftsman',
    text: 'I build pixel-perfect, accessible, performant UIs with React, Next.js and modern CSS. Every interaction is designed to feel right.'
  },
  {
    Icon: HiOutlineSparkles,
    title: 'AI-native workflow',
    text: 'I work alongside Claude, ChatGPT and Gemini daily — pairing human judgement with AI speed to ship faster without cutting corners.'
  },
  {
    Icon: HiOutlineLightBulb,
    title: 'System thinker',
    text: 'From Docker to n8n automations, I connect tools, write clean architectures, and turn repetitive work into reliable pipelines.'
  }
];

function AboutCard({ Icon, title, text, index }) {
  const tiltRef = useTilt({ max: 7, scale: 1.02 });
  const spotRef = useSpotlight();

  const setRefs = (node) => {
    tiltRef.current = node;
    spotRef.current = node;
  };

  return (
    <motion.div
      ref={setRefs}
      className="about-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="about-card-icon">
        <Icon />
      </div>
      <h3 className="about-card-title">{title}</h3>
      <p className="about-card-text">{text}</p>
      <span className="about-card-shine" aria-hidden="true" />
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">About me</span>
          <h2 className="section-title">
            Bridging <span className="gradient-text">design, code & AI</span>
          </h2>
          <p className="section-lead">
            I'm a frontend developer and system engineer who loves turning ideas into smooth,
            intelligent web experiences. I care about the small details — the easing of an
            animation, the rhythm of typography, the speed of a page — because they're what
            make a product feel alive.
          </p>
        </motion.div>

        <div className="about-grid">
          {HIGHLIGHTS.map((h, i) => (
            <AboutCard
              key={h.title}
              Icon={h.Icon}
              title={h.title}
              text={h.text}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
