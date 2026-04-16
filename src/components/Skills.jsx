import { useEffect } from "react";

function Skills() {

  useEffect(() => {
    const fills = document.querySelectorAll('.skill-bar-fill');

    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          fills.forEach(f => {
            const w = f.getAttribute('data-width');
            f.style.width = w;
          });
        }
      });
    }, { threshold: 0.3 });

    const section = document.getElementById('skills');
    if (section) obs.observe(section);

  }, []);

  return (
    <section id="skills">
      <div className="container">
        <div className="section-label"><span>02 — Skills</span></div>

        <p className="skills-intro">
          The tools I use to <span>bring ideas to life.</span>
        </p>

        <div className="skill-list">

          <div className="skill-item">
            <div className="skill-name">HTML5</div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" data-width="88%" style={{ width: "0%" }}></div>
            </div>
            <div className="skill-pct">88%</div>
          </div>

          <div className="skill-item">
            <div className="skill-name">CSS3</div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" data-width="82%" style={{ width: "0%" }}></div>
            </div>
            <div className="skill-pct">82%</div>
          </div>

          <div className="skill-item">
            <div className="skill-name">JavaScript</div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" data-width="70%" style={{ width: "0%" }}></div>
            </div>
            <div className="skill-pct">70%</div>
          </div>

          <div className="skill-item">
            <div className="skill-name">
              React.js <span className="skill-badge">Beginner</span>
            </div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" data-width="35%" style={{ width: "0%" }}></div>
            </div>
            <div className="skill-pct">35%</div>
          </div>

          <div className="skill-item">
            <div className="skill-name">Git & GitHub</div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" data-width="55%" style={{ width: "0%" }}></div>
            </div>
            <div className="skill-pct">55%</div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;