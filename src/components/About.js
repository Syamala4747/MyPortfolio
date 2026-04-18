import React from 'react';
import { FaGraduationCap, FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';
import './About.css';

const About = () => {
  useScrollReveal();

  return (
    <section id="about" className="about">
      <div className="about-deco" aria-hidden="true">
        <div className="about-blob ab1" />
        <div className="about-blob ab2" />
      </div>

      <div className="container">
        <div data-reveal>
          <span className="section-label">About</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          {/* Who I am */}
          <div className="about-card card" data-reveal="left">
            <div className="about-card-head">
              <div className="about-card-icon"><FaRocket /></div>
              <h3>Who I Am</h3>
            </div>
            <p>
              I'm <strong>Naga Syamala Chintapalli</strong>, a passionate{' '}
              <strong>Full Stack Developer</strong> and Computer Science &amp; Design student at
              Sagi Rama Krishnam Raju Engineering College (CGPA: 8.97).
            </p>
            <p>
              I specialize in the <strong>MERN stack</strong> and{' '}
              <strong>Java Spring Boot</strong>, building scalable web applications and REST APIs.
              I enjoy crafting user-friendly interfaces paired with robust backend systems that
              solve real-world problems.
            </p>
            <p>
              I thrive in collaborative environments, love clean code, and am constantly
              learning new technologies to stay ahead in the industry.
            </p>

            <div className="highlights">
              <div className="highlight-item">
                <FaCode className="hi-icon" />
                <div>
                  <h4>Full Stack Developer</h4>
                  <p>MERN Stack · Spring Boot · REST APIs</p>
                </div>
              </div>
              <div className="highlight-item">
                <FaLightbulb className="hi-icon" />
                <div>
                  <h4>Continuous Learner</h4>
                  <p>Always exploring modern technologies</p>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="edu-card card" data-reveal="right">
            <div className="about-card-head">
              <div className="about-card-icon"><FaGraduationCap /></div>
              <h3>Education</h3>
            </div>

            <div className="edu-list">
              <div className="edu-item">
                <div className="edu-dot" />
                <div className="edu-body">
                  <div className="edu-row">
                    <h4>B.Tech – Computer Science &amp; Design</h4>
                    <span className="edu-year">2023 – 2027</span>
                  </div>
                  <p className="edu-school">Sagi Rama Krishnam Raju Engineering College (A)</p>
                  <p className="edu-loc">Bhimavaram, W.G.Dist, Andhra Pradesh</p>
                  <span className="edu-grade">CGPA: 8.97</span>
                </div>
              </div>

              <div className="edu-item">
                <div className="edu-dot" />
                <div className="edu-body">
                  <div className="edu-row">
                    <h4>Intermediate (MPC)</h4>
                    <span className="edu-year">2021 – 2023</span>
                  </div>
                  <p className="edu-school">Pragathi Junior College</p>
                  <p className="edu-loc">Tanuku, Andhra Pradesh</p>
                  <span className="edu-grade">96.6%</span>
                </div>
              </div>

              <div className="edu-item">
                <div className="edu-dot" />
                <div className="edu-body">
                  <div className="edu-row">
                    <h4>Montessori School</h4>
                  </div>
                  <span className="edu-grade">99%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;