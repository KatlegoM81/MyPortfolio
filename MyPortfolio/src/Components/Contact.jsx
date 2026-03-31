export default function Contact() {
  return (
    <section className="contact-wrap" id="contact">
      <div className="section contact-section">
        <div className="contact-card">
          <p className="section-kicker">Reach out</p>
          <h2>Let&apos;s Connect</h2>
          <p className="contact-copy">
            I&apos;m open to opportunities, collaborations, and meaningful
            conversations about tech and growth.
          </p>

          <div className="contact-actions">
            <a className="primary" href="mailto:modubukatlego@gmail.com">
              Send an Email
            </a>
            <a className="secondary" href="https://github.com/KatlegoM81" target="_blank" rel="noreferrer">
              GitHub Profile
            </a>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div>
          <h3>Katlego Modubu</h3>
          <p>Junior Software Developer - always building, always learning.</p>
        </div>

        <div className="footer-links">
          <a href="https://github.com/KatlegoM81" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/katlego-modubu-358a76275/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:modubukatlego@gmail.com">Email</a>
        </div>
      </footer>

      <p className="footer-note">
        © 2026 Katlego Modubu. Built with passion and lots of coffee.
      </p>
    </section>
  );
}
