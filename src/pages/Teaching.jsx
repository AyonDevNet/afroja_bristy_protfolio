
import "./Teaching.css";

import {
  FiBookOpen,
  FiAward,
  FiTarget,
  FiTrendingUp,
  FiUsers,
  FiMonitor,
  FiCheckCircle,
  FiLayers,
} from "react-icons/fi";

function Teaching() {
  return (
    <main className="teaching-page">

      {/* =====================================
          1. TEACHING HERO
      ====================================== */}
      <section className="teaching-hero">
        <div className="teaching-container">

          <span className="teaching-eyebrow">
            ACADEMIC PORTFOLIO / TEACHING
          </span>

          <h1>
            Teaching Experience &
            <span> Educational Practice</span>
          </h1>

          <p className="teaching-hero-description">
            Alongside my academic research, I bring five years
            of teaching experience across international
            curricula—including IGCSE, O-Level, and Edexcel.
            My teaching focuses on making physics meaningful,
            accessible, and connected to real-world applications.
          </p>

          <div className="teaching-hero-tags">
            <span>Physics Education</span>
            <span>Mathematics</span>
            <span>International Curricula</span>
            <span>Student Development</span>
          </div>

          <div className="teaching-stat">
            <div>
              <strong>5+</strong>
              <span>Years of Teaching Experience</span>
            </div>
            <div>
              <strong>IGCSE</strong>
              <span>International Curriculum</span>
            </div>
            <div>
              <strong>Olympiad</strong>
              <span>Student Mentoring</span>
            </div>
          </div>

        </div>
      </section>


      {/* =====================================
          2. TEACHING EXPERIENCE
      ====================================== */}
      <section className="teaching-experience">
        <div className="teaching-container">

          <div className="teaching-section-heading">
            <span>PROFESSIONAL EXPERIENCE</span>
            <h2>Teaching Experience</h2>
            <p>
              My teaching journey across international
              educational settings and secondary-level
              science education.
            </p>
          </div>

          <div className="experience-list">

            {/* Bright Birds Academy */}
            <article className="experience-card">

              <div className="experience-top">
                <div className="experience-icon">
                  <FiBookOpen />
                </div>

                <span className="experience-current">
                  Current Position
                </span>
              </div>

              <span className="experience-date">
                October 2026 – Present
              </span>

              <h3>Physics & Mathematics Teacher</h3>

              <h4>Bright Birds Academy</h4>

              <p>
                Teaching lower secondary students following
                the IGCSE curriculum, with a focus on clear
                explanations, structured lessons, and
                continuous academic support.
              </p>

              <div className="experience-responsibilities">
                <strong>Key Responsibilities</strong>

                <ul>
                  <li>Planning and delivering daily lessons.</li>
                  <li>Preparing classwork and student assessments.</li>
                  <li>Maintaining academic records and progress.</li>
                  <li>Providing parent feedback.</li>
                  <li>Organising targeted revision and learning support.</li>
                </ul>
              </div>

            </article>


            {/* NorthView International School */}
            <article className="experience-card">

              <div className="experience-top">
                <div className="experience-icon">
                  <FiLayers />
                </div>

                <span className="experience-former">
                  Previous Position
                </span>
              </div>

              <span className="experience-date">
                June 2021 – August 2026
              </span>

              <h3>Physics Teacher</h3>

              <h4>NorthView International School & College, Dhaka</h4>

              <p>
                Taught physics across international curricula,
                including IGCSE, O-Level, and Edexcel. Focused
                on helping students understand scientific
                principles and apply them to structured
                problem-solving.
              </p>

              <div className="experience-responsibilities">
                <strong>Teaching Areas</strong>

                <ul>
                  <li>Mechanics and physical principles.</li>
                  <li>Electrodynamics.</li>
                  <li>Quantum physics.</li>
                  <li>Scientific reasoning and problem-solving.</li>
                  <li>Virtual laboratories and digital learning tools.</li>
                </ul>
              </div>

            </article>

          </div>
        </div>
      </section>


      {/* =====================================
          3. SUBJECTS & CURRICULUM
      ====================================== */}
      <section className="curriculum-section">
        <div className="teaching-container">

          <div className="teaching-section-heading">
            <span>SUBJECTS & CURRICULUM</span>
            <h2>Teaching Across Curricula</h2>
            <p>
              Experience supporting students through
              international physics and mathematics learning.
            </p>
          </div>

          <div className="curriculum-grid">

            <div className="curriculum-card">
              <div className="curriculum-icon">
                <FiBookOpen />
              </div>
              <h3>IGCSE</h3>
              <p>
                Supporting secondary-level learners through
                structured lessons, concept development,
                and assessment preparation.
              </p>
            </div>

            <div className="curriculum-card">
              <div className="curriculum-icon">
                <FiTarget />
              </div>
              <h3>O-Level</h3>
              <p>
                Building a strong understanding of physics
                concepts and developing scientific
                problem-solving skills.
              </p>
            </div>

            <div className="curriculum-card">
              <div className="curriculum-icon">
                <FiLayers />
              </div>
              <h3>Edexcel</h3>
              <p>
                Supporting students in understanding
                physics principles and applying them
                to curriculum-based problems.
              </p>
            </div>

          </div>

          <div className="subject-panel">
            <h3>Physics Teaching Areas</h3>

            <div className="subject-tags">
              <span>Mechanics</span>
              <span>Electrodynamics</span>
              <span>Quantum Physics</span>
              <span>Problem-Solving</span>
              <span>Physics Concepts</span>
              <span>Mathematics</span>
            </div>
          </div>

        </div>
      </section>


      {/* =====================================
          4. TEACHING APPROACH
      ====================================== */}
      <section className="teaching-approach">
        <div className="teaching-container">

          <div className="approach-layout">

            <div className="approach-heading">
              <span>MY CLASSROOM PRACTICE</span>
              <h2>
                Teaching Approach &
                <span> Educational Practice</span>
              </h2>
              <p>
                Helping students move beyond memorising
                formulas towards understanding the science
                behind them.
              </p>
            </div>

            <div className="approach-grid">

              <div className="approach-card">
                <FiBookOpen />
                <h3>Conceptual Learning</h3>
                <p>
                  Explaining scientific concepts through
                  structured lessons and meaningful examples.
                </p>
              </div>

              <div className="approach-card">
                <FiCheckCircle />
                <h3>Continuous Assessment</h3>
                <p>
                  Using classwork, assessments, and targeted
                  revision to support student progress.
                </p>
              </div>

              <div className="approach-card">
                <FiMonitor />
                <h3>Digital Learning</h3>
                <p>
                  Incorporating virtual laboratories and
                  digital tools to support physics learning.
                </p>
              </div>

              <div className="approach-card">
                <FiUsers />
                <h3>Student Support</h3>
                <p>
                  Maintaining academic records and providing
                  feedback to support students and their parents.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================
          5. OLYMPIAD MENTORING
      ====================================== */}
      <section className="olympiad-section">
        <div className="teaching-container">

          <div className="olympiad-layout">

            <div className="olympiad-icon">
              <FiAward />
            </div>

            <div className="olympiad-content">

              <span>STUDENT MENTORING</span>

              <h2>
                Olympiad Mentoring &
                Academic Enrichment
              </h2>

              <p>
                Alongside classroom teaching, I have mentored
                students preparing for national Science,
                Mathematics, and Physics Olympiads.
              </p>

              <p>
                Through academic guidance and subject-focused
                preparation, my mentoring has contributed
                to multiple regional awards.
              </p>

              <div className="olympiad-tags">
                <span>Science Olympiad</span>
                <span>Mathematics Olympiad</span>
                <span>Physics Olympiad</span>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =====================================
          6. TEACHING IMPACT & VISION
      ====================================== */}
      <section className="teaching-impact">
        <div className="teaching-container">

          <div className="teaching-section-heading">
            <span>TEACHING IMPACT</span>
            <h2>Supporting Student Progress</h2>
            
            <p>
              A commitment to making physics education
              understandable, engaging, and purposeful.
            </p>
          </div>

          <div className="impact-card">

            <div className="impact-number">
              <FiTrendingUp />
              <strong>25%</strong>
              <span>Average Exam-Score Improvement</span>
            </div>

            <div className="impact-description">
              <h3>Documented Academic Improvement</h3>

              <p>
                During her teaching experience at NorthView
                International School & College, a 25% average
                improvement in examination scores was documented.
              </p>

              <small>
                Reported teaching outcome from NorthView
                International School & College.
              </small>
            </div>

          </div>

          <div className="teaching-vision">
            <span>MY TEACHING VISION</span>

            <h2>
              Making Science Meaningful
              Beyond the Classroom
            </h2>

            <p>
              I believe effective physics education should
              develop curiosity, independent thinking, and
              the ability to connect scientific knowledge
              with everyday life. My goal is to help students
              become confident learners who understand not
              only how scientific ideas work, but also why
              they matter.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Teaching;
