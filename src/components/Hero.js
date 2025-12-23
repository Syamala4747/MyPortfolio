import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaDownload, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <span>👋 Hello, I'm</span>
            </div>

            <h1 className="hero-name">
              Naga Syamala
              <br />
              <span className="gradient-text">Chintapalli</span>
            </h1>

            <h2 className="hero-title">Full Stack Developer</h2>

            <p className="hero-description">
              Computer Science and Design student passionate about building real-world solutions
              with modern web technologies and the MERN stack. I love creating
              impactful digital experiences that solve real problems.
            </p>

            <div className="hero-info">
              <div className="info-item">
                <FaMapMarkerAlt />
                <span>Andhra Pradesh, India</span>
              </div>
              <div className="info-item">
                <FaPhone />
                <span>+91 7207476697</span>
              </div>
            </div>

            <div className="hero-buttons">
              <button onClick={scrollToProjects} className="btn btn-primary">
                <FaArrowRight /> View My Work
              </button>
              <a href="/resume.jpeg" download="Syamala_Resume.jpeg" className="btn btn-secondary">
                <FaDownload /> Download CV
              </a>
            </div>

            <div className="hero-social">
              <a href="https://github.com/Syamala4747" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
              </a>
              <a href="https://linkedin.com/in/syamala4747" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href="mailto:syamala4747@gmail.com" className="social-link">
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="profile-container">
              <div className="profile-card glass-card">
                <div className="profile-image">
                  <img src="/Photo.jpeg" alt="Syamala" />
                  <div className="profile-ring"></div>
                </div>
                <div className="profile-info">
                  <h3>Syamala</h3>
                  <p>Full Stack Developer</p>
                  <div className="status-indicator">
                    <div className="status-dot"></div>
                    <span>Available for work</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;