import React, { useState } from 'react';


function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Soil Moisture Measurement & Watering System",
      description: "IoT-based automated irrigation system that measures soil moisture levels and controls water delivery. Features real-time monitoring, mobile app control, and predictive watering based on weather data.",
      category: "IoT Project",
      role: "Full Stack Developer",
      year: "2024",
      tech: ["Arduino", "IoT", "React", "Node.js", "MongoDB", "Sensors"],
      image: "/soil-moisture.jpg",
      caseStudy: {
        problem: "Farmers waste water through manual irrigation and often miss optimal watering times, leading to crop damage or water wastage.",
        solution: "Developed an IoT system with soil moisture sensors that automatically triggers watering when soil moisture drops below a threshold. The system also provides real-time data visualization and predictive watering schedules.",
        features: [
          "Real-time soil moisture monitoring",
          "Automatic water valve control",
          "Mobile app for remote monitoring",
          "Weather-based prediction",
          "Data analytics dashboard",
          "SMS/Email alerts"
        ],
        results: "Reduced water usage by 40%, improved crop yield by 25%, and saved farmers 30% on irrigation costs.",
        challenges: "Sensor calibration in different soil types, power management for outdoor devices.",
        future: "AI-based predictive watering, multi-zone irrigation control, drone integration for large farms."
      }
    },
    {
      id: 2,
      title: "Fake News Detection Web",
      description: "Advanced machine learning web application that detects and classifies fake news articles. Analyzes text patterns, source credibility, and uses NLP algorithms to provide accuracy scores and fact-checking insights.",
      category: "AI/ML",
      role: "Full Stack Developer",
      year: "2024",
      tech: ["Python", "TensorFlow", "React", "Flask", "NLP", "Machine Learning"],
      image: "/fake-news.jpg",
      caseStudy: {
        problem: "Misinformation spreads rapidly on social media, deceiving millions of users and influencing public opinion based on false information.",
        solution: "Built an ML model trained on 50,000+ news articles that analyzes linguistic patterns, source reliability, and article metadata to detect fake news with 94% accuracy.",
        features: [
          "Real-time news analysis",
          "Accuracy score (0-100%)",
          "Source credibility rating",
          "Linguistic pattern detection",
          "Browser extension for quick check",
          "Detailed explanation of verdict"
        ],
        results: "Deployed on platform used by 10,000+ users, correctly identified 94% of fake news articles, preventing spread of misinformation.",
        challenges: "Handling new writing styles, dealing with satirical content, continuously updating training data.",
        future: "Multi-language support, video content detection, social media integration, real-time news stream analysis."
      }
    }
  ];

  return (
    <>
      <section className="projects">
        <div className="projects-header">
          <h2>PROJECT PORTFOLIO</h2>
          <p>Showcasing my innovative projects and technical expertise</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <img 
                src={project.image} 
                alt={project.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-meta">
                  <span className="role">{project.role}</span>
                  <span className="year">{project.year}</span>
                </div>
                <div style={{ marginTop: '15px' }}>
                  <div style={{ 
                    display: 'flex', 
                    gap: '8px', 
                    flexWrap: 'wrap',
                    fontSize: '12px',
                    color: 'var(--accent-cyan)'
                  }}>
                    {project.tech.map((tech, idx) => (
                      <span key={idx} style={{
                        padding: '4px 10px',
                        background: 'rgba(0, 217, 255, 0.1)',
                        borderRadius: '4px',
                        border: '1px solid var(--accent-cyan)'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <button 
                  className="btn btn-link" 
                  style={{ marginTop: '20px', padding: 0 }}
                  onClick={() => setSelectedProject(project)}
                >
                  View Case Study →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Popup */}
        {selectedProject && (
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '20px'
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div 
              style={{
                background: 'linear-gradient(135deg, rgba(227, 25, 55, 0.05), rgba(0, 102, 204, 0.05))',
                border: '2px solid rgba(227, 25, 55, 0.3)',
                borderRadius: '15px',
                padding: '40px',
                maxWidth: '700px',
                maxHeight: '90vh',
                overflowY: 'auto',
                color: '#ffffff',
                backdropFilter: 'blur(10px)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'var(--primary-red)',
                  border: 'none',
                  color: 'white',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>

              <h2 style={{ color: 'var(--primary-red)', marginBottom: '20px', fontSize: '28px' }}>
                {selectedProject.title}
              </h2>

              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '10px' }}>📌 Problem</h3>
                <p style={{ lineHeight: '1.6', color: '#b0b8c1' }}>
                  {selectedProject.caseStudy.problem}
                </p>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '10px' }}>💡 Solution</h3>
                <p style={{ lineHeight: '1.6', color: '#b0b8c1' }}>
                  {selectedProject.caseStudy.solution}
                </p>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '10px' }}>✨ Key Features</h3>
                <ul style={{ lineHeight: '1.8', color: '#b0b8c1', paddingLeft: '20px' }}>
                  {selectedProject.caseStudy.features.map((feature, idx) => (
                    <li key={idx}>✅ {feature}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '10px' }}>🎯 Results</h3>
                <p style={{ lineHeight: '1.6', color: '#b0b8c1' }}>
                  {selectedProject.caseStudy.results}
                </p>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '10px' }}>⚡ Challenges</h3>
                <p style={{ lineHeight: '1.6', color: '#b0b8c1' }}>
                  {selectedProject.caseStudy.challenges}
                </p>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '10px' }}>🚀 Future Improvements</h3>
                <p style={{ lineHeight: '1.6', color: '#b0b8c1' }}>
                  {selectedProject.caseStudy.future}
                </p>
              </div>

              <div style={{ 
                marginTop: '30px', 
                paddingTop: '20px', 
                borderTop: '1px solid rgba(227, 25, 55, 0.3)',
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap'
              }}>
                <span style={{ background: 'var(--primary-red)', padding: '8px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                  {selectedProject.category}
                </span>
                <span style={{ background: 'var(--primary-blue)', padding: '8px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                  {selectedProject.year}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>
      
    </>
  );
}

export default Projects;