
import {
  FiBookOpen,
  FiBarChart2,
  FiCode,
  FiDatabase,
  FiFileText,
  FiLayers,
  FiMonitor,
  FiUsers,
  FiTarget,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";

import "./Skills.css";

const skillCategories = [
  {
    title: "Research & Methodological Skills",
    description:
      "Research competencies developed through academic study and research activities.",
    icon: <FiBookOpen />,
    skills: [
      "Research Methodology",
      "Qualitative Research",
      "Literature Review",
      "Research Design",
      "Data Analysis",
      "Curriculum Development",
      "Educational Research",
      "Academic Writing",
    ],
  },
  {
    title: "Technical & Research Tools",
    description:
      "Software and digital tools used to support academic research and analysis.",
    icon: <FiCode />,
    skills: [
      "MATLAB",
      "SPSS",
      "Zotero",
      "Mendeley",
    ],
  },
  {
    title: "Teaching & Educational Skills",
    description:
      "Teaching competencies focused on science education and student-centred learning.",
    icon: <FiUsers />,
    skills: [
      "Physics Education",
      "STEM Pedagogy",
      "Lesson Planning",
      "Assessment Design",
      "Classroom Management",
      "Scientific Problem Solving",
      "Student Mentoring",
      "Educational Technology",
    ],
  },
  {
    title: "Academic & Professional Competencies",
    description:
      "Professional abilities that support academic communication and research collaboration.",
    icon: <FiAward />,
    skills: [
      "Academic Writing",
      "Scientific Communication",
      "Research Presentation",
      "Critical Thinking",
      "Academic Collaboration",
      "Problem Solving",
    ],
  },
];

const advancedTools = ["MATLAB", "SPSS", "Zotero", "Mendeley"];

function Skills() {
  return (
    <main className="skills-page">
      {/* Skills Hero */}
      <section className="skills-hero">
        <div className="skills-hero-content">
          <span className="skills-eyebrow">
            ACADEMIC PROFILE
          </span>

          <h1>
            Skills & <span>Expertise</span>
          </h1>

          <p>
            A combination of research expertise, technical
            competencies, and educational skills supporting
            meaningful contributions to science education
            and academic research.
          </p>
        </div>

        <div className="skills-hero-decoration">
          <FiLayers />
        </div>
      </section>

      {/* Skills Overview */}
      <section className="skills-overview">
        <div className="skills-section-heading">
          <span>MY EXPERTISE</span>
          <h2>Professional Competencies</h2>
          <p>
            Key skills and competencies developed through
            academic learning, teaching, and research.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <article
              className="skill-card"
              key={category.title}
            >
              <div className="skill-card-top">
                <div className="skill-icon">
                  {category.icon}
                </div>

                <span className="skill-card-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{category.title}</h3>

              <p className="skill-description">
                {category.description}
              </p>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span
                    className="skill-tag"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research Tools */}
      <section className="research-tools-section">
        <div className="research-tools-heading">
          <div>
            <span className="skills-eyebrow">
              TECHNICAL EXPERTISE
            </span>

            <h2>Research & Technical Tools</h2>

            <p>
              Digital tools supporting research activities,
              academic documentation, and data analysis.
            </p>
          </div>

          <div className="tools-heading-icon">
            <FiMonitor />
          </div>
        </div>

        <div className="research-tools-grid">
          <article className="research-tool-card">
            <div className="research-tool-icon">
              <FiBarChart2 />
            </div>

            <h3>MATLAB</h3>

            <p>
              Numerical computing, scientific modelling,
              and computational analysis.
            </p>

            <span className="proficiency-label">
              Advanced
            </span>
          </article>

          <article className="research-tool-card">
            <div className="research-tool-icon">
              <FiDatabase />
            </div>

            <h3>SPSS</h3>

            <p>
              Statistical analysis and quantitative
              research data processing.
            </p>

            <span className="proficiency-label">
              Advanced
            </span>
          </article>

          <article className="research-tool-card">
            <div className="research-tool-icon">
              <FiFileText />
            </div>

            <h3>Zotero</h3>

            <p>
              Reference management, academic citations,
              and research organization.
            </p>

            <span className="proficiency-label">
              Advanced
            </span>
          </article>

          <article className="research-tool-card">
            <div className="research-tool-icon">
              <FiBookOpen />
            </div>

            <h3>Mendeley</h3>

            <p>
              Research paper organization, PDF management,
              and academic referencing.
            </p>

            <span className="proficiency-label">
              Advanced
            </span>
          </article>
        </div>
      </section>

      {/* Professional Strengths */}
      <section className="skills-strengths">
        <div className="skills-section-heading">
          <span>PROFESSIONAL APPROACH</span>
          <h2>Core Strengths</h2>
        </div>

        <div className="strengths-grid">
          <div className="strength-item">
            <FiTarget />
            <h3>Research-Oriented</h3>
            <p>
              Applying academic knowledge to meaningful
              research questions and educational challenges.
            </p>
          </div>

          <div className="strength-item">
            <FiTrendingUp />
            <h3>Continuous Learning</h3>
            <p>
              Developing new knowledge and improving
              professional competencies through learning.
            </p>
          </div>

          <div className="strength-item">
            <FiUsers />
            <h3>Collaborative Mindset</h3>
            <p>
              Supporting academic collaboration, teaching,
              and knowledge sharing.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Skills;
