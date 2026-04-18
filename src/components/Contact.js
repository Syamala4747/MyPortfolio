import React from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

const methods = [
  { icon: <FaEnvelope />, label: 'Email', value: 'syamala4747@gmail.com', link: 'mailto:syamala4747@gmail.com' },
  { icon: <FaPhone />,   label: 'Phone', value: '+91 7207476697',        link: 'tel:+917207476697' },
  { icon: <FaLinkedin />,label: 'LinkedIn', value: 'Syamala4747',        link: 'https://linkedin.com/in/syamala4747' },
  { icon: <FaGithub />,  label: 'GitHub',   value: 'Syamala4747',        link: 'https://github.com/Syamala4747' },
];

const Contact = () => (
  <section id="contact" className="contact">
    <div className="container">
      <span className="section-label">Get In Touch</span>
      <h2 className="section-title">Let's Connect</h2>
      <p className="section-sub">
        Open to opportunities, collaborations, and interesting conversations. Feel free to reach out!
      </p>

      <div className="contact-grid">
        {methods.map((m, i) => (
          <a
            key={i}
            href={m.link}
            target={m.link.startsWith('http') ? '_blank' : undefined}
            rel={m.link.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="contact-card card"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="contact-icon">{m.icon}</div>
            <div>
              <p className="contact-label">{m.label}</p>
              <p className="contact-value">{m.value}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="contact-location">
        <FaMapMarkerAlt />
        <span>Bhimavaram, W.G.Dist, Andhra Pradesh, India</span>
      </div>
    </div>
  </section>
);

export default Contact;