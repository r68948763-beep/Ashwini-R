import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Ashwini.R</h2>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Hi, I'm Ashwini R</h1>
          <h2>CSE Student | Python Learner</h2>
          <p>
            2nd Year Computer Science and Engineering student at
            Arunachala College of Engineering for Women.
          </p>
          <button>Contact Me</button>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate Computer Science student with good communication
          skills. I completed a Python Internship at Shristhi Innovative,
          Thiruvananthapuram and attended technical workshops in Nagercoil.
          I have also participated in paper presentations and enjoy learning
          modern technologies.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="card">Python</div>
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
          <div className="card">React JS</div>
          <div className="card">Communication</div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <h2>Education</h2>

        <div className="edu-card">
          <h3>Arunachala College of Engineering for Women</h3>
          <p>Department: Computer Science and Engineering</p>
          <p>Year: 2nd Year</p>
        </div>
      </section>

      {/* Internship */}
      <section className="section">
        <h2>Internship</h2>

        <div className="edu-card">
          <h3>Shristhi Innovative, Thiruvananthapuram</h3>
          <p>Python Internship</p>
          <p>
            Learned Python fundamentals, problem solving and practical
            programming concepts.
          </p>
        </div>
      </section>

      {/* Workshop */}
      <section className="section">
        <h2>Workshop</h2>

        <div className="edu-card">
          <h3>Technical Workshop - Nagercoil</h3>
          <p>
            Participated in technical sessions and gained industry knowledge.
          </p>
        </div>
      </section>

      {/* Achievement */}
      <section className="section">
        <h2>Achievements</h2>

        <div className="skills-grid">
          <div className="card">Paper Presentation</div>
          <div className="card">Python Internship</div>
          <div className="card">Workshop Participation</div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Ashwini R | Portfolio</p>
      </footer>

    </div>
  );
}

export default App;