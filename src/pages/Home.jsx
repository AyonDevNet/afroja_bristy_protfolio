
import "./Home.css";
// import Navbar from "../components/Navbar"; 
// Import academic social media icons
import {
  SiGooglescholar,
  SiOrcid,
  SiResearchgate
} from "react-icons/si";


// this is below the image section 
// Import icons for academic highlights
import {
  FaGraduationCap,
  FaLayerGroup,
  FaBookOpen,
  FaLeaf
} from "react-icons/fa";

import { FaLinkedin } from "react-icons/fa";
import bristiImage from "../image/bristi2.png";


function Home() {

  return (
    <>

      {/* ================= NAVBAR SECTION ================= */}
      {/* <Navbar /> */}


      {/* ================= HERO SECTION ================= */}
      <section className="hero">


        {/* LEFT SIDE: Academic Introduction */}
        <div className="hero-content">


          {/* Research category badge */}
          <span className="hero-tag">
            Education · STEM · Sustainability
          </span>


          {/* Student full name */}
          <h1>
            Afroja Akter Bristy
          </h1>


          {/* Academic degree */}
          <h3>
            M.Sc. by Research (Curriculum & Instruction)
          </h3>


          {/* University information */}
          <p className="university">
            <span>📍</span>
            Universiti Putra Malaysia (UPM)
          </p>


          {/* Professional introduction */}
          <p className="hero-description">
            Physics educator and education researcher
            focusing on Education for Sustainable
            Development (ESD), Green STEM curriculum
            design, and SDG integration in secondary physics.
          </p>


          {/* Download CV and Contact buttons */}
          <div className="hero-buttons">

            <a
             href="/documents/Afroja-Akter-Bristy-CV.pdf"
              className="nav-cv"
              download
            >
              ↓ Download CV
            </a>

            <a
              href="mailto:bristy.physicsresearcher@gmail.com"
              className="btn-secondary"
            >
              ✉ Contact Me
            </a>

          </div>


          {/* Academic and professional social links */}
          <div className="social-links">


            {/* Google Scholar */}
            <a href="#" target="_blank" rel="noreferrer">
              <SiGooglescholar />
              <span>Google Scholar</span>
            </a>


            {/* ORCID */}
            <a href="https://orcid.org/my-orcid?orcid=0009-0002-1840-6335" target="_blank" rel="noreferrer">
              <SiOrcid />
              <span>ORCID</span>
            </a>


            {/* ResearchGate */}
            <a href="https://www.researchgate.net/profile/Afroja-Bristy-2" target="_blank" rel="noreferrer">
              <SiResearchgate />
              <span>ResearchGate</span>
            </a>


            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/afroja-akter-bristy-634b1438b"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>

          </div>

        </div>


        {/* RIGHT SIDE: Profile Image and UPM Background */}
        <div className="hero-visual">


          {/* UPM campus background */}
          <div className="campus-background"></div>


          {/* Decorative curved shape */}
          <div className="hero-curve"></div>


          {/* Bristy's profile photograph */}
        <img
        src={bristiImage}
        alt="Afroja Akter Bristy"
        className="bristi-image"
      />

        </div>

      </section>

      {/* below the image area */}



      {/* ================= ACADEMIC HIGHLIGHTS ================= */}
      <section className="highlights">

        {/* Highlight 1: Teaching Experience */}
        <div className="highlight-item">

          <FaGraduationCap className="highlight-icon" />

          <div className="highlight-info">
            <h3>5+ Years</h3>
            <p>Teaching Experience</p>
          </div>

        </div>


        {/* Highlight 2: Ongoing Research */}
        <div className="highlight-item">

          <FaLayerGroup className="highlight-icon" />

          <div className="highlight-info">
            <h3>Ongoing Research</h3>
            <p>Green STEM & SDGs</p>
          </div>

        </div>


        {/* Highlight 3: Academic Degree */}
        <div className="highlight-item">

          <FaBookOpen className="highlight-icon" />

          <div className="highlight-info">
            <h3>M.Sc. by Research</h3>
            <p>Universiti Putra Malaysia (UPM)</p>
          </div>

        </div>


        {/* Highlight 4: Research Areas */}
        <div className="highlight-item">

          <FaLeaf className="highlight-icon" />

          <div className="highlight-info">
            <h3>Research Areas</h3>
            <p>ESD, Curriculum Design, STEM Pedagogy</p>
          </div>

        </div>

      </section>





    </>
  );
}


// Export Home component
export default Home;
