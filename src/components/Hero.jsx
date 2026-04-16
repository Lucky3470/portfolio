function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg"></div>
      <div className="hero-grid-line"></div>

      <div className="hero-content">
        <div className="hero-tag">
          <span className="hero-dot"></span>
          Open to internships
        </div>

        <h1>
          Lucky <br /><span>Budhathoki</span>
        </h1>

        <p className="hero-sub">
          Final-year <em>BIT student</em> at Padmashree College · Passionate about crafting clean, functional web experiences from scratch.
        </p>

        <div className="btn-group">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </div>

      <div className="hero-scroll">
        <span className="scroll-line"></span>Scroll
      </div>
    </section>
  );
}

export default Hero;