import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <Home 
            onViewProjects={() => setCurrentPage('projects')}
            onGetInTouch={() => setCurrentPage('contact')}
          />
        );
      case 'projects':
        return <Projects />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home 
            onViewProjects={() => setCurrentPage('projects')}
            onGetInTouch={() => setCurrentPage('contact')}
          />
        );
    }
  };

  return (
    <div className="App">
      {/* Web background animation */}
      <div className="web-background"></div>
      
      {/* Cursor tracker */}
      <div 
        className="cursor-glow"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      ></div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">🕷️</span>
            <span className="logo-text">SPIDER PORTFOLIO</span>
          </div>
          <ul className="nav-menu">
            <li className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}>
              <button onClick={() => setCurrentPage('home')}>
                <span className="nav-text">HOME</span>
                <span className="nav-underline"></span>
              </button>
            </li>
            <li className={`nav-item ${currentPage === 'projects' ? 'active' : ''}`}>
              <button onClick={() => setCurrentPage('projects')}>
                <span className="nav-text">PROJECTS</span>
                <span className="nav-underline"></span>
              </button>
            </li>
            <li className={`nav-item ${currentPage === 'about' ? 'active' : ''}`}>
              <button onClick={() => setCurrentPage('about')}>
                <span className="nav-text">ABOUT</span>
                <span className="nav-underline"></span>
              </button>
            </li>
            <li className={`nav-item ${currentPage === 'contact' ? 'active' : ''}`}>
              <button onClick={() => setCurrentPage('contact')}>
                <span className="nav-text">CONTACT</span>
                <span className="nav-underline"></span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 Spider Portfolio. With great power comes great responsibility.</p>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon">
              <span>GitHub</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon">
              <span>LinkedIn</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon">
              <span>Twitter</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;