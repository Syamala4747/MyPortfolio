import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';
import './Hero.css';

const Hero = () => {
  useScrollReveal();
  const goto = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero">
      {/* Full-page background */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hblob hb1" />
        <div className="hblob hb2" />
        <div className="hblob hb3" />
        <div className="hero-grid-dots" />
        <div className="hero-ring hr1" />
        <div className="hero-ring hr2" />
      </div>

      <div className="container">
        <div className="hero-layout">

          {/* ── Left ── */}
          <div className="hero-text" data-reveal="left">
            <span className="hero-eyebrow">👋 Hello, I'm</span>

            <h1 className="hero-name">
              Naga Syamala<br />
              <span className="grad-text">Chintapalli</span>
            </h1>

            <p className="hero-role">Full Stack Developer</p>

            <p className="hero-bio">
              Computer Science &amp; Design student specializing in the <strong>MERN stack</strong> and{' '}
              <strong>Java Spring Boot</strong>. I build end-to-end web applications that solve
              real-world problems with clean code and great UX.
            </p>

            <div className="hero-chips">
              <span className="chip loc"><FaMapMarkerAlt /> Andhra Pradesh, India</span>
              <span className="chip avail"><span className="avail-dot" /> Available for work</span>
            </div>

            <div className="hero-cta">
              <button onClick={() => goto('projects')} className="btn btn-primary">
                <FaArrowRight /> View My Work
              </button>
              <a href="/resume.pdf" download="Syamala_Resume.pdf" className="btn btn-secondary">
                <FaDownload /> Download CV
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/Syamala4747" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="GitHub"><FaGithub /></a>
              <a href="https://linkedin.com/in/syamala4747" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="mailto:syamala4747@gmail.com" className="soc-btn" aria-label="Email"><FaEnvelope /></a>
            </div>
          </div>

          {/* ── Right ── */}
          <div className="hero-visual" data-reveal="right">
            <div className="photo-ring">
              <div className="photo-inner">
                <img src="/Photo.jpeg" alt="Naga Syamala Chintapalli" />
              </div>
            </div>

            {/* Floating stats card */}
            <div className="stats-card card">
              <p className="sc-name">Syamala Chintapalli</p>
              <p className="sc-role">Full Stack Developer</p>
              <div className="sc-stats">
                <div className="sc-stat"><span className="sc-num">3+</span><span className="sc-lbl">Projects</span></div>
                <div className="sc-divider" />
                <div className="sc-stat"><span className="sc-num">8.97</span><span className="sc-lbl">CGPA</span></div>
                <div className="sc-divider" />
                <div className="sc-stat"><span className="sc-num">3+</span><span className="sc-lbl">Roles</span></div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="float-badge fb1 card">
              <span className="fb-emoji">⚡</span>
              <span className="fb-text">MERN Stack</span>
            </div>
            <div className="float-badge fb2 card">
              <span className="fb-emoji">☕</span>
              <span className="fb-text">Spring Boot</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-dot" />
      </div>
    </section>
  );
};

export default Hero;