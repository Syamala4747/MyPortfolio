import React from 'react';
import { FaCode, FaDatabase, FaServer, FaGlobe, FaCloud } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <FaCode />,
      skills: ["Java", "Python", "C", "JavaScript"],
      color: "#64748b"
    },
    {
      title: "Frontend Technologies",
      icon: <FaGlobe />,
      skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
      color: "#475569"
    },
    {
      title: "Backend Technologies",
      icon: <FaServer />,
      skills: ["Node.js", "Express.js", "RESTful APIs"],
      color: "#334155"
    },
    {
      title: "Databases",
      icon: <FaDatabase />,
      skills: ["MongoDB", "PostgreSQL", "MySQL"],
      color: "#1e293b"
    },
    {
      title: "Deployment & Tools",
      icon: <FaCloud />,
      skills: ["Vercel", "Render", "Netlify", "Git", "VS Code", "Postman"],
      color: "#0f172a"
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-category glass-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="category-header">
                <div
                  className="category-icon"
                  style={{ color: category.color }}
                >
                  {category.icon}
                </div>
                <h3 className="category-title">{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="skill-tag"
                    style={{
                      borderColor: `${category.color}40`,
                      '--hover-color': category.color,
                      animationDelay: `${(index * 0.15) + (skillIndex * 0.05)}s`
                    }}
                  >
                    {skill}
                  </div>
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