
import {
  FiAward,
  FiUsers,
  FiBookOpen,
  FiStar,
  FiFlag,
  FiCalendar,
  FiTarget,
} from "react-icons/fi";

import { FaTrophy } from "react-icons/fa";

import "./Awards.css";

const leadershipItems = [
  {
    role: "Lead Coordinator",
    title: "Math Olympiad",
    year: "2026",
    description:
      "Supervised problem setting, event logistics, and mentorship for more than 300 participants.",
    icon: <FiTarget />,
  },
  {
    role: "Organizer",
    title: "Science Fair",
    year: "2025",
    description:
      "Managed technical demonstrations, student project showcases, and exhibition logistics.",
    icon: <FiUsers />,
  },
  {
    role: "Co-founder",
    title: "Physics Community Club (PCC)",
    year: "—",
    description:
      "Collaborated with students and educators to promote out-of-the-box physics learning.",
    icon: <FiBookOpen />,
  },
];

const olympiadItems = [
  {
    title: "National Physics Olympiad",
    year: "2015",
    description: "Participated in the national-level Physics Olympiad.",
  },
  {
    title: "National Math Olympiad",
    year: "2016",
    description: "Participated in the national-level Mathematics Olympiad.",
  },
];

function Awards() {
  return (
    <main className="awards-page">
      {/* Hero */}
      <section className="awards-hero">
        <div className="awards-hero-content">
          <span className="awards-eyebrow">
            ACADEMIC PROFILE
          </span>

          <h1>
            Awards & <span>Achievements</span>
          </h1>

          <p>
            Recognizing academic achievements, leadership
            experiences, and contributions to educational
            and co-curricular activities.
          </p>
        </div>

        <div className="awards-hero-icon">
          <FiAward />
        </div>
      </section>

      {/* Award Highlights */}
      <section className="awards-section">
        <div className="awards-section-heading">
          <span>RECOGNITION</span>
          <h2>Awards & Scholarships</h2>
          <p>
            Academic recognition and achievements earned
            through dedication and commitment.
          </p>
        </div>

        <div className="award-highlight-grid">
          <article className="award-highlight-card">
            <div className="award-icon">
            <FaTrophy />
            </div>

            <span className="award-year">2017</span>

            <h3>Winner</h3>

            <h4>Inter-College Debate Competition</h4>

            <p>
              Recognized as the winner of the
              Inter-College Debate Competition.
            </p>

            <span className="award-status">
              Competition Winner
            </span>
          </article>

          <article className="award-highlight-card">
            <div className="award-icon">
              <FiStar />
            </div>

            <span className="award-year">
              SSC Academic Achievement
            </span>

            <h3>Government Board Scholarship</h3>

            <h4>Academic Excellence</h4>

            <p>
              Received a Government Board Scholarship
              in recognition of excellent SSC results.
            </p>

            <span className="award-status">
              Scholarship Recipient
            </span>
          </article>
        </div>
      </section>

      {/* Leadership */}
      <section className="leadership-section">
        <div className="awards-section-heading">
          <span>LEADERSHIP EXPERIENCE</span>
          <h2>Leadership & Co-Curricular Initiatives</h2>
          <p>
            Taking initiative, organizing academic events,
            and encouraging collaborative learning.
          </p>
        </div>

        <div className="leadership-list">
          {leadershipItems.map((item, index) => (
            <article
              className="leadership-card"
              key={item.title}
            >
              <div className="leadership-icon">
                {item.icon}
              </div>

              <div className="leadership-content">
                <div className="leadership-meta">
                  <span>{item.role}</span>
                  <span>
                    <FiCalendar />
                    {item.year}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>

              <span className="leadership-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Olympiad Participation */}
      <section className="olympiad-section">
        <div className="awards-section-heading">
          <span>ACADEMIC PARTICIPATION</span>
          <h2>National Olympiad Participation</h2>
          <p>
            Participation in national academic competitions
            reflecting an early interest in scientific and
            mathematical problem-solving.
          </p>
        </div>

        <div className="olympiad-grid">
          {olympiadItems.map((item) => (
            <article
              className="olympiad-card"
              key={item.title}
            >
              <div className="olympiad-icon">
                <FiFlag />
              </div>

              <span>{item.year}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="participation-label">
                Participant
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="awards-closing">
        <FiStar />

        <h2>Commitment Beyond the Classroom</h2>

        <p>
          A continued commitment to academic excellence,
          educational leadership, and collaborative
          learning experiences.
        </p>
      </section>
    </main>
  );
}

export default Awards;
