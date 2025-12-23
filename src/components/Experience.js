import React from 'react';
import { FaTrophy, FaCode, FaUsers, FaAward, FaCertificate, FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: "Programming using Java - Infosys Springboard",
      type: "Certification",
      year: "2024",
      icon: <FaCertificate />,
      description: "Completed comprehensive Java programming course covering OOP concepts and application development.",
      color: "#00d4ff"
    },
    {
      title: "Amazon Future Engineer Bootcamp",
      type: "Bootcamp",
      year: "2025",
      icon: <FaCode />,
      description: "Intensive bootcamp by Nagarrukul & Zuvy focusing on Python programming and AI fundamentals.",
      color: "#5b21b6"
    },
    {
      title: "WEB TECH Hackathon",
      type: "Hackathon",
      year: "2024",
      icon: <FaTrophy />,
      description: "Redesigned college website in competitive environment, demonstrating problem-solving skills.",
      color: "#7c3aed"
    },
    {
      title: "Student Volunteer - Amaravati Quantum Valley Hackathon 2025",
      type: "Leadership",
      year: "2025",
      icon: <FaUsers />,
      description: "Served as student volunteer for Semi Final at SRKR Engineering College.",
      color: "#22c55e"
    },
    {
      title: "Tech Team Member - Vedic Vision 2K25",
      type: "Team Role",
      year: "2025",
      icon: <FaAward />,
      description: "Active member of technical team for Mega Tech Meta Bootcamp & 24hr Hackathon.",
      color: "#f59e0b"
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience & Achievements</h2>
        
        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="experience-card glass-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="exp-header">
                <div 
                  className="exp-icon"
                  style={{ color: exp.color }}
                >
                  {exp.icon}
                </div>
                <div className="exp-meta">
                  <span 
                    className="exp-type"
                    style={{ backgroundColor: exp.color }}
                  >
                    {exp.type}
                  </span>
                  <div className="exp-year">
                    <FaCalendarAlt />
                    <span>{exp.year}</span>
                  </div>
                </div>
              </div>
              
              <h3 className="exp-title">{exp.title}</h3>
              <p className="exp-description">{exp.description}</p>
              
              <div className="exp-glow" style={{ backgroundColor: `${exp.color}20` }}></div>
            </div>
          ))}
        </div>

        <div className="experience-stats">
          <div className="stat-card glass-card">
            <div className="stat-number">5+</div>
            <div className="stat-label">Achievements</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-number">3+</div>
            <div className="stat-label">Hackathons</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-number">2+</div>
            <div className="stat-label">Bootcamps</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-number">Multiple</div>
            <div className="stat-label">Certifications</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;