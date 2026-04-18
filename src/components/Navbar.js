import React, { useState, useEffect, useContext } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { ThemeContext } from '../App';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',         id: 'home' },
  { label: 'About',        id: 'about' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Experience',   id: 'workexp' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact',      id: 'contact' },
];

const Navbar = () => {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="nav-inner">
          {/* Logo */}
          <button className="nav-logo" onClick={() => goto('home')}>
            <span>Syamala</span><span className="logo-dot" />
          </button>

          {/* Links */}
          <ul className={`nav-links${open ? ' open' : ''}`}>
            {NAV_LINKS.map(l => (
              <li key={l.id}>
                <button className="nav-link" onClick={() => goto(l.id)}>{l.label}</button>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="nav-right">
            <button
              className="theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <span className={`theme-track${theme === 'dark' ? ' dark' : ''}`}>
                <FaSun  className="t-icon sun"  />
                <FaMoon className="t-icon moon" />
                <span className="thumb" />
              </span>
            </button>

            <button
              className={`burger${open ? ' open' : ''}`}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;