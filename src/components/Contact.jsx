function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="section-label"><span>04 — Contact</span></div>

        <div className="contact-inner">

          <div className="contact-left">
            <h2>Let's work<br /><span>together.</span></h2>

            <p>
              I'm actively looking for internship opportunities in web development. If you think I'd be a good fit for your team, I'd love to hear from you.
            </p>

            <a href="mailto:lucky.budhathoki@email.com" className="btn btn-primary">
              Send a Message
            </a>
          </div>

          <div className="contact-right">

            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <polyline points="2,4 12,13 22,4"/>
                </svg>
              </div>
              <div className="contact-detail">
                <label>Email</label>
                <a href="mailto:lucky.budhathoki@email.com">
                 budhathokilucky77@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
              </div>
              <div className="contact-detail">
                <label>GitHub</label>
                <a href="https://github.com/Lucky3470" target="_blank" rel="noreferrer">
                  github.com/luckybudhathoki
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </div>
              <div className="contact-detail">
                <label>LinkedIn</label>
                <a href=" https://www.linkedin.com/in/lucky-budhathoki-a97a243a2" target="_blank" rel="noreferrer">
                  linkedin.com/in/luckybudhathoki
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;