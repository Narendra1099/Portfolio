import React from 'react';


function About() {
  const skills = [
    "React.js",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "Web Development",
    "API Design",
    "Database Design",
    "MongoDB",
    "Express.js",
    "AWS",
    "Docker",
    "Git/GitHub",
    "UI/UX Design",
    "Problem Solving",
    "Team Leadership"
  ];

  return (
    <>
      <section className="about">
        <div className="about-header">
          <h2>ABOUT ME</h2>
        </div>

        <div className="about-container">
          <div className="about-text">
            <p>
              I'm a full-stack developer from the streets of Punjab who discovered the power of code. 
              By day, I'm a creative developer building amazing web experiences. By night, I'm debugging 
              production servers and wrestling with JavaScript frameworks.
            </p>
            <p>
              With great power comes great responsibility – and I take that seriously when it comes to 
              clean code, scalable architecture, and user-first design. I believe in building applications 
              that not only work flawlessly but also inspire and delight users.
            </p>
            <p>
              My journey through the multiverse of technology has equipped me with expertise in modern 
              web technologies, cloud infrastructure, and innovative problem-solving. I'm always ready to 
              tackle new challenges and push the boundaries of what's possible on the web.
            </p>
          </div>

          <div className="about-skills">
            <h3>CORE SKILLS</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-tag">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-timeline">
          <h3>ORIGIN STORY</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>Full-Stack Developer</h4>
                <p className="timeline-date">2026 - Present</p>
                <p>Leading web development initiatives and mentoring junior developers in cutting-edge technologies</p>
              </div>
            </div>
   
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>Little Bit Good Developer</h4>
                <p className="timeline-date">2025 - 2026</p>
                <p>Started career learning web fundamentals, JavaScript, and React in real-world projects</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>The Origin</h4>
                <p className="timeline-date">2024</p>
                <p>Bitten by the coding bug after taking my first coding course. Realized my true passion.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </>
  );
}

export default About;