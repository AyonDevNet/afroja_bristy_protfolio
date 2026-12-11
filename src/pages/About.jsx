
import "./About.css";

import {
  FiBookOpen,
  FiTarget,
  FiGlobe,
  FiCompass,
  FiHeart,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";

function About() {
  return (
    <div className="about-page">

      {/* =====================================
          1. ABOUT HERO
      ====================================== */}
      <section className="about-hero">
        <div className="about-container">

          <p className="about-eyebrow">
            ABOUT / ACADEMIC PROFILE
          </p>

          <h1>
            About <span>Afroja Akter Bristy</span>
          </h1>

          <p className="about-subtitle">
            Physics Educator | Science Education Researcher
          </p>

          <div className="about-intro">

            <div className="about-intro-text">
              <h2>A Journey in Physics Education</h2>

              <p>
                Afroja Akter Bristy is a physics educator and
                emerging education researcher with an academic
                background in Physics and a growing interest in
                sustainable science education.
              </p>

              <p>
                She is currently pursuing an M.Sc. by Research
                in Curriculum & Instruction at Universiti Putra
                Malaysia. Her academic interests connect physics
                education, curriculum innovation, and sustainable
                development.
              </p>
            </div>

            {/* Academic Profile Card */}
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


      {/* =====================================
          2. MY ACADEMIC JOURNEY
      ====================================== */}
      <section className="journey-section">
        <div className="about-container">

          <div className="section-heading">
            <span>MY STORY</span>
            <h2>My Academic Journey</h2>
            <p>
              From a curiosity about the universe to a growing
              commitment to sustainable science education.
            </p>
          </div>

          <div className="journey-content">

            <div className="journey-marker">
              <div className="journey-icon">
                <FiBookOpen />
              </div>
              <div className="journey-line"></div>
            </div>

            <div className="journey-text">
              <h3>Discovering the World of Physics</h3>

              <p>
                My interest in science began during my school
                years, where I consistently performed well in
                science subjects. However, my decision to pursue
                physics came from more than academic achievement.
                I was fascinated by how physics combines
                mathematical reasoning with real-world
                problem-solving, connecting theoretical concepts
                with practical applications.
              </p>

              <p>
                During my student years, I first encountered
                the ideas of Maxwell, Einstein, and Hawking
                through textbooks. My curiosity soon led me
                beyond the classroom, as I began exploring
                their theories through magazines and newspaper
                articles collected at home.
              </p>

              <p>
                Topics such as black holes, gravity, and even
                the question of why we remain on a rotating
                Earth continued to inspire me. In Bangladesh,
                physics is widely regarded as a challenging
                subject, and the respect my college teachers
                showed for the discipline further motivated
                me to pursue it.
              </p>
            </div>

          </div>

          <div className="journey-content">

            <div className="journey-marker">
              <div className="journey-icon">
                <FiGlobe />
              </div>
              <div className="journey-line"></div>
            </div>

            <div className="journey-text">
              <h3>From Physics to Education Research</h3>

              <p>
                My teaching journey began while I was still
                a student. I taught physics at school and
                continued teaching after completing my degree.
                This experience helped me understand that
                knowing physics and teaching it effectively
                are two different skills.
              </p>

              <p>
                I also participated in seminars and academic
                conferences, including events at the University
                of Dhaka, where conversations with teachers
                and researchers gradually introduced me to
                the broader field of educational research.
              </p>
            </div>

          </div>

          <div className="journey-content journey-last">

            <div className="journey-marker">
              <div className="journey-icon">
                <FiHeart />
              </div>
            </div>

            <div className="journey-text">
              <h3>A Growing Commitment to Sustainability</h3>

              <p>
                My growing interest in education was also
                shaped by personal observations of environmental
                change. As a child in my village, I remember
                cleaner air, clearer river water, and an
                abundance of fish. Today, I see increasing
                pollution, disappearing forests, and declining
                river quality.
              </p>

              <p>
                These changes made me reflect on the
                relationship between education, society,
                and the environment. I also noticed that
                many students have limited awareness of
                sustainable science education, despite its
                direct relevance to their everyday lives.
              </p>

              <p>
                One idea shared by a professor during a
                seminar left a lasting impression on me:
                working only for oneself may leave a limited
                legacy, but contributing to society and the
                environment can create an impact that reaches
                far beyond an individual. This belief
                strengthened my motivation to pursue
                sustainable science education and eventually
                guided me towards my Master's studies in
                Curriculum and Instruction.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* =====================================
          3. ACADEMIC BACKGROUND
      ====================================== */}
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


      {/* =====================================
          4. MY RESEARCH PHILOSOPHY
      ====================================== */}
      <section className="philosophy-section">
        <div className="about-container">

          <div className="philosophy-layout">

            <div className="philosophy-heading">
              <span>WHAT I BELIEVE</span>

              <h2>
                My Research
                <br />
                <span>Philosophy</span>
              </h2>

              <div className="philosophy-icon">
                <FiTarget />
              </div>
            </div>

            <div className="philosophy-content">

              <p className="philosophy-lead">
                I believe science education should prepare
                students to understand the world they live
                in, rather than simply help them pass
                examinations.
              </p>

              <p>
                Climate change, pollution, and energy
                challenges are not only scientific concerns;
                they are also social and environmental issues.
                However, physics is often taught through
                formulas and abstract concepts without
                sufficiently connecting them to real-world
                challenges. For a climate-vulnerable country
                like Bangladesh, I believe addressing this
                gap is particularly important.
              </p>

              <p>
                This is why I am interested in Education for
                Sustainable Development (ESD) and Green STEM
                education. These approaches connect Science,
                Technology, Engineering, and Mathematics with
                the Sustainable Development Goals (SDGs),
                helping learners understand how scientific
                knowledge can inform real-life decisions.
              </p>

              <p>
                I also view this as an important curriculum
                issue. What students learn, and how they learn
                it, can shape their understanding of society
                and the environment.
              </p>

              <div className="philosophy-highlight">
                <FiGlobe />
                <p>
                  I believe students who understand the science
                  behind sustainability will become more
                  informed, responsible, and thoughtful citizens.
                </p>
              </div>

              <p>
                My Master's research focuses on designing and
                developing a Green STEM Physics Module for
                secondary students in Bangladesh. I aim to
                develop a meaningful learning resource, explore
                its application in real classroom settings,
                and improve it through engagement with teachers.
              </p>

              <p>
                I believe educational materials should not
                only be academically sound but also practical
                and useful for the teachers who implement them.
              </p>

            </div>
          </div>
        </div>
      </section>


      {/* =====================================
          5. FUTURE GOALS
      ====================================== */}
      <section className="goals-section">
        <div className="about-container">

          <div className="section-heading">
            <span>LOOKING AHEAD</span>
            <h2>Future Goals</h2>
            <p>
              My aspirations for academic growth, research,
              and meaningful contributions to science education.
            </p>
          </div>

          <div className="goals-grid">

            <div className="goal-card">
              <div className="goal-icon">
                <FiBookOpen />
              </div>

              <span>01 / NEXT ACADEMIC STEP</span>

              <h3>Fully Funded PhD</h3>

              <p>
                My immediate academic goal is to pursue a
                fully funded PhD in Science Education,
                focusing on meaningful ways to integrate
                sustainability into physics teaching.
              </p>
            </div>

            <div className="goal-card">
              <div className="goal-icon">
                <FiTrendingUp />
              </div>

              <span>02 / PROFESSIONAL VISION</span>

              <h3>Academic Career</h3>

              <p>
                I aspire to build an academic career that
                brings together research, teaching, and
                curriculum development, with particular
                interest in teacher education and
                international research collaborations.
              </p>
            </div>

            <div className="goal-card">
              <div className="goal-icon">
                <FiGlobe />
              </div>

              <span>03 / CONTRIBUTION</span>

              <h3>Improving Physics Education in Bangladesh</h3>

              <p>
                One of my strongest aspirations is to
                contribute to the improvement of the
                physics curriculum in Bangladesh by
                connecting conventional physics content
                with environmental understanding.
              </p>
            </div>

          </div>

          <div className="goals-note">
            <FiAward />

            <p>
              I hope physics education can become more
              relevant, engaging, and purposeful while
              helping young people understand climate
              change and their responsibility towards
              environmental protection.
            </p>
          </div>

        </div>
      </section>


      {/* =====================================
          6. BEYOND ACADEMIA
      ====================================== */}
      <section className="beyond-section">
        <div className="about-container">

          <div className="beyond-layout">

            <div className="beyond-heading">
              <span>BEYOND THE CLASSROOM</span>

              <h2>
                Beyond
                <br />
                <span>Academia</span>
              </h2>

              <div className="beyond-icon">
                <FiCompass />
              </div>
            </div>

            <div className="beyond-content">

              <p className="beyond-lead">
                Learning does not stop at the classroom.
                Curiosity, exploration, and new experiences
                continue to shape the way I see the world.
              </p>

              <p>
                Beyond my academic interests, I enjoy travelling,
                discovering different cultures, and learning
                about the ways people live in different parts
                of the world. Exploring local food, traditions,
                and everyday experiences helps me appreciate
                different perspectives and understand that
                learning extends far beyond formal education.
              </p>

              <p>
                I believe curiosity and openness to different
                ways of thinking are essential qualities for
                an educator. Travelling also reminds me that
                environmental challenges, including climate
                change, can affect communities in different
                ways, and that meaningful solutions often
                begin with listening and understanding local
                experiences.
              </p>

              <p>
                I remain curious about everyday scientific
                questions, from how a mobile phone works to
                why we feel stable while living on a rotating
                planet. My experience in the classroom has
                strengthened my belief that effective
                teaching is not simply about explaining
                complex ideas; it is about making those
                ideas meaningful and relatable to students'
                own lives.
              </p>

            </div>
          </div>
        </div>
      </section>


      {/* =====================================
          7. CLOSING SECTION
      ====================================== */}
      <section className="about-closing">
        <div className="about-container">

          <span>LEARNING WITH PURPOSE</span>

          <h2>
            Connecting Science,
            <br />
            Education & Sustainability
          </h2>

          <p>
            My journey continues through learning,
            teaching, and exploring how education
            can contribute to a more sustainable future.
          </p>

        </div>
      </section>

    </div>
  );
}

export default About;
