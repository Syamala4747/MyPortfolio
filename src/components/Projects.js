import React from 'react';
import { FaExternalLinkAlt, FaGithub, FaCode, FaCalendarAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "SmartStay Hotel Booking",
      description: "A comprehensive hotel booking platform built with the MERN stack featuring user authentication, secure payment integration, and real-time booking management with Cloudinary integration.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
      demo: "https://smartstayhotelbooking.vercel.app/",
      github: "https://github.com/Syamala4747/SmartStayHotelBooking.git",
      date: "December 2024",
      featured: true
    },
    {
      title: "Expense Tracker",
      description: "A full-stack expense and income tracking application with secure user authentication, comprehensive financial management features, and clean UI with form validations.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      demo: "https://expense-tracker-delta-seven-83.vercel.app/",
      github: "https://github.com/Syamala4747/ExpenseTracker.git",
      date: "March 2024",
      featured: true
    },
    {
      title: "Vedic Vision 2K25",
      description: "Contributed to the development of a bootcamp and hackathon platform using MERN stack and Tailwind CSS. Implemented team voting system and role-based dashboards.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      demo: "http://vedicvision.co.in",
      github: "https://github.com/Syamala4747/vedic-vision.git",
      date: "August 2024",
      featured: false
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className={`project-card glass-card ${project.featured ? 'featured' : ''}`}>
              {project.featured && <div className="featured-badge">Featured</div>}
              
              <div className="project-icon">
                <FaCode />
              </div>
              
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-date">
                  <FaCalendarAlt />
                  <span>{project.date}</span>
                </div>
              </div>
              
              <p className="project-description">{project.description}</p>
              
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <FaExternalLinkAlt /> Live Demo
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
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