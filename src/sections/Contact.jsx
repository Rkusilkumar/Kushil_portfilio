import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa6';
import { PROFILE } from '../data/profile.js';
import useMagnetic from '../hooks/useMagnetic.js';
import useSpotlight from '../hooks/useSpotlight.js';
import './Contact.css';

function MagneticLink({ href, className, target, rel, ariaLabel, children }) {
  const ref = useMagnetic({ strength: 0.25, radius: 60 });
  return (
    <a
      href={href}
      className={className}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      ref={ref}
    >
      {children}
    </a>
  );
}

export default function Contact() {
  const spotRef = useSpotlight();

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.div
          className="contact-card"
          ref={spotRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-orbit-bg" aria-hidden="true">
            <div className="contact-orbit-ring r1" />
            <div className="contact-orbit-ring r2" />
            <div className="contact-orbit-ring r3" />
          </div>

          <div className="contact-content">
            <span className="section-eyebrow">Let's work together</span>
            <h2 className="contact-title">
              Have a project in mind?<br />
              <span className="gradient-text">Let's make it real.</span>
            </h2>
            <p className="contact-lead">
              Open to frontend roles, freelance work, and AI-powered automation projects.
              I'd love to hear what you're building.
            </p>

            <div className="contact-actions">
              <MagneticLink
                href={`mailto:${PROFILE.email}`}
                className="cta cta-primary contact-mail-btn"
              >
                <FaEnvelope />
                <span>{PROFILE.email}</span>
                <FaArrowRight className="cta-arrow" />
              </MagneticLink>
            </div>

            <div className="contact-socials">
              <MagneticLink
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                ariaLabel="GitHub"
              >
                <FaGithub />
              </MagneticLink>
              <MagneticLink
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                ariaLabel="LinkedIn"
              >
                <FaLinkedin />
              </MagneticLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
