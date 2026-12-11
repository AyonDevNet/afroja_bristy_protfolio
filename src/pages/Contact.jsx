
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiUser,
  FiBookOpen,
  FiExternalLink,
} from "react-icons/fi";

import "./Contact.css";

const contactDetails = [
  {
    icon: <FiMail />,
    label: "Email Address",
    value: "bristy.physicsresearcher@gmail.com",
    href: "mailto:bristy.physicsresearcher@gmail.com",
  },
  {
    icon: <FiPhone />,
    label: "Phone Number",
    value: "+60 174944016",
    href: "tel:+60174944016",
  },
  {
    icon: <FiMapPin />,
    label: "Location",
    value: "Kuala Lumpur, Malaysia",
    href: null,
  },
  {
    icon: <FiLinkedin />,
    label: "LinkedIn Profile",
    value: "Afroja Akter Bristy",
    href: "http://www.linkedin.com/in/afroja-akter-bristy-634b1438b",
  },
];

const references = [
  {
    name: "Dr. Sharifah Intan Sharina",
    position: "Assistant Professor",
    department: "Department of Science and Technical Education",
    faculty: "Faculty of Educational Studies",
    institution: "Universiti Putra Malaysia",
    email: "sharifahintansharina@upm.edu.my",
  },
  {
    name: "Dr. Masudur Rahman",
    position: "Principal",
    department: "NorthView International School & College",
    faculty: "Dhaka, Bangladesh",
    institution: "NorthView International School & College",
    email: "masudcrd@gmail.com",
  },
];

function Contact() {
  return (
    <main className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            GET IN TOUCH
          </span>

          <h1>
            Contact <span>& References</span>
          </h1>

          <p>
            For academic collaboration, research discussions,
            professional opportunities, and other inquiries,
            feel free to get in touch.
          </p>
        </div>

        <div className="contact-hero-icon">
          <FiMail />
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-information">
        <div className="contact-section-heading">
          <span>CONTACT INFORMATION</span>
          <h2>Let's Connect</h2>
          <p>
            Connect with me through the following contact
            details and professional platforms.
          </p>
        </div>

        <div className="contact-details-grid">
          {contactDetails.map((item) => (
            <article
              className="contact-detail-card"
              key={item.label}
            >
              <div className="contact-detail-icon">
                {item.icon}
              </div>

              <div className="contact-detail-content">
                <span>{item.label}</span>

                {item.href ? (
                  <a
                    href={item.href}
                    target={
                      item.label === "LinkedIn Profile"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.label === "LinkedIn Profile"
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {item.value}

                    {item.label === "LinkedIn Profile" && (
                      <FiExternalLink />
                    )}
                  </a>
                ) : (
                  <h3>{item.value}</h3>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Academic References */}
      <section className="references-section">
        <div className="contact-section-heading">
          <span>ACADEMIC & PROFESSIONAL</span>
          <h2>References</h2>
          <p>
            Academic and professional references who can
            provide information regarding my academic
            background and professional experience.
          </p>
        </div>

        <div className="references-grid">
          {references.map((reference, index) => (
            <article
              className="reference-card"
              key={reference.email}
            >
              <div className="reference-card-header">
                <div className="reference-icon">
                  <FiUser />
                </div>

                <span className="reference-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{reference.name}</h3>

              <h4>{reference.position}</h4>

              <div className="reference-institution">
                <FiBookOpen />
                <div>
                  <p>{reference.department}</p>
                  <p>{reference.faculty}</p>
                  <p>{reference.institution}</p>
                </div>
              </div>

              <div className="reference-email">
                <FiMail />

                <a href={`mailto:${reference.email}`}>
                  {reference.email}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section className="contact-closing">
        <FiBookOpen />

        <h2>Open to Academic Collaboration</h2>

        <p>
          Interested in connecting with researchers,
          educators, and academic professionals to exchange
          ideas and explore opportunities in science education.
        </p>

        <a href="mailto:bristy.physicsresearcher@gmail.com">
          Send an Email <FiExternalLink />
        </a>
      </section>

    </main>
  );
}

export default Contact;
