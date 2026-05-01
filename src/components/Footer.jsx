export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p className="footer-text">
        © {year} Kevin S. Built with <span className="heart">♥</span> and React.
      </p>
      <div className="footer-links">
        <a href="https://www.linkedin.com/in/kevin-s0704" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:kevin@bluematrixconnect.io">Email</a>
        <a href="https://bluematrixconnect.io/" target="_blank" rel="noopener noreferrer">Blue Matrix Connect</a>
      </div>
    </footer>
  )
}
