
import "./About.css";


import {
  FiBookOpen,
  FiTarget,
  FiGlobe,
  FiLayers,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";
function About() {
  return (
    <div className="about-page">

      {/* About page introduction */}
      <section className="about-hero">
        <div className="about-container">

          <p className="about-eyebrow">
            ABOUT / ACADEMIC PROFILE
          </p>

          <h1>
            About <span>Afroja Akter Bristy</span>
          </h1>

          <p className="about-subtitle">
            Academic Journey & Research Philosophy
          </p>

          <div className="about-intro">
            <div className="about-intro-text">
              <h2>A Journey in Physics Education</h2>

              <p>
                Afroja Akter Bristy is a physics educator and emerging
                education researcher with an academic background in
                Physics and a growing interest in sustainable science
                education.
              </p>

              <p>
                She is currently pursuing an M.Sc. by Research in
                Curriculum & Instruction at Universiti Putra Malaysia.
                Her research interests focus on Education for
                Sustainable Development (ESD), Green STEM curriculum
                design, and the integration of Sustainable Development
                Goals (SDGs) into secondary physics education.
              </p>
            </div>

            {/* Academic profile information */}
            <div className="about-profile-card">
              <div className="profile-card-icon">
                <FaGraduationCap />
              </div>

              <h3>Academic Profile</h3>

              <div className="profile-detail">
                <span>Current Degree</span>
                <strong>M.Sc. by Research</strong>
                <small>Curriculum & Instruction</small>
              </div>

              <div className="profile-divider"></div>

              <div className="profile-detail">
                <span>University</span>
                <strong>Universiti Putra Malaysia</strong>
                <small>Malaysia</small>
              </div>

              <div className="profile-divider"></div>

              <div className="profile-detail">
                <span>Undergraduate Degree</span>
                <strong>B.Sc. in Physics</strong>
                <small>University of Dhaka</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic background */}
      <section className="academic-section">
        <div className="about-container">

          <div className="section-heading">
            <span>EDUCATION</span>
            <h2>Academic Background</h2>
            <p>
              Building a foundation in physics and advancing
              towards research in science education.
            </p>
          </div>

          <div className="education-grid">

            <div className="education-card">
              <div className="education-icon">
                <FiBookOpen />
              </div>

              <span className="education-date">
                September 2026 – Present
              </span>

              <h3>M.Sc. by Research</h3>

              <p className="education-subject">
                Curriculum & Instruction
              </p>

              <p className="education-university">
                Universiti Putra Malaysia (UPM)
              </p>
            </div>

            <div className="education-card">
              <div className="education-icon">
                <FaGraduationCap />
              </div>

              <span className="education-date">
                December 2017 – May 2022
              </span>

              <h3>B.Sc. in Physics</h3>

              <p className="education-subject">
                Bachelor of Science
              </p>

              <p className="education-university">
                University of Dhaka, Bangladesh
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Research interests */}
      <section className="research-interest-section">
        <div className="about-container">

          <div className="section-heading">
            <span>RESEARCH INTERESTS</span>
            <h2>Areas of Academic Interest</h2>
            <p>
              Exploring how science education can contribute
              to meaningful learning and a sustainable future.
            </p>
          </div>

          <div className="interest-grid">

            <div className="interest-card">
              <FiGlobe />
              <h3>Education for Sustainable Development</h3>
              <p>
                Exploring the integration of sustainability
                principles and SDGs into science education.
              </p>
            </div>

            <div className="interest-card">
              <FiLayers />
              <h3>Green STEM Curriculum Design</h3>
              <p>
                Developing learning experiences that connect
                STEM education with environmental challenges.
              </p>
            </div>

            <div className="interest-card">
              <FiTarget />
              <h3>STEM Pedagogy</h3>
              <p>
                Promoting inquiry-based learning, educational
                technology, and meaningful science teaching.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Current research */}
      <section className="thesis-section">
        <div className="about-container">
          <div className="thesis-content">
            <span>CURRENT RESEARCH</span>

            <h2>Master's Research</h2>

            <h3>
              Design and Development of a Green STEM Physics Module:
              Exploring its Affordances in Integrating SDGs in
              Secondary Education
            </h3>

            <p>
              Her current research explores the development of a
              Green STEM Physics module and its potential to
              integrate sustainability-related learning into
              secondary education.
            </p>

            <div className="thesis-tags">
              <span>Green STEM</span>
              <span>SDG 7 – Clean Energy</span>
              <span>SDG 13 – Climate Action</span>
              <span>Secondary Physics</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
