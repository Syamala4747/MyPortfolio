import React from 'react';
import {
  SiPython, SiJavascript, SiHtml5, SiCss3,
  SiReact, SiTailwindcss, SiNodedotjs, SiExpress,
  SiSpringboot, SiMongodb, SiPostgresql, SiMysql,
  SiGit, SiGithub, SiVisualstudiocode, SiPostman,
  SiVercel, SiNetlify,
} from 'react-icons/si';
import { DiJava } from 'react-icons/di';
import { FaCode, FaBolt, FaServer, FaGlobe } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';
import './Skills.css';

const categories = [
  {
    catIcon: <FaCode />,
    title: 'Languages',
    color: '#6366f1',
    skills: [
      { name: 'Java',       icon: <DiJava />,       color: '#f89820' },
      { name: 'Python',     icon: <SiPython />,     color: '#3776ab' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#f7df1e' },
      { name: 'C',          icon: <FaCode />,       color: '#6366f1' },
    ],
  },
  {
    catIcon: <FaGlobe />,
    title: 'Frontend',
    color: '#8b5cf6',
    skills: [
      { name: 'HTML5',       icon: <SiHtml5 />,       color: '#e34f26' },
      { name: 'CSS3',        icon: <SiCss3 />,        color: '#1572b6' },
      { name: 'React.js',    icon: <SiReact />,       color: '#61dafb' },
      { name: 'Tailwind CSS',icon: <SiTailwindcss />, color: '#06b6d4' },
    ],
  },
  {
    catIcon: <FaServer />,
    title: 'Backend',
    color: '#a78bfa',
    skills: [
      { name: 'Node.js',     icon: <SiNodedotjs />,   color: '#339933' },
      { name: 'Nest.js',   icon: <FaBolt />,        color: '#0b94f5ff' },

      { name: 'Express.js',  icon: <SiExpress />,     color: '#888' },
      { name: 'Spring Boot', icon: <SiSpringboot />,  color: '#6db33f' },
      { name: 'REST APIs',   icon: <FaBolt />,        color: '#f59e0b' },
    ],
  },
  {
    catIcon: <SiMongodb />,
    title: 'Databases',
    color: '#6366f1',
    skills: [
      { name: 'MongoDB',    icon: <SiMongodb />,    color: '#47a248' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169e1' },
      { name: 'MySQL',      icon: <SiMysql />,      color: '#4479a1' },
    ],
  },
  {
    catIcon: <SiGit />,
    title: 'Tools & Deployment',
    color: '#8b5cf6',
    skills: [
      { name: 'Git',       icon: <SiGit />,               color: '#f05032' },
      { name: 'GitHub',    icon: <SiGithub />,            color: '#888' },
      { name: 'VS Code',   icon: <SiVisualstudiocode />,  color: '#007acc' },
      { name: 'Postman',   icon: <SiPostman />,           color: '#ff6c37' },
      { name: 'Vercel',    icon: <SiVercel />,            color: '#888' },
      { name: 'Netlify',   icon: <SiNetlify />,           color: '#00c7b7' },
      { name: 'Render',    icon: <FaServer />,            color: '#46e3b7' },
    ],
  },
];

const Skills = () => {
  useScrollReveal();

  return (
    <section id="skills" className="skills">
      {/* Decorative background */}
      <div className="skills-bg-deco" aria-hidden="true">
        <div className="deco-circle c1" />
        <div className="deco-circle c2" />
      </div>

      <div className="container">
        <div className="section-head" data-reveal>
          <span className="section-label">Technical</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-sub">Technologies I've worked with across the full stack.</p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, i) => (
            <div
              className="skill-cat card"
              key={i}
              data-reveal
              data-delay={String(i + 1)}
            >
              {/* Category header */}
              <div className="skill-cat-head" style={{ '--cc': cat.color }}>
                <div className="cat-icon-wrap" style={{ background: `${cat.color}18`, color: cat.color }}>
                  {cat.catIcon}
                </div>
                <h3 className="skill-cat-title">{cat.title}</h3>
              </div>

              {/* Skill pills with icons */}
              <div className="skill-pills">
                {cat.skills.map((sk, si) => (
                  <span
                    key={si}
                    className="skill-pill"
                    style={{ '--hc': sk.color }}
                  >
                    <span className="skill-pill-icon" style={{ color: sk.color }}>
                      {sk.icon}
                    </span>
                    {sk.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;