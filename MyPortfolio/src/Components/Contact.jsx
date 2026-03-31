function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="button-icon"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.589 2 12.248c0 4.526 2.865 8.364 6.839 9.719.5.096.682-.221.682-.492 0-.243-.009-.888-.014-1.742-2.782.617-3.369-1.37-3.369-1.37-.455-1.183-1.11-1.498-1.11-1.498-.908-.636.069-.623.069-.623 1.004.072 1.532 1.055 1.532 1.055.892 1.564 2.341 1.112 2.91.85.091-.664.349-1.112.635-1.368-2.22-.259-4.555-1.137-4.555-5.061 0-1.118.389-2.032 1.029-2.749-.103-.259-.446-1.301.098-2.712 0 0 .84-.276 2.75 1.05A9.303 9.303 0 0 1 12 6.836a9.27 9.27 0 0 1 2.504.347c1.909-1.326 2.748-1.05 2.748-1.05.546 1.411.202 2.453.1 2.712.641.717 1.028 1.631 1.028 2.749 0 3.934-2.338 4.799-4.566 5.053.359.319.678.947.678 1.909 0 1.378-.012 2.49-.012 2.828 0 .273.18.592.688.491C19.138 20.608 22 16.772 22 12.248 22 6.589 17.523 2 12 2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <span className="button-icon" aria-hidden="true">
      ✉️
    </span>
  );
}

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
              <MailIcon />
              Send an Email
            </a>
            <a className="secondary" href="https://github.com/KatlegoM81" target="_blank" rel="noreferrer">
              <GitHubIcon />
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
            <GitHubIcon />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/katlego-modubu-358a76275/" target="_blank" rel="noreferrer">
            <span className="button-icon" aria-hidden="true">
              💼
            </span>
            LinkedIn
          </a>
          <a href="mailto:modubukatlego@gmail.com">
            <MailIcon />
            Email
          </a>
        </div>
      </footer>

      <p className="footer-note">
        © 2026 Katlego Modubu. Built with passion and lots of coffee.
      </p>
    </section>
  );
}
