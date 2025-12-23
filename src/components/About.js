import React from 'react';
import { FaGraduationCap, FaCode, FaUsers, FaLightbulb, FaRocket } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-left">
            <div className="about-card glass-card">
              <div className="about-header">
                <FaRocket className="about-icon" />
                <h3>Who I Am</h3>
              </div>
              
              <p>
                Enthusiastic Computer Science student with strong MERN stack and backend development skills. 
                I'm passionate about learning emerging technologies and building impactful software solutions 
                that solve real-world problems.
              </p>
              <p>
                Currently pursuing my Bachelor's in Computer Science and Design with a focus on collaborative 
                teamwork, effective communication, and technical presentation skills.
              </p>
              
              <div className="highlights">
                <div className="highlight-item">
                  <FaCode className="highlight-icon" />
                  <div>
                    <h4>Problem Solver</h4>
                    <p>Love tackling complex challenges</p>
                  </div>
                </div>
                
                <div className="highlight-item">
                  <FaLightbulb className="highlight-icon" />
                  <div>
                    <h4>Continuous Learner</h4>
                    <p>Always exploring new technologies</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="education-card glass-card">
              <div className="education-header">
                <FaGraduationCap className="education-icon" />
                <h3>Education Journey</h3>
              </div>
              
              <div className="education-timeline">
                <div className="education-item">
                  <div className="education-dot"></div>
                  <div className="education-content">
                    <div className="education-meta">
                      <h4>Bachelor of Technology</h4>
                      <span className="year">2023 - 2027</span>
                    </div>
                    <p className="course">Computer Science and Design</p>
                    <p className="college">Sagi Rama Krishnam Raju Engineering College (A)</p>
                    <div className="grade">CGPA: 8.97</div>
                  </div>
                </div>

                <div className="education-item">
                  <div className="education-dot"></div>
                  <div className="education-content">
                    <div className="education-meta">
                      <h4>Intermediate (MPC)</h4>
                      <span className="year">2021 - 2023</span>
                    </div>
                    <p className="college">Pragathi Junior College</p>
                    <div className="grade">96.6%</div>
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

export default About;