import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';
import './Projects.css';

const projects = [
  {
    title: 'SmartStay Hotel Booking',
    desc: 'Full-stack hotel booking platform with user authentication, secure payment integration, real-time booking management, and Cloudinary-based image uploads.',
    tech: ['React.js', 'Nest.js', 'PostgreSQL'],
    demo: 'https://smartstayhotelbooking.vercel.app/',
    github: 'https://github.com/Syamala4747/SmartStayHotelBooking.git',
    date: 'November 2025',
    color: '#6366f1',
  },
  {
    title: 'Expense Tracker',
    desc: 'Full-stack expense & income tracker with JWT authentication, CRUD operations, Cloudinary profile photos, and clean form validations. Deployed on Vercel.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary'],
    demo: 'https://expense-tracker-delta-seven-83.vercel.app/',
    github: 'https://github.com/Syamala4747/ExpenseTracker.git',
    date: 'March 2025',
    color: '#8b5cf6',
  },
  {
    title: 'To Do List',
    desc: 'Clean and intuitive task management app with full CRUD functionality — create, update, and delete tasks with a responsive, user-friendly interface. Deployed on Render.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    demo: 'https://todolist-client-kic3.onrender.com/tasks',
    github: 'https://github.com/Syamala4747/ToDoList',
    date: 'November 2024',
    color: '#a78bfa',
  },
];

const Projects = () => {
  useScrollReveal();

  return (
    <section id="projects" className="projects">
      <div className="projects-deco" aria-hidden="true">
        <div className="pd-blob pd1" />
        <div className="pd-blob pd2" />
      </div>

      <div className="container">
        <div data-reveal>
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            Full-stack applications built end-to-end — from database design to deployment.
          </p>
        </div>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <div
              className="proj-card card"
              key={i}
              data-reveal
              data-delay={String(i + 1)}
            >
              {/* Coloured top stripe */}
              <div className="proj-stripe" style={{ background: p.color }} />

              {/* Icon + date */}
              <div className="proj-meta-top">
                <div className="proj-icon" style={{ background: `${p.color}18`, color: p.color }}>
                  <FaCode />
                </div>
                <span className="proj-date">{p.date}</span>
              </div>

              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-desc">{p.desc}</p>

              <div className="proj-tags">
                {p.tech.map((t, ti) => (
                  <span key={ti} className="proj-tag" style={{ '--tc': p.color }}>{t}</span>
                ))}
              </div>

              {/* Prominent action buttons */}
              <div className="proj-actions">
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-demo-btn"
                  style={{ background: `linear-gradient(135deg, ${p.color}, #8b5cf6)` }}
                >
                  <FaExternalLinkAlt /> View Live Demo
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-gh-btn"
                >
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;