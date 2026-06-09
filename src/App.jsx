import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./App.css";

function App() {
   useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <>
      <nav className="navbar">
        <div className="logo">HR</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#education">Education</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="content">
          <h3>👋 Hello, I'm</h3>
             <img
     src="/photo 2.jpg"
      alt="Himanshu Ranjan"
      className="profile-pic"
    />


          <h1 className="title">Himanshu Ranjan</h1>

          <h2 className="typing">
            Java Developer | React Developer | Flask Developer
          </h2>
          <h4 className="location">
  📍 Gujarat, India
</h4>

          <p>
            Passionate developer skilled in Java, React, Flask, HTML and CSS.
            Currently pursuing B.Tech at Parul University.
          </p>

          <button>Hire Me</button>
<div className="social-icons">
  <a
    href="https://github.com/himanshu311206"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/himanshu-ranjan-879b733b8"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin />
  </a>

  <a href="mailto:ranjandipanshu80@gmail.com">
    <FaEnvelope />
  </a>
</div>
         
        </div>
      </section>

      {/* About Section */}
   <section
  id="about"
  className="about"
  data-aos="fade-up"
>
  <h2>About Me</h2>

  <p>
    Hi, I'm Himanshu Ranjan, a Software Developer and B.Tech student at
    Parul University. I enjoy building web applications using Java,
    React, Flask, HTML and CSS.
  </p>
</section>
<section className="stats">
  <div>
    <h1>10+</h1>
    <p>Projects</p>
  </div>

  <div>
    <h1>5+</h1>
    <p>Technologies</p>
  </div>

  <div>
    <h1>100+</h1>
    <p>DSA Problems</p>
  </div>
</section>

      {/* Skills Section */}
    <section
  id="skills"
  className="skills"
  data-aos="fade-right"
>
        <h2>My Skills</h2>

        <div className="skills-container">
          <div className="skill-card">Java</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Flask</div>
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Projects</h2>

        <div className="project-container">
          <div className="project-card">
            <h3>Carbon Tracker</h3>
            <p>
              A web application to track and analyze carbon emissions.
            </p>
          </div>

          <div className="project-card">
            <h3>Video Call App</h3>
            <p>
              Real-time video calling application using modern web technologies.
            </p>
          </div>

          <div className="project-card">
            <h3>Crop Detection System</h3>
            <p>
              Smart agriculture project for crop detection and monitoring.
            </p>
          </div>
        </div>
      </section>
      
     
<section
  id="education"
  className="education"
  data-aos="fade-left"
>
  <h2>Education</h2>

  <div className="edu-card">
    <h3>B.Tech - Computer Science</h3>
    <p>Parul University</p>
    <p>2023 - 2027</p>
  </div>
</section>
      {/* Contact Section */}
     <section id="contact" className="contact">
  <h2>Contact Me</h2>

  <p>Email: ranjandipanshu80@gmail.com</p>
<a href="/resume%20(2).pdf" download>
  <button>Download Resume</button>
</a>
</section>
<footer className="footer">
  <p>© 2026 Himanshu Ranjan | All Rights Reserved</p>
</footer>
       
    </>
  );
}

export default App;