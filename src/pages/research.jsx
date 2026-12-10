
import "./research.css";
import {
  FiBookOpen,
  FiTarget,
  FiGlobe,
  FiLayers,
  FiFileText,
} from "react-icons/fi";

function Research() {
  return (
    <div className="research-page">

      {/* =====================================
          1. RESEARCH HERO
      ====================================== */}
      <section className="research-hero">
        <div className="research-container">

          <span className="research-eyebrow">
            ACADEMIC PORTFOLIO / RESEARCH
          </span>

          <h1>
            Research & <span>Academic Work</span>
          </h1>

          <p className="research-hero-description">
            Exploring the intersection of science education,
            sustainability, curriculum innovation, and STEM
            pedagogy through research and academic practice.
          </p>

          <div className="research-hero-tags">
            <span>Education for Sustainability</span>
            <span>Green STEM</span>
            <span>Physics Education</span>
          </div>

        </div>
      </section>


      {/* =====================================
          2. CURRENT MASTER'S RESEARCH
      ====================================== */}
      <section className="current-research-section">
        <div className="research-container">

          <div className="research-section-heading">
            <span>CURRENT RESEARCH</span>
            <h2>Master's Research</h2>
            <p>
              Research focused on developing meaningful
              connections between physics education and
              sustainable development.
            </p>
          </div>

          <div className="main-research-card">

            <div className="main-research-content">

              <div className="research-status">
                <span className="status-dot"></span>
                Ongoing Research
              </div>

              <h3>
                Design and Development of a Green STEM Physics
                Module: Exploring its Affordances in Integrating
                SDGs in Secondary Education
              </h3>

              <p className="research-university">
                M.Sc. by Research · Universiti Putra Malaysia
              </p>

              <p className="main-research-description">
                This research focuses on the design and development
                of a Green STEM Physics module and explores how
                sustainability-related concepts can be integrated
                into secondary physics education.
              </p>

              <div className="research-focus-list">

                <div className="research-focus-item">
                  <FiGlobe />
                  <div>
                    <strong>SDG 7 – Affordable and Clean Energy</strong>
                    <p>Connecting physics learning with clean energy.</p>
                  </div>
                </div>

                <div className="research-focus-item">
                  <FiTarget />
                  <div>
                    <strong>SDG 13 – Climate Action</strong>
                    <p>Exploring climate-related learning contexts.</p>
                  </div>
                </div>

                <div className="research-focus-item">
                  <FiLayers />
                  <div>
                    <strong>Green STEM Integration</strong>
                    <p>Developing interdisciplinary physics learning.</p>
                  </div>
                </div>

              </div>

            </div>

            <div className="research-method-card">
              <div className="method-icon">
                <FiBookOpen />
              </div>

              <span>RESEARCH APPROACH</span>
              <h4>Methodological Framework</h4>

              <div className="method-item">
                <small>01</small>
                <div>
                  <strong>Design-Based Research</strong>
                  <p>Research and development of an educational module.</p>
                </div>
              </div>

              <div className="method-item">
                <small>02</small>
                <div>
                  <strong>ADDIE Model</strong>
                  <p>Analysis, Design, Development, Implementation and Evaluation.</p>
                </div>
              </div>

              <div className="method-item">
                <small>03</small>
                <div>
                  <strong>Module Evaluation</strong>
                  <p>Exploring student engagement, conceptual understanding
                    and sustainability literacy.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================
          3. RESEARCH BUDDY PROJECT
      ====================================== */}
      <section className="research-project-section">
        <div className="research-container">

          <div className="research-section-heading">
            <span>RESEARCH PROJECT</span>
            <h2>Research on Secondary Physics Education</h2>
            <p>
              Understanding how sustainability is represented
              and interpreted in the context of physics education
              in Bangladesh.
            </p>
          </div>

          <div className="secondary-research-card">

            <div className="secondary-card-top">
              <div className="secondary-project-icon">
                <FiFileText />
              </div>

              <span className="project-status">
                Manuscript / Research in Progress
              </span>
            </div>

            <h3>
              Education for Sustainable Development in Secondary
              Physics in Bangladesh: A Qualitative Descriptive
              Study of Curriculum Content and Teacher Interpretation
            </h3>

            <p className="secondary-research-description">
              This research project explores Education for
              Sustainable Development (ESD) in secondary physics
              education in Bangladesh, with attention to curriculum
              content and how teachers interpret sustainability
              within their teaching context.
            </p>

            <div className="secondary-research-details">

              <div>
                <span>Research Design</span>
                <strong>Qualitative Descriptive Study</strong>
              </div>

              <div>
                <span>Research Context</span>
                <strong>Secondary Physics Education</strong>
              </div>

              <div>
                <span>Research Focus</span>
                <strong>Curriculum Content & Teacher Interpretation</strong>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================
          4. RESEARCH INTERESTS
      ====================================== */}
      <section className="research-interest-section">
        <div className="research-container">

          <div className="research-section-heading">
            <span>AREAS OF INTEREST</span>
            <h2>Research Interests</h2>
            <p>
              Academic interests that guide her ongoing
              research and professional development.
            </p>
          </div>

          <div className="research-interest-grid">

            <div className="research-interest-card">
              <FiGlobe />
              <h3>Education for Sustainable Development</h3>
              <p>
                Integrating sustainability concepts and
                Sustainable Development Goals into science education.
              </p>
            </div>

            <div className="research-interest-card">
              <FiLayers />
              <h3>Green STEM Curriculum Design</h3>
              <p>
                Designing interdisciplinary STEM learning
                experiences connected to environmental challenges.
              </p>
            </div>

            <div className="research-interest-card">
              <FiTarget />
              <h3>Physics Education & STEM Pedagogy</h3>
              <p>
                Exploring inquiry-based learning and meaningful
                approaches to secondary physics education.
              </p>
            </div>

            <div className="research-interest-card">
              <FiBookOpen />
              <h3>Educational Technology</h3>
              <p>
                Exploring technology-supported science learning,
                virtual laboratories and MATLAB simulations.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* =====================================
          5. RESEARCH SUMMARY
      ====================================== */}
      <section className="research-summary-section">
        <div className="research-container">

          <div className="research-summary-content">
            <span>RESEARCH VISION</span>

            <h2>
              Connecting Physics Education
              with a Sustainable Future
            </h2>

            <p>
              Her research journey aims to explore how curriculum
              innovation, Green STEM approaches and sustainability
              education can support meaningful science learning
              and contribute to the goals of sustainable development.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Research;
