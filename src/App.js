import React, { createContext, useState, useEffect } from 'react';
import './App.css';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import About       from './components/About';
import Skills      from './components/Skills';
import Projects    from './components/Projects';
import WorkExp     from './components/WorkExp';
import Achievements from './components/Achievements';
import Contact     from './components/Contact';
import Footer      from './components/Footer';

export const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(p => p === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="App">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WorkExp />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;