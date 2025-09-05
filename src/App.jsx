
import './App.css';

function App() {
  return (
    <div className="portfolio-root">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-gradient" />
        <div className="hero-content">
          <h1 className="hero-name">Spurthi H Pujar</h1>
          <h2 className="hero-tagline">CSE (Data Science) Engineering Student | Aspiring Data Scientist & Data Engineer</h2>
          <p className="hero-intro">I’m passionate about frontend development, machine learning, and data analysis. I love exploring new technologies and contributing to impactful solutions.</p>
          <div className="hero-buttons">
            <button className="btn btn-gradient" title="Resume coming soon" disabled style={{opacity:0.7, cursor:'not-allowed'}}>View Resume</button>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="about-section section">
        <h2>About Me</h2>
        <p>
          I am a CSE (Data Science) engineering student in my 3rd year at Acharya Institute of Technology, Bengaluru. Skilled in frontend development, exploring machine learning, and experienced in data analysis with tools like Excel, Tabulae, and SQL. I code mainly in Python and Java, and I’m always enthusiastic to learn and contribute to new tech.
        </p>
      </section>

      {/* Education */}
      <section className="education-section section">
        <h2>Education</h2>
        <div className="education-card">
          <strong>B.E. in Computer Science (Data Science)</strong><br />
          Acharya Institute of Technology, Bengaluru (Expected 2027)
        </div>
      </section>

      {/* Projects / Work Experience */}
      <section className="projects-section section">
        <h2>Work Experience / Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>Bus Reservation System</h3>
            <p>Built a DBMS-based Bus Reservation System using Python and MySQL with features like booking, searching, and ticket management.</p>
          </div>
          <div className="project-card">
            <h3>Ride-Booking App (Hackathon Project)</h3>
            <p>Contributed to a project inspired by Namma Yatri during the Great Bengaluru Hackathon 2025, adding unique features to improve ride booking efficiency.</p>
          </div>
          <div className="project-card">
            <h3>GUI Calculator & To-Do List App</h3>
            <p>Developed Python GUI applications with Tkinter to strengthen problem-solving and UI design skills.</p>
          </div>
          <div className="project-card">
            <h3>Data Analysis Projects</h3>
            <p>Analyzed datasets using Python, Excel, and visualization libraries, uncovering insights to support decision-making.</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skills-section section">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <span role="img" aria-label="Python">🐍</span>
            <span>Python</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="Java">☕</span>
            <span>Java</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="SQL">🗄️</span>
            <span>SQL</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="Excel">📊</span>
            <span>Excel</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="Tabulae">📑</span>
            <span>Tabulae</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="VS Code">🖥️</span>
            <span>VS Code</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="GitHub">🐙</span>
            <span>GitHub</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="Data Analysis">📈</span>
            <span>Data Analysis</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="Frontend">🎨</span>
            <span>Frontend Development</span>
          </div>
          <div className="skill-card">
            <span role="img" aria-label="ML">🤖</span>
            <span>Machine Learning (Exploring)</span>
          </div>
        </div>
      </section>

      {/* Achievements & Certifications */}
      <section className="achievements-section section">
        <h2>Achievements & Certifications</h2>
        <ul>
          <li>Participant, Great Bengaluru Hackathon 2025 (24 hrs)</li>
          <li>Attended RISE 2025 at IIIT Bangalore</li>
          <li>Attended Bengaluru Tech Summit</li>
          <li>NPTEL NLP Certification, IIT Kanpur</li>
          <li>Data Analytics Job Simulation, Deloitte</li>
        </ul>
      </section>

      {/* Interests */}
      <section className="interests-section section">
        <h2>Interests</h2>
        <p>Enthusiastic about learning new technologies and contributing to innovative projects.</p>
      </section>

      {/* Contact */}
      <section className="contact-section section" id="contact">
        <h2>Contact</h2>
        <div className="contact-links">
          <a href="mailto:spurthi019@gmail.com">📧 spurthi019@gmail.com</a>
          <a href="https://www.linkedin.com/in/spurthi-pujar-495021295" target="_blank" rel="noopener noreferrer">🔗 LinkedIn</a>
          <a href="https://github.com/Spurthi-019" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>© {new Date().getFullYear()} Spurthi H Pujar</div>
      </footer>
    </div>
  );
}

export default App;
