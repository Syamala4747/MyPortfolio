import React from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const contactMethods = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "syamala4747@gmail.com",
      link: "mailto:syamala4747@gmail.com?subject=Hello%20Syamala&body=Hi%20Syamala,%0A%0AI%20would%20like%20to%20connect%20with%20you.",
      color: "#64748b"
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+91 7207476697",
      link: "tel:+917207476697",
      color: "#475569"
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      value: "Connect with me",
      link: "https://linkedin.com/in/syamala4747",
      color: "#334155"
    },
    {
      icon: <FaGithub />,
      label: "GitHub",
      value: "View my code",
      link: "https://github.com/Syamala4747",
      color: "#1e293b"
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Let's Connect</h2>
        
        <div className="contact-content">
          <div className="contact-intro">
            <div className="intro-card glass-card">
              <FaPaperPlane className="intro-icon" />
              <h3>Ready to collaborate?</h3>
              <p>
                I'm always open to discussing new opportunities, interesting projects, 
                or just having a chat about technology. Let's build something amazing together!
              </p>
              
              <div className="location-info">
                <FaMapMarkerAlt />
                <span>Based in Andhra Pradesh, India</span>
              </div>
            </div>
          </div>
          
          <div className="contact-methods">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : '_self'}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                className="contact-method glass-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className="method-icon"
                  style={{ color: method.color }}
                >
                  {method.icon}
                </div>
                <div className="method-content">
                  <h4>{method.label}</h4>
                  <p>{method.value}</p>
                </div>
                <div className="method-arrow">→</div>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-cta">
          <div className="cta-card glass-card">
            <h3>Let's start a conversation</h3>
            <p>Feel free to reach out through any of the channels above. </p>
            <a href="mailto:syamala4747@gmail.com?subject=Hello%20Syamala&body=Hi%20Syamala,%0A%0AI%20would%20like%20to%20connect%20with%20you." className="btn btn-primary">
              <FaEnvelope /> Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;