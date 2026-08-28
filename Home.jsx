import React, { useState } from 'react';


function Home({ onViewProjects, onGetInTouch }) {
  const [showCertificates, setShowCertificates] = useState(false);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">NARENDRA KUMAR</h1>
          <p className="hero-subtitle">Full Stack Developer | Creative Coder</p>
          <p className="hero-description">
            Just your friendly neighborhood developer, swinging through the multiverse of code. Crafting amazing web experiences with speed, precision, and a little bit of web-slinging magic. With great code comes great responsibility.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={onViewProjects}>
              View My Projects
            </button>
            <button className="btn btn-secondary" onClick={onGetInTouch}>
              Get In Touch
            </button>
            <a href="/Narendra-Kumar-CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Download CV
            </a>
            
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <button 
                className="btn btn-primary"
                onClick={() => setShowCertificates(!showCertificates)}
              >
                📜 Certifications
              </button>
              
              {showCertificates && (
                <div className="certificates-dropdown">
                  <a href="/Certificate1.pdf" target="_blank" rel="noopener noreferrer" className="cert-item">
                    📄 Certificate 1
                  </a>
                  <a href="/Certificate2.pdf" target="_blank" rel="noopener noreferrer" className="cert-item">
                    📄 Certificate 2
                  </a>
                  <a href="/Certificate3.pdf" target="_blank" rel="noopener noreferrer" className="cert-item">
                    📄 Certificate 3
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-container">
            <img src="/profile.jpg" alt="Narendra Kumar" style={{ width: '80%', height: '80%', borderRadius: '20px', objectFit: 'cover' }} />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;