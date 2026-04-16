function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-label"><span>03 — Projects</span></div>

        <div className="projects-header">
          <h2 className="projects-title">What I've built.</h2>
        </div>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-num">01</div>
            <h3 className="project-title">Personal Portfolio</h3>
            <p className="project-desc">
              A responsive personal portfolio website showcasing my skills, projects, and contact information. Designed with a clean, dark aesthetic.
            </p>

            <div className="tech-tags">
              <span className="tech-tag">HTML</span>
              <span className="tech-tag">CSS</span>
              <span className="tech-tag">JavaScript</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/luckybudhathoki" className="project-link" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="#" className="project-link disabled">
                Demo coming
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-num">02</div>
            <h3 className="project-title">Quiz App</h3>
            <p className="project-desc">
Created a multiple-choice quiz with score calculation and implemented restart and question navigation features.
            </p>

            <div className="tech-tags">
              <span className="tech-tag">HTML</span>
              <span className="tech-tag">CSS</span>
              <span className="tech-tag">JavaScript</span>
            </div>

            <div className="project-links">
              <a href="https://lucky3470.github.io/simple-quiz/
" className="project-link" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-num">03</div>
            <h3 className="project-title">Rock Paper Scissors Game</h3>
            <p className="project-desc">
             An interactive user vs computer game with animation and dynamic result logic.

            </p>

            <div className="tech-tags">
              <span className="tech-tag">HTML</span>
              <span className="tech-tag">CSS</span>
              <span className="tech-tag">JavaScript</span>
            </div>

            <div className="project-links">
              <a href="https://lucky3470.github.io/Rock-Paper-Scissor/" className="project-link" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-num">04</div>
            <h3 className="project-title">Expense Tracker</h3>
            <p className="project-desc">
             A web app to track daily expenses with total calculation.
            </p>

            <div className="tech-tags">
              <span className="tech-tag">HTML</span>
              <span className="tech-tag">CSS</span>
              <span className="tech-tag">JavaScript</span>
            </div>

            <div className="project-links">
              <a href="https://lucky3470.github.io/Expense-Tracker/" className="project-link" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
 <div className="project-card">
            <div className="project-num">05</div>
            <h3 className="project-title">Text-to-Speech Converter</h3>
            <p className="project-desc">
             A browser-based text-to-speech application with integrated voice selection feature.
            </p>

            <div className="tech-tags">
              <span className="tech-tag">HTML</span>
              <span className="tech-tag">CSS</span>
              <span className="tech-tag">JavaScript</span>
              <span className="tech-tag">API</span>
            </div>

            <div className="project-links">
              <a href="https://lucky3470.github.io/Text-Voice/
" className="project-link" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;