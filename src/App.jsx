import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);
  const roles = [
  "Java Full Stack Developer",
  "Backend Developer",
  "React Developer",
  "Machine Learning Enthusiast"
];

const [roleIndex, setRoleIndex] = useState(0);
const [displayText, setDisplayText] = useState("");

useEffect(() => {
  const currentRole = roles[roleIndex];
  let index = 0;

  const typing = setInterval(() => {
    setDisplayText(currentRole.substring(0, index + 1));
    index++;

    if (index === currentRole.length) {
      clearInterval(typing);

      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1800);
    }
  }, 100);

  return () => clearInterval(typing);
}, [roleIndex]);
  return (
    <div className={`portfolio ${theme}-theme`}>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Portfolio<span>.</span></h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-actions">
          <a href="#contact" className="nav-btn">Let's Talk</a>
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={theme === 'light'}
            onClick={() => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')}
          >
            Appearance
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Ayush Kushwaha</span>
          </h1>

          <h2 className="typing-role">
  {displayText}<span className="cursor">|</span>
</h2>

          <p className="hero-description">
            I build modern, responsive and user-friendly web applications.
            Passionate about Java, Spring Boot, React and problem solving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">Explore My Work</a>
            <a href="#contact" className="secondary-btn">Contact Me</a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/ayush-kushwaha-056181323/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
<div className="hero-image">
  <div className="image-circle">
    <img
      src="/profile.jpeg"
      alt="Ayush Kushwaha"
    />
  </div>
</div>
       
      </section>

      {/* About Section */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-container">

          <div className="about-card">
            <h3>Who I Am</h3>

            <p>
              Hello! I'm Ayush Kushwaha, an aspiring Java Full Stack
              Developer passionate about building modern web applications.
              I enjoy learning new technologies and developing practical
              solutions through programming.
            </p>

            <p>
              My interests include Java development, backend engineering,
              frontend development, database management and problem solving.
            </p>

            <a href="/resume.pdf" className="primary-btn" download>
              Download Resume
            </a>
          </div>

          <div className="about-details">

            <div className="detail-card">
              <span>🎓</span>
              <div>
                <h4>Education</h4>
                <p>B.Tech – SRM Institute of Science and Technology</p>
              </div>
            </div>

            <div className="detail-card">
              <span>💻</span>
              <div>
                <h4>Specialization</h4>
                <p>Java Full Stack Development</p>
              </div>
            </div>

            <div className="detail-card">
              <span>🚀</span>
              <div>
                <h4>Interests</h4>
                <p>Web Development, Backend Development and AI/ML</p>
              </div>
            </div>

            <div className="detail-card">
              <span>📍</span>
              <div>
                <h4>Location</h4>
                <p>India</p>
              </div>
            </div>

          </div>
        </div>
      </section>
            {/* Skills Section */}
      <section className="skills-section" id="skills">

        <div className="section-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="skills-container">

          <div className="skill-card">
            <div className="skill-icon">☕</div>
            <h3>Java</h3>
            <p>Core Java, OOPs, Collections, Exception Handling</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌱</div>
            <h3>Spring Boot</h3>
            <p>Spring Boot, REST APIs, Spring MVC</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚛️</div>
            <h3>React.js</h3>
            <p>Components, Hooks, Props, State Management</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <h3>HTML & CSS</h3>
            <p>Responsive Design, Flexbox, Grid, Animations</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚡</div>
            <h3>JavaScript</h3>
            <p>ES6+, DOM Manipulation, Async JavaScript</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🗄️</div>
            <h3>MySQL</h3>
            <p>SQL Queries, Joins, Database Management</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔧</div>
            <h3>Git & GitHub</h3>
            <p>Version Control, Repository Management</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🧠</div>
            <h3>Machine Learning</h3>
            <p>Python, Scikit-learn, Model Training</p>
          </div>

        </div>

      </section>
      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p>WHAT I HAVE BUILT</p>
          <h2>My <span>Projects</span></h2>
        </div>

        <div className="projects-container">
          <div className="project-card">
            <div className="project-icon">&#128663;</div>
            <h3>Used Car Price Prediction</h3>
            <p>
              Developed a machine learning model to predict used car resale
              prices. The project includes data preprocessing, LASSO feature
              selection, and regression algorithms.
            </p>
            <div className="project-tech">
              <span>Python</span>
              <span>Pandas</span>
              <span>NumPy</span>
              <span>Scikit-learn</span>
              <span>Machine Learning</span>
            </div>
            <a
              href="https://github.com/Ayushkushwaha1611/Used-Car-Price-Prediction"
              target="_blank"
              rel="noreferrer"
              className="project-btn"
            >
              View on GitHub &rarr;
            </a>
          </div>

          <div className="project-card">
            <div className="project-icon">&#128722;</div>
            <h3>Subscription-Based E-Commerce</h3>
            <p>
              A full-stack e-commerce platform with subscription plans,
              product management, user authentication, and order management.
            </p>
            <div className="project-tech">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>React</span>
              <span>MySQL</span>
            </div>
            <a href="#" className="project-btn">
              Coming Soon &rarr;
            </a>
          </div>
        </div>
      </section>
      {/* CONTACT SECTION */}

<section className="contact-section" id="contact">

  <div className="section-heading">
    <p>GET IN TOUCH</p>
    <h2>Contact <span>Me</span></h2>
  </div>

  <div className="contact-container">

    <div className="contact-info">

      <h3>Let's Connect</h3>

      <p>
        I'm always open to discussing new opportunities,
        projects, and collaborations. Feel free to contact me.
      </p>

      <div className="contact-item">
        <span>📧</span>
        <div>
          <h4>Email</h4>
          <a href="mailto:ayushofficial1611@gmail.com">
            ayushofficial1611@gmail.com
          </a>
        </div>
      </div>

      <div className="contact-item">
        <span>💼</span>
        <div>
          <h4>LinkedIn</h4>
          <a
            href="https://www.linkedin.com/in/ayush-kushwaha-056181323"
            target="_blank"
            rel="noreferrer"
          >
            Visit My LinkedIn
          </a>
        </div>
      </div>

      <div className="contact-item">
        <span>🐙</span>
        <div>
          <h4>GitHub</h4>
          <a
            href="https://github.com/Ayushkushwaha1611"
            target="_blank"
            rel="noreferrer"
          >
            Visit My GitHub
          </a>
        </div>
      </div>

    </div>

    <div className="contact-form">

      <h3>Send Me a Message</h3>

      <form onSubmit={(e) => {
        e.preventDefault();
        window.location.href = "mailto:ayushofficial1611@gmail.com";
      }}>

        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          required
        />

        <input
          type="text"
          placeholder="Subject"
          required
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          required
        ></textarea>

        <button type="submit" className="primary-btn">
          Send Message →
        </button>

      </form>

    </div>

  </div>

</section>
{/* FOOTER SECTION */}

<footer className="footer">

  <div className="footer-container">

    <div className="footer-about">
      <h2>Ayush<span>.</span></h2>
      <p>Java Full Stack Developer</p>
      <p>Building modern web applications with passion and creativity.</p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-social">
      <h3>Connect With Me</h3>

      <a href="https://github.com/Ayushkushwaha1611"
         target="_blank" rel="noreferrer">
        GitHub
      </a>

      <a href="https://www.linkedin.com/in/ayush-kushwaha-056181323"
         target="_blank" rel="noreferrer">
        LinkedIn
      </a>

      <a href="mailto:ayushofficial1611@gmail.com">
        Email
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Ayush Kushwaha. All Rights Reserved.</p>
    <p>Designed & Developed by Ayush ❤️</p>
  </div>

</footer>
<button
  className="back-to-top"
  onClick={() => window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })}
  aria-label="Back to top"
>
  ↑
</button>
    </div>
  );
}

export default App;