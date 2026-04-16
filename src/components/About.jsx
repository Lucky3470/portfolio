function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-label"><span>01 — About</span></div>

        <div className="about-grid">
          <div className="about-text">
            <h2>Building things<br />one line at a time.</h2>

            <p>I'm a final-year Bachelor of Information Technology student at Padmashree College, affiliated with Nilai University. My journey in tech started with curiosity about how websites work — and it hasn't stopped since.</p>

            <p>I've built a solid foundation in front-end development through HTML, CSS, and JavaScript, and I'm currently expanding into React.js. I enjoy turning ideas into clean, functional interfaces that people actually enjoy using.</p>

            <p>I'm actively seeking internship opportunities where I can contribute, grow, and learn alongside experienced teams in the web development space.</p>
          </div>

          <div className="about-stat">
            <div className="stat-block">
              <div className="stat-num">4+</div>
              <div className="stat-label">Projects Completed</div>
            </div>

            <div className="stat-block">
              <div className="stat-num">4</div>
              <div className="stat-label">Core Technologies</div>
            </div>

            <div className="stat-block">
              <div className="stat-num">2026</div>
              <div className="stat-label">Graduating Year</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;