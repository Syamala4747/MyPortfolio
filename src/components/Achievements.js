import React from 'react';
import { FaTrophy, FaCertificate, FaUsers, FaLaptopCode, FaAward } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';
import './Achievements.css';

const items = [
  {
    icon: <FaCertificate />,
    type: 'Certification',
    color: '#6366f1',
    title: 'Java Foundation – Infosys Springboard',
    year: '2024',
    desc: 'Completed comprehensive Java programming covering OOP concepts, data structures, and real-world application development.',
  },
  {
    icon: <FaLaptopCode />,
    type: 'Bootcamp',
    color: '#8b5cf6',
    title: 'Amazon Future Engineer Bootcamp',
    year: '2025',
    desc: 'Intensive bootcamp by Navgurukul & Zuvy focusing on Python programming, AI fundamentals and problem-solving skills.',
  },
  {
    icon: <FaTrophy />,
    type: 'Hackathon',
    color: '#a78bfa',
    title: 'WEB TECH Hackathon',
    year: '2024',
    desc: 'Redesigned and built the college website under competitive conditions, demonstrating rapid UI/UX problem-solving skills.',
  },
  {
    icon: <FaUsers />,
    type: 'Leadership',
    color: '#6366f1',
    title: 'Student Volunteer – Amaravati Quantum Valley Hackathon 2025',
    year: '2025',
    desc: 'Served as student volunteer for the Semi Final round held at SRKR Engineering College, supporting event coordination.',
  },
  {
    icon: <FaAward />,
    type: 'Team Role',
    color: '#8b5cf6',
    title: 'Tech Team Member – Vedic Vision 2K25 Mega Tech Mela',
    year: '2025',
    desc: 'Active member of the technical team for Vedic Vision 2K25 Bootcamp & 24hr Hackathon at SRKR Engineering College.',
  },
];

const Achievements = () => {
  useScrollReveal();

  return (
    <section id="achievements" className="achievements">
      <div className="achievements-deco" aria-hidden="true">
        <div className="ach-blob ab1" />
        <div className="ach-blob ab2" />
      </div>

      <div className="container">
        <div data-reveal>
          <span className="section-label">Recognition</span>
          <h2 className="section-title">Certifications &amp; Achievements</h2>
          <p className="section-sub">Courses, hackathons, and leadership activities that shaped my growth.</p>
        </div>

        <div className="ach-grid">
          {items.map((item, i) => (
            <div
              className="ach-card card"
              key={i}
              data-reveal
              data-delay={String((i % 4) + 1)}
            >
              {/* Coloured left accent */}
              <div className="ach-accent" style={{ background: item.color }} />

              <div className="ach-top">
                <div className="ach-icon" style={{ background: `${item.color}18`, color: item.color }}>
                  {item.icon}
                </div>
                <div>
                  <span className="ach-type" style={{ color: item.color }}>{item.type}</span>
                  <span className="ach-year">{item.year}</span>
                </div>
              </div>
              <h3 className="ach-title">{item.title}</h3>
              <p className="ach-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
