import React from 'react';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCircle } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';
import './WorkExp.css';

const jobs = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Bluconn',
    period: 'Jan 2026 – Jun 2026',
    location: 'Remote',
    status: 'current',
    points: [
      'Working on full-stack development using modern technologies.',
      'Contributing to building scalable web applications, REST APIs, and dashboards.',
      'Collaborating with the product team in an Agile development environment.',
    ],
    tech: ['React.js', 'Nest.js', 'REST APIs', 'MongoDB'],
  },
  {
    role: 'Full Stack Developer – Inventra',
    company: 'Infosys Project',
    period: 'Nov 2025 – Jan 2026',
    location: 'Academic / Industry Project',
    status: 'completed',
    points: [
      'Developed a smart inventory management system for real-time stock tracking, reducing manual errors and improving supply chain efficiency.',
      'Built backend services using Java Spring Boot with REST APIs for inventory management, authentication, and transactions.',
      'Implemented automated stock updates and low-stock alerts to enable accurate tracking and better decision-making.',
    ],
    tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
  },
  {
    role: 'Tech Team Member – Vedic Vision 2K25',
    company: 'SRKR Engineering College',
    period: 'August 2024',
    location: 'Bhimavaram, AP',
    status: 'completed',
    points: [
      'Contributed to the development of a Bootcamp & Hackathon platform using MERN stack and Tailwind CSS.',
      'Implemented team voting system and role-based dashboards for 300+ users.',
      'Ensured smooth deployment and improved usability across the platform.',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
  },
];

const WorkExp = () => {
  useScrollReveal();

  return (
    <section id="workexp" className="workexp">
      <div className="we-deco" aria-hidden="true">
        <div className="we-blob wb1" />
        <div className="we-blob wb2" />
      </div>

      <div className="container">
        <div data-reveal>
          <span className="section-label">Professional</span>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-sub">Real-world roles and projects I have contributed to.</p>
        </div>

        <div className="timeline">
          {jobs.map((job, i) => (
            <div className="tl-item" key={i} data-reveal data-delay={String(i + 1)}>
              {/* Left track */}
              <div className="tl-track">
                <div className={`tl-dot${job.status === 'current' ? ' current' : ''}`}>
                  <FaBriefcase />
                </div>
                {i < jobs.length - 1 && <div className="tl-line" />}
              </div>

              {/* Card */}
              <div className="tl-card card">
                {job.status === 'current' && (
                  <span className="badge-current">
                    <FaCircle className="blink" /> Currently Working
                  </span>
                )}
                <div className="tl-head">
                  <div>
                    <h3 className="tl-role">{job.role}</h3>
                    <p className="tl-company">{job.company}</p>
                  </div>
                  <div className="tl-meta">
                    <span className="tl-meta-chip"><FaCalendarAlt />{job.period}</span>
                    <span className="tl-meta-chip"><FaMapMarkerAlt />{job.location}</span>
                  </div>
                </div>

                <ul className="tl-points">
                  {job.points.map((pt, pi) => <li key={pi}>{pt}</li>)}
                </ul>

                <div className="tl-tags">
                  {job.tech.map((t, ti) => <span key={ti} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExp;
