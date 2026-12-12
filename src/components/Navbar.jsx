
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      {/* Website branding */}
      <NavLink to="/" className="brand">
        <div className="brand-logo">AB</div>

        <div className="brand-info">
          <h3>Afroja Akter Bristy</h3>
          <span>Physics Education Researcher</span>
        </div>
      </NavLink>

      {/* Navigation links */}
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/research">Research</NavLink>
        <NavLink to="/teaching">Teaching</NavLink>
        <NavLink to="/skills">Skills</NavLink>
        <NavLink to="/awards">Awards</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      {/* Download CV */}
      <a
        href="/documents/Afroja-Akter-Bristy-CV.pdf"
        className="nav-cv"
        download
      >
        ↓ Download CV
      </a>

    </header>
  );
}

export default Navbar;
