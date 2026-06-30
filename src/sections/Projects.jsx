import { motion } from 'framer-motion';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';
import { PROJECTS } from '../data/profile.js';
import useTilt from '../hooks/useTilt.js';
import useSpotlight from '../hooks/useSpotlight.js';
import './Projects.css';

function ProjectCard({ project, index }) {
  const tiltRef = useTilt({ max: 6, scale: 1.015 });
  const spotRef = useSpotlight();

  const setRefs = (node) => {
    tiltRef.current = node;
    spotRef.current = node;
  };

  return (
    <motion.article
      ref={setRefs}
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--accent': project.accent }}
    >
      <div className="project-media">
        <div
          className="project-img"
          style={{ backgroundImage: `url(${project.image})` }}
          role="img"
          aria-label={project.title}
        />
        <div className="project-img-overlay" />
        <div className="project-badges">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="project-badge">{tag}</span>
          ))}
        </div>
        <span className="project-status">{project.status}</span>
      </div>

      <div className="project-body">
        <div className="project-head">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-arrow" aria-hidden="true">
            <HiOutlineArrowUpRight />
          </span>
        </div>
        <p className="project-desc">{project.description}</p>

        <div className="project-stack">
          {project.stack.map((t) => (
            <span key={t} className="project-stack-pill">{t}</span>
          ))}
        </div>

      </div>

      <span className="project-glow" aria-hidden="true" />
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Selected work</span>
          <h2 className="section-title">
            Projects I'm <span className="gradient-text">proud of</span>
          </h2>
          <p className="section-lead">
            A snapshot of recent builds — from AI-powered dashboards to full-stack
            commerce platforms. Each one shipped with care, tested, and refined.
          </p>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
