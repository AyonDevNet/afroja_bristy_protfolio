
import "./Navbar.css";

// Reusable navigation component
function Navbar() {
  return (
    <header className="navbar">

      {/* Website Logo and Brand Name */}
      <a href="/" className="brand">
        <div className="brand-logo">AB</div>

        <div className="brand-info">
          <h3>Afroja Akter Bristy</h3>
          <span>Physics Education Researcher</span>
        </div>
      </a>

      {/* Main navigation links */}
      <nav className="nav-links">
        <a href="/" className="active">Home</a>
        <a href="/about">About</a>
        <a href="/research">Research</a>
        <a href="/teaching">Teaching</a>
        <a href="/skills">Skills</a>
        <a href="/awards">Awards</a>
        <a href="/contact">Contact</a>
      </nav>

      {/* CV Download button */}
      <a href="/documents/bristi-cv.pdf" className="nav-cv">
        <span>↓</span> Download CV
      </a>

    </header>
  );
}

export default Navbar;
